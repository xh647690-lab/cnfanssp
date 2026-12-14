import { files } from './assets.mjs';
import previewProducts from './catalog-preview.json';

const siteUrl = 'https://bbdbuyguide.site';
const origin = 'https://www.cnfanssp.com';
const indexedPages = Object.keys(files)
  .filter(path => path.endsWith('/index.html'))
  .map(path => path.slice(0, -'index.html'.length))
  .sort();
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + indexedPages.map(path => '<url><loc>' + siteUrl + path + '</loc></url>').join('\n')
  + '\n</urlset>\n';

function analyticsTag(id) {
  return '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id
    + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}'
    + "gtag('js',new Date());gtag('config','" + id + "');</script>";
}

const media = new Set(['www.cnfanssp.com', 'cnfanssp.com']);
const productPath = /\bhref=["'](\/AllProducts\/\d+\.html)["']/i;
const entities = {'&amp;':'&','&quot;':'"','&#39;':"'",'&nbsp;':' '};
const plain = html => html.replace(/<[^>]*>/g, '').replace(/&amp;|&quot;|&#39;|&nbsp;/g, match => entities[match]).trim();

function photoUrl(card) {
  const image = card.match(/<img\b[^>]*>/i)?.[0];
  if (!image) return '';
  const source = image.match(/\s(?:data-src|data-original)=["']([^"']+)["']/i)?.[1]
    ?? image.match(/\ssrc=["']([^"']+)["']/i)?.[1];
  if (!source) return '';
  try {
    const url = new URL(plain(source), origin);
    return url.protocol === 'https:' && media.has(url.hostname) ? url.href : '';
  } catch {
    return '';
  }
}

export function productsFrom(html) {
  const products = new Map();
  const cards = html.split(/<div\b[^>]*\bclass=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1);
  for (const card of cards) {
    const path = card.match(productPath)?.[1];
    const heading = card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1];
    if (!path || !heading || products.has(path.toLowerCase())) continue;
    const price = card.match(/<[^>]*class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1];
    products.set(path.toLowerCase(), { path, name: plain(heading), price: plain(price || ''), photo: photoUrl(card) });
    if (products.size === 24) break;
  }
  return [...products.values()];
}

async function readCatalog(path) {
  const response = await fetch(origin + path, { signal: AbortSignal.timeout(3500), cf: { cacheTtl: 120 } });
  if (!response.ok) throw new Error('CNFansSP request failed');
  const products = productsFrom(await response.text());
  if (!products.length) throw new Error('CNFansSP returned no catalog cards');
  return products;
}

async function catalog() {
  try {
    const products = await readCatalog('/AllProducts/').catch(() => readCatalog('/'));
    return Response.json({ products, live: true }, { headers: { 'cache-control': 'public, max-age=120' } });
  } catch {
    // The preview can still render listings previously verified on CNFansSP.
    return Response.json({ products: previewProducts, live: false }, { headers: { 'cache-control': 'no-store' } });
  }
}

export default {
  fetch(request, env = {}) {
    const path = new URL(request.url).pathname;
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    if (path === '/robots.txt' || path === '/sitemap.xml') {
      const xml = path === '/sitemap.xml';
      const robots = 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: ' + siteUrl + '/sitemap.xml\n';
      return new Response(request.method === 'HEAD' ? null : xml ? sitemap : robots, {
        headers: { 'content-type': xml ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8' },
      });
    }
    if (path === '/api/catalog' && request.method === 'GET') return catalog();
    if (path !== '/' && files[path + '/index.html']) return Response.redirect(new URL(path + '/', request.url), 308);
    const key = path.endsWith('/') ? path + 'index.html' : path;
    const file = Object.hasOwn(files, key) ? files[key] : null;
    if (!file) return new Response('Not found', { status: 404 });
    let body = file.binary ? Uint8Array.from(atob(file.body), char => char.charCodeAt(0)) : file.body;
    const isProduction = new URL(request.url).origin === siteUrl;
    const measurementId = env.GA_MEASUREMENT_ID;
    if (isProduction && key.endsWith('.html') && typeof measurementId === 'string' && /^G-[A-Z0-9]+$/.test(measurementId)) {
      body = body.replace('</head>', analyticsTag(measurementId) + '</head>');
    }
    return new Response(request.method === 'HEAD' ? null : body, {
      headers: isProduction ? { 'content-type': file.type } : { 'content-type': file.type, 'x-robots-tag': 'noindex, nofollow' },
    });
  },
};
