import { pages, script, logo, icon } from './dist/server/assets.js';

const origin = 'https://cnfanssp.com';
function sourceUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, origin);
    if (url.protocol === 'https:' && ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname)) return url.href;
  } catch {}
  return null;
}

async function source(path) {
  const response = await fetch(new URL(path, origin), {signal: AbortSignal.timeout(8500)});
  if (!response.ok) throw Error('Upstream catalog unavailable');
  if (!sourceUrl(response.url)) throw Error('Unexpected upstream origin');
  return response;
}

async function sampleBuy(product) {
  let seller;
  const detail = await source(new URL(product.url).pathname);
  await new HTMLRewriter().on('a.weidian-btn', {
    element(element) { seller = element.getAttribute('href'); }
  }).transform(detail).arrayBuffer();
  if (!seller) return;
  const url = new URL(seller);
  const id = url.searchParams.get('itemID');
  if (url.hostname === 'weidian.com' && /^\d+$/.test(id ?? '')) {
    product.buy = 'https://rizzitgo.com/detail-page/?goodsId=' + id + '&source=3';
  }
}

async function catalog() {
  const products = [];
  const categories = [];
  let product;
  let category;
  await new HTMLRewriter()
    .on('.category-grid a.category-item', {element(el) {
      category = {url: sourceUrl(el.getAttribute('href')), title: ''};
      categories.push(category);
    }})
    .on('.category-item h3', {text(chunk) { if (category) category.title += chunk.text; }})
    .on('.carousel-track .product-card', {element() {
      product = {title: '', price: ''};
      products.push(product);
    }})
    .on('.carousel-track .product-image', {element(el) {
      if (product) product.url = sourceUrl(el.getAttribute('href'));
    }})
    .on('.carousel-track .product-image img', {element(el) {
      if (product) product.image = sourceUrl(el.getAttribute('data-src') || el.getAttribute('src'));
    }})
    .on('.carousel-track .product-title h3', {text(chunk) { if (product) product.title += chunk.text; }})
    .on('.carousel-track .product-price', {text(chunk) { if (product) product.price += chunk.text; }})
    .transform(await source('/')).arrayBuffer();
  const items = products.filter(item => item.url && item.image && item.title.trim()).slice(0,12);
  if (!items.length) throw Error('No products found');
  for (const item of items) {
    item.title = item.title.trim();
    item.price = item.price.trim();
  }
  const sample = items.find(item => new URL(item.url).pathname === '/AllProducts/6667.html');
  if (sample) await sampleBuy(sample).catch(() => {});
  return {categories: categories.filter(item => item.url && item.title.trim()), products: items};
}

const liveOrigin = 'https://rizzitgolist.click';
const sitemap = '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  Object.keys(pages).map(path => '<url><loc>' + liveOrigin + path + '</loc></url>').join('') + '</urlset>';

export default {
  async fetch(request, env = {}) {
    const {pathname, origin: requestOrigin} = new URL(request.url);
    const live = requestOrigin === liveOrigin;
    const robots = live ? {} : {'X-Robots-Tag': 'noindex, nofollow'};
    if (pathname === '/robots.txt') {
      const rules = live ? 'User-agent: *\nAllow: /\nSitemap: ' + liveOrigin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n';
      return new Response(rules, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
    }
    if (pathname === '/sitemap.xml' && live) {
      return new Response(sitemap, {headers: {'Content-Type': 'application/xml; charset=utf-8'}});
    }
    const page = pathname.endsWith('/') ? pathname : pathname + '/';
    if (Object.hasOwn(pages, page)) {
      if (page !== pathname) {
        const url = new URL(request.url);
        url.pathname = page;
        return Response.redirect(url, 308);
      }
      const id = env.GA4_MEASUREMENT_ID;
      const bing = env.BING_VERIFICATION;
      const analytics = live && /^G-[A-Z0-9]+$/.test(id ?? '') ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",' + JSON.stringify(id) + ');</script>' : '';
      const verification = live && /^[A-Za-z0-9_-]+$/.test(bing ?? '') ? '<meta name="msvalidate.01" content="' + bing + '">' : '';
      const indexing = live ? '<link rel="canonical" href="' + liveOrigin + page + '">' : '<meta name="robots" content="noindex,nofollow">';
      const html = pages[page].replace('</head>', () => indexing + verification + analytics + '</head>');
      return new Response(html, {headers: {...robots, 'Content-Type': 'text/html; charset=utf-8'}});
    }
    if (pathname === '/favicon.png' || pathname === '/rizzitgo-logo.png') {
      const bytes = Uint8Array.from(atob(pathname === '/favicon.png' ? icon : logo), character => character.charCodeAt(0));
      return new Response(bytes, {headers: {...robots, 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400'}});
    }
    if (pathname === '/app.js') return new Response(script, {headers: {...robots, 'Content-Type': 'text/javascript; charset=utf-8'}});
    if (pathname === '/catalog.json') {
      try {
        return Response.json(await catalog(), {headers: {...robots, 'Cache-Control': 'no-store'}});
      } catch {
        return Response.json({error: 'CNFansSP catalog unavailable'}, {status: 502, headers: robots});
      }
    }
    return new Response('Not found', {status: 404, headers: robots});
  }
};
