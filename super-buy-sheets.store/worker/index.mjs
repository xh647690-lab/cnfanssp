import pages from './pages.mjs';
import copy from './copy.mjs';
import { measurementId, origin as siteOrigin } from './site.mjs';

const productionHost = new URL(siteOrigin).hostname;
const origin = 'https://www.cnfanssp.com';
const catalogUrl = origin + '/AllProducts/';
const purchaseUrl = 'https://www.superbuy.com/en/page/buy/?from=search-input&nTag=Home-search&partnercode=ES7pVI&url=https%3A%2F%2Fweidian.com%2Fitem.html%3FitemID%3D7632511460';
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

function sourceUrl(value, prefix) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value, origin);
    return url.origin === origin && url.pathname.startsWith(prefix) ? url.href : null;
  } catch {
    return null;
  }
}

async function loadCatalog() {
  const response = await fetch(catalogUrl, {
    headers: { Accept: 'text/html' },
    signal: AbortSignal.timeout(6500),
  });
  if (!response.ok) throw new Error('Catalog HTTP ' + response.status);
  const html = await response.text();
  for (const [, json] of html.matchAll(/<script\s+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(json); } catch { continue; }
    if (data['@type'] !== 'ItemList' || !Array.isArray(data.itemListElement)) continue;
    return data.itemListElement.flatMap(({ url, item }) => {
      const href = sourceUrl(url, '/AllProducts/');
      const image = sourceUrl(item?.image, '/uploads/');
      return href && image && typeof item?.name === 'string'
        ? [{ href, image, name: item.name, price: item.offers?.price, currency: item.offers?.priceCurrency }]
        : [];
    }).slice(0, 8);
  }
  return [];
}

export default {
  async fetch(request, env = {}) {
    const resource = new URL(request.url).pathname;
    if (resource === '/robots.txt') {
      return new Response('User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }
    if (resource === '/sitemap.xml') {
      const locations = Object.keys(pages)
        .filter(path => !/^\/(zh|de|es|fr)\/(faq|articles)\//.test(path))
        .map(path => '<url><loc>' + siteOrigin + path + '</loc></url>').join('');
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + locations + '</urlset>', {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
      });
    }
    const url = new URL(request.url);
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    if (!Object.hasOwn(pages, path)) return new Response('Not found', { status: 404 });
    if (url.pathname !== path) {
      url.pathname = path;
      return Response.redirect(url, 308);
    }
    const template = pages[path].replace('<!-- SITE_TAGS -->', () => siteTags(env, url.hostname === productionHost));
    if (!template.includes('<!-- LIVE_CATALOG -->')) {
      return new Response(template, { headers: pageHeaders(true) });
    }
    const segment = path.split('/')[1];
    const lang = Object.hasOwn(copy, segment) ? segment : 'en';
    const [, , , , , , , , , , details, buy, , offline] = copy[lang];
    let products = [];
    try { products = await loadCatalog(); } catch (error) { console.warn(error.message); }

    const featured = products[0];
    const hero = featured ? `<a class="hero-item" href="${escape(featured.href)}"><img src="${escape(featured.image)}" alt=""><span>${escape(featured.name)}</span></a>` : '';
    const cards = products.map(product => {
      const { href, image, name, price, currency } = product;
      const purchase = new URL(href).pathname === '/AllProducts/6667.html'
        ? `<a class="cta" href="${escape(purchaseUrl)}">${escape(buy)}</a>` : '';
      const amount = price != null && currency ? `<p class="price">${escape(currency)} ${escape(price)}</p>` : '';
      return `<article class="card"><a href="${escape(href)}"><img src="${escape(image)}" alt="${escape(name)}" loading="lazy"></a><div class="card-content"><h3><a href="${escape(href)}">${escape(name)}</a></h3>${amount}<a class="cta" href="${escape(href)}">${escape(details)}</a>${purchase}</div></article>`;
    }).join('');
    const html = template
      .replace('<!-- LIVE_HERO -->', () => hero)
      .replace('<!-- LIVE_CATALOG -->', () => cards || `<a class="offline" href="${catalogUrl}">${escape(offline)}</a>`);
    return new Response(html, { headers: pageHeaders(products.length > 0) });
  },
};

function pageHeaders(cacheable) {
  return {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': cacheable ? 'public, max-age=60' : 'no-store',
  };
}

function siteTags(env, isProductionHost) {
  const verification = [
    ['google-site-verification', env.GSC_VERIFICATION],
    ['msvalidate.01', env.BING_VERIFICATION],
  ].filter(([, token]) => typeof token === 'string' && /^[A-Za-z0-9_-]+$/.test(token))
    .map(([name, token]) => `<meta name="${name}" content="${token}">`).join('');
  if (!isProductionHost) return verification;
  const id = measurementId;
  return verification + `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`;
}
