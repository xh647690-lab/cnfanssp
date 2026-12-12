import { loadCatalog } from './catalog.js';

const publicOrigin = 'https://bbdbuypicks.site';
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  Object.keys(assets).filter(path => assets[path].type.startsWith('text/html'))
    .map(path => '<url><loc>' + publicOrigin + path + '</loc></url>').join('') +
  '</urlset>\n';

function addAnalytics(page, measurement) {
  if (!/^G-[A-Z0-9]+$/.test(measurement || '')) return page;
  const config = JSON.stringify(measurement);
  const script = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurement +
    '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
    'gtag("js",new Date());gtag("config",' + config + ');</script>';
  return page.replace('</head>', () => script + '</head>');
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const { pathname } = url;
    const live = url.origin === publicOrigin;
    const headers = live ? {} : { 'x-robots-tag': 'noindex, nofollow' };
    if (pathname === '/robots.txt') {
      const policy = live ? 'Allow: /\nSitemap: ' + publicOrigin + '/sitemap.xml\n' : 'Disallow: /\n';
      return new Response('User-agent: *\n' + policy, {
        headers: { ...headers, 'content-type': 'text/plain; charset=utf-8' }
      });
    }
    if (pathname === '/sitemap.xml' && live) {
      return new Response(sitemap, { headers: { 'content-type': 'application/xml; charset=utf-8' } });
    }
    if (pathname === '/api/catalog') {
      try {
        const catalog = await loadCatalog();
        return Response.json(catalog, { headers: { ...headers, 'cache-control': 'no-store' } });
      } catch {
        return Response.json({ error: 'CNFansSP catalog unavailable' }, {
          status: 503, headers: { ...headers, 'cache-control': 'no-store' }
        });
      }
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : null;
    if (!asset && Object.hasOwn(assets, pathname + '/')) {
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    if (!asset) return new Response('Not found', { status: 404, headers });
    let body = asset.binary ? Uint8Array.from(atob(asset.body), byte => byte.charCodeAt(0)) : asset.body;
    if (live && asset.type.startsWith('text/html')) body = addAnalytics(body, env.GA4_MEASUREMENT_ID);
    return new Response(body, { headers: { ...headers, 'content-type': asset.type } });
  }
};
