import assets from './assets.js';

const source = 'https://www.cnfanssp.com';

async function catalogue() {
  const upstream = await fetch(source + '/AllProducts/', {
    signal: AbortSignal.timeout(9000),
    headers: { Accept: 'text/html' },
  });
  if (!upstream.ok) throw new Error('CNFansSP HTTP ' + upstream.status);
  const html = await upstream.text();
  const products = [];
  const decoder = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' };
  const text = value => value.replace(/&(amp|quot|apos|lt|gt|nbsp|#39);/g,
    (_, entity) => decoder[entity] ?? "'").trim();
  const cards = html.split(/<div\b[^>]*class=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/i).slice(1);
  for (const card of cards) {
    const detail = card.match(/href=["'](?:https:\/\/www\.cnfanssp\.com)?(\/AllProducts\/\d+\.html)["']/i)?.[1];
    const image = card.match(/(?:data-src|src)=["'](?:https:\/\/www\.cnfanssp\.com)?(\/uploads\/[^"'<>]+)["']/i)?.[1];
    const name = card.match(/<h3\b[^>]*class=["'][^"']*\bproduct-name\b[^"']*["'][^>]*>([^<]+)<\/h3>/i)?.[1];
    const price = card.match(/class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([^<]+)</i)?.[1];
    if (detail && image && name) {
      products.push({detail: source + detail, image: source + text(image), name: text(name), price: text(price ?? '')});
    }
    if (products.length === 12) break;
  }
  if (!products.length) throw new Error('CNFansSP product cards unavailable');
  return products;
}

export default {
  async fetch(request, env = {}) {
    const { pathname, hostname } = new URL(request.url);
    const production = hostname === 'bbdbuysheet.site';
    const headers = { 'X-Content-Type-Options': 'nosniff' };
    if (!production) headers['X-Robots-Tag'] = 'noindex, nofollow';
    if (pathname === '/api/catalog') {
      try {
        return Response.json({ products: await catalogue() }, { headers });
      } catch {
        return Response.json({ error: 'CNFansSP catalogue unavailable' }, { status: 502, headers });
      }
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : null;
    if (!asset && Object.hasOwn(assets, pathname + '/')) {
      const url = new URL(request.url);
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    if (!asset) return new Response('Not found', { status: 404, headers });
    let body = asset.binary ? Uint8Array.from(atob(asset.body), char => char.charCodeAt(0)) : asset.body;
    const measurementId = env.GA4_MEASUREMENT_ID ?? '';
    if (production && asset.type === 'text/html' && /^G-[A-Z0-9]+$/.test(measurementId)) {
      const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
        'gtag("js",new Date());gtag("config","' + measurementId + '");</script>';
      body = body.replace('</head>', tag + '</head>');
    }
    const type = asset.type + (asset.binary ? '' : '; charset=utf-8');
    return new Response(body, { headers: { ...headers, 'Content-Type': type } });
  },
};
