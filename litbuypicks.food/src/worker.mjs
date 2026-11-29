const site = 'https://litbuypicks.food';
const main = 'https://www.cnfanssp.com';
const catalogue = main + '/AllProducts/';
const sample = main + '/AllProducts/6667.html';
const sampleBuy = 'https://litbuy.com/products/details?channel=WEIDIAN&id=7632511460';

function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[character]);
}

function sourceUrl(value, pathname) {
  if (typeof value !== 'string' || !value) return null;
  try {
    const url = new URL(value, main);
    return url.origin === main && pathname.test(url.pathname) ? url.href : null;
  } catch {
    return null;
  }
}

async function loadItems() {
  const response = await fetch(catalogue, {
    headers: { accept: 'text/html', 'user-agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(8000)
  });
  if (!response.ok) throw new Error('Source status ' + response.status);
  const html = await response.text();
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let list;
    try { list = JSON.parse(match[1]); } catch { continue; }
    if (list['@type'] === 'ItemList' && Array.isArray(list.itemListElement)) return list.itemListElement;
  }
  throw new Error('Product list unavailable');
}

function renderItems(items, [details, buy]) {
  const cards = [];
  for (const { item, url } of items) {
    if (!item?.name) continue;
    const detail = sourceUrl(url, /^\/[a-z0-9-]+\/\d+\.html$/i);
    if (!detail) continue;
    const image = sourceUrl(item.image, /^\/uploads\//);
    const amount = item.offers?.price;
    const currency = item.offers?.priceCurrency;
    const price = amount != null && currency ? '<p>' + escape(amount) + ' ' + escape(currency) + '</p>' : '';
    cards.push('<article>' + (image ? '<a href="' + escape(detail) + '"><img src="' + escape(image) +
      '" alt="' + escape(item.name) + '" width="400" height="300" loading="lazy"></a>' : '') +
      '<div class="info"><h3>' + escape(item.name) + '</h3>' + price + '<a href="' + escape(detail) + '">' + details +
      '</a>' + (detail === sample ? '<a href="' + escape(sampleBuy) + '">' + buy + '</a>' : '') + '</div></article>');
    if (cards.length === 8) break;
  }
  if (!cards.length) throw new Error('No valid product data');
  return '<div class="products">' + cards.join('') + '</div>';
}

export default {
  async fetch(request, env = {}) {
    const path = new URL(request.url).pathname.replace(/\/$/, '') || '/';
    if (Object.hasOwn(assets, path)) {
      const [type, contents] = assets[path];
      return new Response(Uint8Array.from(atob(contents), byte => byte.charCodeAt(0)), {
        headers: {'content-type':type, 'cache-control':'public, max-age=86400'}
      });
    }
    if (path === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n', {
        headers: {'content-type':'text/plain; charset=utf-8'}
      });
    }
    if (path === '/sitemap.xml') {
      const urls = Object.keys(pages).map(route => '<url><loc>' + site + route + (route === '/' ? '' : '/') + '</loc></url>');
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
        headers: {'content-type':'application/xml; charset=utf-8'}
      });
    }
    if (!Object.hasOwn(pages, path)) return new Response('Not found', {status: 404});
    const production = new URL(request.url).origin === site;
    const headers = {'content-type':'text/html; charset=utf-8'};
    if (!production) headers['x-robots-tag'] = 'noindex, follow';
    const id = env.GA4_MEASUREMENT_ID;
    const tag = production && /^G-[A-Z0-9]{6,20}$/.test(id ?? '')
      ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",' + JSON.stringify(id) + ');</script>'
      : '';
    const page = pages[path].replace('</head>', tag + '</head>');
    if (!page.includes('<!--CATALOGUE-->')) return new Response(page, {headers});
    const lang = /^\/(zh|es|fr|de)(?:\/|$)/.exec(path)?.[1] ?? 'en';
    const labels = translations[lang];
    let products;
    try {
      products = renderItems(await loadItems(), labels);
    } catch (error) {
      console.warn('CNFansSP catalogue unavailable', error.message);
      products = '<p>' + labels[2] + ' <a href="' + catalogue + '">' + labels[3] + '</a></p>';
    }
    return new Response(page.replace('<!--CATALOGUE-->', () => products), {headers});
  }
};
