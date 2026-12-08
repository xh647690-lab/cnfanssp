const origin = 'https://cnfanssp.com';
const sample = '/AllProducts/6667.html';

function urlAtSource(path) {
  if (!path) return null;
  const url = new URL(path, origin);
  return url.protocol === 'https:' && [ 'cnfanssp.com', 'www.cnfanssp.com' ].includes(url.hostname)
    ? origin + url.pathname + url.search : null;
}

async function upstream(path) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(9000) });
  if (!response.ok) throw new Error('Catalog origin unavailable');
  return response.text();
}

function decode(value) {
  const entities = { amp:'&', quot:'"', apos:"'", lt:'<', gt:'>' };
  return value.replace(/&(amp|quot|apos|lt|gt|#39);/g, (_, key) => entities[key] ?? "'");
}

async function catalog() {
  const html = await upstream('/');
  const products = [];
  for (const match of html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>[\s\S]*?<div class="product-price">([^<]*)/g)) {
    const [, path, image, title, price] = match;
    const imageUrl = urlAtSource(decode(image));
    if (imageUrl) products.push({ path, url: urlAtSource(path), image: imageUrl, title: decode(title), price: decode(price).trim() });
    if (products.length === 12) break;
  }
  const categories = Array.from(html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([, href, name]) => ({
    url: urlAtSource(href), name: decode(name)
  })).filter(category => category.url);
  if (!products.length || !categories.length) throw new Error('Catalog markup unavailable');
  if (products.some(product => product.path === sample)) {
    try {
      const detail = await upstream(sample);
      const id = detail.match(/https:\/\/weidian\.com\/item\.html\?itemID=(\d+)/)?.[1];
      if (id === '7632511460') {
        const product = products.find(item => item.path === sample);
        product.id = id;
        product.buy = 'https://cnshopper.com/goods/detail?keyword=' + id + '&platform=weidian';
      }
    } catch {
      // Keep the live catalog available when the individual item cannot be verified.
    }
  }
  return { products, categories };
}

export function createWorker(pages) {
  return {
    async fetch(request, env = {}) {
      const path = new URL(request.url).pathname;
      const headers = {};
      const page = pages[path.endsWith('/') ? path : path + '/'];
      if (page) {
        const canonical = '<link rel="canonical" href="https://cnshoppersheet.store' + (path.endsWith('/') ? path : path + '/') + '">';
        const id = env.GA_MEASUREMENT_ID;
        const analytics = /^G-[A-Z0-9]+$/.test(id ?? '')
          ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>'
            + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",' + JSON.stringify(id) + ');</script>'
          : '';
        return new Response(page.replace('</head>', canonical + analytics + '</head>'), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
      if (path === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: https://cnshoppersheet.store/sitemap.xml\n', { headers });
      if (path === '/sitemap.xml') {
        const urls = Object.keys(pages).map(route => '<url><loc>https://cnshoppersheet.store' + route + '</loc></url>').join('');
        return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
      }
      if (path !== '/catalog.json') return new Response('Not found', { status: 404, headers });
      try {
        return Response.json(await catalog(), { headers: { ...headers, 'Cache-Control': 'public, max-age=120' } });
      } catch {
        return Response.json({ error: 'upstream' }, { status: 502, headers });
      }
    }
  };
}
