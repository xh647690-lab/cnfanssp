const canonicalOrigin = 'https://bbdbuydeals.site';
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  Object.entries(assets).filter(([, asset]) => asset.type.startsWith('text/html'))
    .map(([path]) => '<url><loc>' + canonicalOrigin + path + '</loc></url>').join('') +
  '</urlset>\n';

function analyticsTag(id) {
  if (!/^G-[A-Z0-9]+$/.test(id || '')) return '';
  return '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id +
    '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
    'gtag("js",new Date());gtag("config",' + JSON.stringify(id) + ');</script>';
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const { pathname } = url;
    const production = url.origin === canonicalOrigin;
    const headers = production ? {} : { 'x-robots-tag': 'noindex, follow' };
    if (pathname === '/robots.txt') {
      headers['content-type'] = 'text/plain; charset=utf-8';
      return new Response(production
        ? 'User-agent: *\nAllow: /\nSitemap: ' + canonicalOrigin + '/sitemap.xml\n'
        : 'User-agent: *\nAllow: /\n', { headers });
    }
    if (pathname === '/sitemap.xml') {
      headers['content-type'] = 'application/xml; charset=utf-8';
      return new Response(sitemap, { headers });
    }
    if (pathname === '/api/catalog') {
      headers['cache-control'] = 'no-store';
      try {
        return Response.json(await loadCatalog(), { headers });
      } catch {
        return Response.json({ error: 'CNFansSP catalog unavailable' }, { status: 503, headers });
      }
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : undefined;
    if (!asset && Object.hasOwn(assets, pathname + '/')) {
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    if (!asset) return new Response('Not found', { status: 404, headers });
    headers['content-type'] = asset.type;
    const body = asset.type.startsWith('text/html')
      ? asset.body.replace('</head>', () => '<link rel="canonical" href="' + canonicalOrigin + pathname + '">' +
        (production ? analyticsTag(env.GA4_MEASUREMENT_ID) : '') + '</head>')
      : asset.body;
    return new Response(body, { headers });
  },
};
