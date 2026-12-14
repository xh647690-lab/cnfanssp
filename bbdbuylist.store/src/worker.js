const origin = 'https://www.cnfanssp.com';
const site = 'https://bbdbuylist.store';

function analyticsTag(id) {
  return '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id
    + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}'
    + "gtag('js',new Date());gtag('config','" + id + "');</script>";
}

async function catalog() {
  for (const path of ['/AllProducts/', '/']) {
    try {
      const response = await fetch(origin + path, {
        signal: AbortSignal.timeout(3500),
        cf: { cacheTtlByStatus: { '200-299': 90, '400-599': 0 } },
      });
      if (!response.ok) continue;
      const products = productsFrom(await response.text());
      if (products.length) {
        return Response.json({ products, live: true }, { headers: { 'Cache-Control': 'public, max-age=90' } });
      }
    } catch {
      // Try the main site's other public listing page.
    }
  }
  return Response.json({ products: JSON.parse(assets['catalog.json'].body), live: false }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}

export default {
  fetch(request, env = {}) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    if (url.pathname === '/api/catalog') {
      return request.method === 'HEAD'
        ? new Response(null, { headers: { 'Content-Type': 'application/json' } })
        : catalog();
    }
    if (url.hostname === 'www.bbdbuylist.store') {
      return Response.redirect(site + url.pathname + url.search, 308);
    }
    const requestPath = url.pathname.slice(1);
    if (!url.pathname.endsWith('/') && Object.hasOwn(assets, requestPath + '/index.html')) {
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    const path = url.pathname.endsWith('/') ? requestPath + 'index.html' : requestPath;
    const asset = Object.hasOwn(assets, path) ? assets[path] : null;
    if (!asset) return new Response('Not found', { status: 404 });
    let body = asset.binary ? Uint8Array.from(atob(asset.body), byte => byte.charCodeAt(0)) : asset.body;
    const measurementId = env.GA_MEASUREMENT_ID;
    if (path.endsWith('.html') && url.origin === site
      && typeof measurementId === 'string' && /^G-[A-Z0-9]+$/.test(measurementId)) {
      body = body.replace('</head>', analyticsTag(measurementId) + '</head>');
    }
    return new Response(request.method === 'HEAD' ? null : body, {
      headers: {
        'Content-Type': asset.type,
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
};
