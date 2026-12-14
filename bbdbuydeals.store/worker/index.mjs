import { getCatalog } from './catalog.mjs';

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const { pathname } = url;
    const primary = url.origin === siteOrigin;
    const headers = primary ? {} : { 'X-Robots-Tag': 'noindex, nofollow' };
    if (url.hostname === 'www.' + new URL(siteOrigin).hostname || (url.hostname === new URL(siteOrigin).hostname && !primary)) {
      return Response.redirect(siteOrigin + url.pathname + url.search, 308);
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status:405, headers:{ ...headers, Allow:'GET, HEAD' } });
    }
    if (pathname === '/api/catalog') {
      if (request.method === 'HEAD') return new Response(null,{headers:{...headers,'Content-Type':'application/json'}});
      const catalog = await getCatalog();
      return Response.json(catalog, {
        headers:{...headers, 'Cache-Control':catalog.source === 'live' ? 'public, max-age=120' : 'public, max-age=30'}
      });
    }
    if (!pathname.endsWith('/') && Object.hasOwn(assets, pathname + '/')) {
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : null;
    if (asset) {
      let body = asset.binary ? Uint8Array.from(atob(asset.body), character => character.charCodeAt(0)) : asset.body;
      const measurementId = env.GA_MEASUREMENT_ID ?? 'G-CGWYMW9525';
      if (primary && asset.type.startsWith('text/html') && /^G-[A-Z0-9]{4,20}$/.test(measurementId ?? '')) {
        body = body.replace('</head>', '<script async src="https://www.googletagmanager.com/gtag/js?id='+measurementId+'"></script>'
          + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurementId+'");</script></head>');
      }
      return new Response(request.method === 'HEAD' ? null : body, {headers:{...headers,'Content-Type':asset.type}});
    }
    return new Response('Page not found', {status:404,headers});
  }
};
