import { DomUtils, parseDocument } from 'htmlparser2';
import { siteDomain, siteOrigin } from './src/site.mjs';

const source = 'https://www.cnfanssp.com';
let cachedCatalog;
const hasClass = (node, name) => node.attribs?.class?.split(/\s+/).includes(name);
const findClass = (node, name) => DomUtils.findOne(el => hasClass(el, name), node.children);

function sourceUrl(value, path) {
  if (!value) return;
  try {
    const url = new URL(value, source);
    if (url.origin === source && path.test(url.pathname)) return url.href;
  } catch {}
}

export function parseCatalog(html) {
  const document = parseDocument(html);
  const cards = DomUtils.findAll(el => hasClass(el, 'product-card'), document.children);
  return cards.map(card => {
    const link = findClass(card, 'product-image');
    const img = link && DomUtils.findOne(el => el.name === 'img', link.children);
    const price = findClass(card, 'product-price');
    return {
      name: img?.attribs.alt?.trim(),
      image: sourceUrl(img?.attribs['data-src'] || img?.attribs.src, /^\/uploads\//),
      detail: sourceUrl(link?.attribs.href, /^\/AllProducts\/\d+\.html$/),
      price: price && DomUtils.textContent(price).trim(),
      currency: price?.attribs['data-currency'] || 'USD',
    };
  }).filter(item =>
    item.name && item.image && item.detail && /^\d+(\.\d{1,2})?$/.test(item.price) && item.currency === 'USD'
  ).slice(0, 12);
}

async function loadCatalog() {
  if (cachedCatalog?.expires > Date.now()) return cachedCatalog.items;
  const upstream = await fetch(source + '/AllProducts/', {
    headers: { accept: 'text/html' },
    signal: AbortSignal.timeout(20000),
  });
  if (!upstream.ok) throw new Error('CNFansSP catalog HTTP ' + upstream.status);
  const items = parseCatalog(await upstream.text());
  if (!items.length) throw new Error('CNFansSP response contains no recognized catalog cards');
  cachedCatalog = { items, expires: Date.now() + 300_000 };
  return items;
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const { pathname } = url;
    const production = url.hostname === siteDomain;
    if (url.hostname === 'www.' + siteDomain) {
      return Response.redirect(siteOrigin + pathname + url.search, 301);
    }
    if (pathname === '/catalog.json') {
      try {
        return Response.json(await loadCatalog(), { headers: { 'cache-control': 'public, max-age=180' } });
      } catch (error) {
        console.warn('CNFansSP catalog refresh failed:', error.message);
        return Response.json({ available: false }, { status: 502, headers: { 'cache-control': 'no-store' } });
      }
    }
    if (pathname === '/robots.txt') {
      return new Response(production
        ? 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n'
        : 'User-agent: *\nDisallow: /\n',
        { headers: { 'content-type': 'text/plain; charset=utf-8' } }
      );
    }
    const asset = assets[pathname] || assets[pathname.endsWith('/')
      ? pathname + 'index.html'
      : pathname + '/index.html'];
    if (!asset) return new Response('Page not found', { status: 404 });
    const headers = { 'content-type': asset.mime };
    if (!production) headers['x-robots-tag'] = 'noindex, nofollow';
    const measurementId = env.GA4_MEASUREMENT_ID;
    const html = asset.mime.startsWith('text/html');
    if (production && html && /^G-[A-Z0-9]+$/.test(measurementId || '')) {
      const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
        'gtag("js",new Date());gtag("config",' + JSON.stringify(measurementId) + ');</script>';
      return new Response(asset.body.replace('</head>', tag + '</head>'), { headers });
    }
    return new Response(asset.body, { headers });
  },
};
