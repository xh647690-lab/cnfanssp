import {catalog} from './catalog.mjs';
import {assets} from './assets.mjs';

export default {
  async fetch(request) {
    const {pathname} = new URL(request.url);
    const headers = {'X-Content-Type-Options':'nosniff'};
    if (pathname === '/api/catalog') {
      try {
        return Response.json(await catalog(), {headers});
      } catch {
        return Response.json({error:'Catalog unavailable'}, {status:502,headers});
      }
    }
    const asset = Object.hasOwn(assets, pathname) ? assets[pathname] : null;
    if (!asset && Object.hasOwn(assets, pathname + '/')) {
      return Response.redirect(new URL(pathname + '/', request.url), 308);
    }
    if (!asset) return new Response('Not found', {status:404,headers});
    return new Response(asset[0], {headers:{...headers,'Content-Type':asset[1]+'; charset=utf-8'}});
  }
};
