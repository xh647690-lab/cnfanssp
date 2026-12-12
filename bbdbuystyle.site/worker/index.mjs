import { loadCatalog } from './catalog.mjs';
import { assets } from './assets.mjs';

const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

export default {
  async fetch(request, env = {}) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { ...headers, Allow: 'GET, HEAD' } });
    }
    const { pathname } = new URL(request.url);
    if (pathname === '/api/catalog') {
      const catalog = await loadCatalog();
      const status = catalog.categories.length || catalog.products.length ? 200 : 502;
      const responseHeaders = { ...headers, 'Cache-Control': 'no-store' };
      if (request.method === 'HEAD') return new Response(null, { status, headers: responseHeaders });
      return Response.json(catalog, { status, headers: responseHeaders });
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : undefined;
    if (!asset && Object.hasOwn(assets, pathname + '/')) {
      const location = new URL(request.url);
      location.pathname += '/';
      return Response.redirect(location, 308);
    }
    if (!asset) return new Response(null, { status: 404, headers });
    const [contents, type, binary] = asset;
    const measurementId = env.GA_MEASUREMENT_ID;
    const track = type === 'text/html' && /^[G]-[A-Z0-9]{6,20}$/.test(measurementId ?? '');
    const html = track ? contents.replace('</head>', analyticsTag(measurementId) + '</head>') : contents;
    const body = request.method === 'HEAD' ? null : binary ? Uint8Array.from(atob(contents), char => char.charCodeAt(0)) : html;
    return new Response(body, {
      headers: { ...headers, 'Content-Type': binary ? type : `${type}; charset=utf-8` },
    });
  },
};


function analyticsTag(id) {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}');
</script>`;
}
