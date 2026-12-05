import { assets, pages } from './assets.js';

const origin = 'https://joyagoocatalog.site';
const mime = {
  html: 'text/html; charset=utf-8',
  js: 'text/javascript; charset=utf-8',
  json: 'application/json; charset=utf-8',
  svg: 'image/svg+xml',
  png: 'image/png'
};

function sitemap() {
  const urls = pages.map(path => '<url><loc>' + origin + path + '</loc></url>');
  return '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>';
}

function analytics(id) {
  if (!/^G-[A-Z0-9]+$/.test(id ?? '')) return '';
  return '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>'
    + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}'
    + 'gtag("js",new Date());gtag("config",' + JSON.stringify(id) + ');</script>';
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === '/robots.txt') {
      return new Response(request.method === 'HEAD' ? null : 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    }
    if (pathname === '/sitemap.xml') {
      return new Response(request.method === 'HEAD' ? null : sitemap(), {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' }
      });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    if (pages.includes(pathname + '/')) {
      return Response.redirect(origin + pathname + '/' + url.search, 308);
    }
    if (!Object.hasOwn(assets, pathname)) {
      return new Response('Not found', { status: 404 });
    }

    const [kind, packed] = assets[pathname];
    const headers = { 'Content-Type': mime[kind], 'Cache-Control': kind === 'html' ? 'no-cache' : 'public, max-age=3600' };
    if (request.method === 'HEAD') return new Response(null, { headers });

    const bytes = Uint8Array.from(atob(packed), character => character.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    if (kind !== 'html') return new Response(stream, { headers });

    const html = await new Response(stream).text();
    return new Response(html.replace('</head>', analytics(env.GA_MEASUREMENT_ID) + '</head>'), { headers });
  }
};
