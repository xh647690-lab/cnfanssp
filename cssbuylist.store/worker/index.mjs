import { getCatalog } from './catalog.mjs';

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const { pathname } = url;
    const headers = url.hostname === 'cssbuylist.store' ? {} : { 'X-Robots-Tag': 'noindex, nofollow' };
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status:405, headers:{ ...headers, Allow:'GET, HEAD' } });
    }
    if (pathname === '/api/catalog') {
      if (request.method === 'HEAD') return new Response(null,{headers:{...headers,'Content-Type':'application/json'}});
      const catalog = await getCatalog();
      return Response.json(catalog, {
        status: catalog.products.length ? 200 : 503,
        headers:{...headers, 'Cache-Control':'no-store'}
      });
    }
    if (!pathname.endsWith('/') && Object.hasOwn(assets, pathname + '/')) {
      url.pathname += '/';
      return Response.redirect(url, 308);
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : null;
    if (asset) {
      const body = asset.binary ? Uint8Array.from(atob(asset.body), character => character.charCodeAt(0)) : asset.body;
      const responseHeaders = {...headers,'Content-Type':asset.type};
      const isPage = asset.type.startsWith('text/html');
      if (isPage) {
        responseHeaders.Vary = 'Cookie';
        responseHeaders['Cache-Control'] = 'private, no-cache';
      }
      const response = new Response(request.method === 'HEAD' ? null : body, {headers:responseHeaders});
      if (!isPage || request.method !== 'GET') return response;
      const page = localizePage(response, request.headers.get('Cookie'));
      const analyticsId = env.GA4_MEASUREMENT_ID;
      if (url.hostname !== 'cssbuylist.store' || !/^G-[A-Z0-9]{4,20}$/.test(analyticsId ?? '')) return page;
      return new HTMLRewriter().on('head', { element(head) {
        head.append('<script async src="https://www.googletagmanager.com/gtag/js?id=' + analyticsId + '"></script>'
          + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}'
          + 'gtag("js",new Date());gtag("config",' + JSON.stringify(analyticsId) + ');</script>', { html:true });
      } }).transform(page);
    }
    return new Response('Page not found', {status:404,headers});
  }
};
