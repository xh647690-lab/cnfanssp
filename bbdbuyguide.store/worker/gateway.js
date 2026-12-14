export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const { pathname } = url;
    const headers = url.hostname === 'bbdbuyguide.store' ? {} : { 'x-robots-tag': 'noindex, nofollow' };
    if (pathname === '/api/catalog') {
      try {
        const catalog = await loadCatalog();
        return Response.json(catalog, { headers: { ...headers, 'cache-control': 'public, max-age=120' } });
      } catch {
        return Response.json({ error: 'CNFansSP unavailable' }, { status: 503, headers });
      }
    }
    if (!Object.hasOwn(assets, pathname)) {
      if (Object.hasOwn(assets, pathname + '/')) {
        url.pathname += '/';
        return Response.redirect(url, 308);
      }
      return new Response('Not found', { status: 404, headers });
    }
    const asset = assets[pathname];
    let body = asset.binary ? Uint8Array.from(atob(asset.body), char => char.charCodeAt(0)) : asset.body;
    const gaId = env.GA4_MEASUREMENT_ID;
    if (url.hostname === 'bbdbuyguide.store' && asset.type.startsWith('text/html') && /^G-[A-Z0-9]+$/.test(gaId ?? '')) {
      const config = JSON.stringify(gaId);
      const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + gaId +
        '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}' +
        'gtag("js",new Date());gtag("config",' + config + ');</script>';
      body = body.replace('</head>', tag + '</head>');
    }
    return new Response(body, { headers: { ...headers, 'content-type': asset.type } });
  }
};
