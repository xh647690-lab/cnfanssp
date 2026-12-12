import { assets } from './assets.mjs';
import { catalogUrl, sampleUrl, source, siteOrigin, categoryLabels } from './settings.mjs';

function mainSiteUrl(path, pattern) {
  if (!path) return;
  const url = new URL(path, source);
  if (url.origin === source && pattern.test(url.pathname)) return url.href;
}

async function parsePage(url, handlers) {
  const response = await fetch(url, { signal: AbortSignal.timeout(5500) });
  if (!response.ok) throw new Error('CNFansSP HTTP ' + response.status);
  let parser = new HTMLRewriter();
  for (const [selector, handler] of Object.entries(handlers)) parser = parser.on(selector, handler);
  await parser.transform(response).arrayBuffer();
}

async function readProducts() {
  const products = [];
  const categories = {};
  let card;
  const capture = key => ({ text(text) { if (card) card[key] += text.text; } });

  await parsePage(catalogUrl, {
    '.product-card': {
      element(el) {
        const item = { name: '', price: '' };
        card = item;
        el.onEndTag(() => {
          item.name = item.name.trim();
          item.price = item.price.trim();
          if (item.url && item.image && item.name && item.price && products.length < 12) products.push(item);
          card = undefined;
        });
      }
    },
    '.product-card .product-image': {
      element(el) {
        if (card) card.url = mainSiteUrl(el.getAttribute('href'), /^\/AllProducts\/\d+\.html$/i);
      }
    },
    '.product-card .product-image img': {
      element(el) {
        if (card) card.image = mainSiteUrl(el.getAttribute('data-src') ?? el.getAttribute('src'), /^\/uploads\//i);
      }
    },
    '.product-card .product-name': capture('name'),
    '.product-card .product-price': capture('price'),
    '.filter-options .filter-btn': {
      element(el) {
        const path = el.getAttribute('href') ?? el.getAttribute('onclick')?.match(/'([^']+)'/)?.[1];
        const slug = path?.match(/^\/([a-z-]+)\/$/)?.[1];
        if (slug && Object.hasOwn(categoryLabels, slug)) categories[slug] = source + path;
      }
    }
  });
  if (!products.length) throw new Error('CNFansSP returned no products');
  return { products, categories };
}

async function readFeature() {
  const feature = { url: sampleUrl, name: '' };
  await parsePage(sampleUrl, {
    '.product-title': {
      text(text) { feature.name += text.text; }
    },
    '.main-image img': {
      element(el) {
        feature.image = mainSiteUrl(el.getAttribute('data-src') ?? el.getAttribute('src'), /^\/uploads\//i);
      }
    },
    '.weidian-btn': {
      element(el) {
        const href = el.getAttribute('href');
        if (!href) return;
        const vendor = new URL(href, source);
        if (vendor.hostname === 'weidian.com' && vendor.searchParams.get('itemID') === '7632511460') {
          feature.id = vendor.searchParams.get('itemID');
        }
      }
    }
  });
  feature.name = feature.name.trim();
  if (!feature.name || !feature.image || !feature.id) throw new Error('CNFansSP sample unavailable');
  return feature;
}

async function catalogResponse() {
  const [catalog, sample] = await Promise.allSettled([readProducts(), readFeature()]);
  const live = catalog.status === 'fulfilled' ? catalog.value : {};
  const feature = sample.status === 'fulfilled' ? sample.value : null;
  if (feature) feature.price = live.products?.find(product => product.url === feature.url)?.price;
  return Response.json({ ...live, feature, usingSnapshot: !live.products || !feature }, {
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
  });
}

function withAnalytics(html, measurementId) {
  if (typeof measurementId !== 'string' || !/^G-[A-Z0-9]{6,20}$/.test(measurementId)) return html;
  const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId +
    '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};' +
    'gtag("js",new Date());gtag("config","' + measurementId + '");</script>';
  return html.replace('</head>', tag + '</head>');
}

export default {
  async fetch(request, env = {}) {
    const { origin, pathname } = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    if (pathname === '/api/catalog' && request.method === 'GET') return catalogResponse();
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : assets[pathname.replace(/\/$/, '') + '/index.html'];
    if (!asset) return new Response('Not found', { status: 404 });
    const headers = {
      'Content-Type': asset.type,
      'Cache-Control': pathname.startsWith('/_astro/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    };
    if (origin !== siteOrigin) headers['X-Robots-Tag'] = 'noindex, nofollow';

    let body = asset.body;
    if (asset.base64) body = Uint8Array.from(atob(body), character => character.charCodeAt(0));
    else if (origin === siteOrigin && asset.type.startsWith('text/html')) {
      body = withAnalytics(body, env.GA4_MEASUREMENT_ID);
    }
    return new Response(request.method === 'HEAD' ? null : body, { headers });
  }
};
