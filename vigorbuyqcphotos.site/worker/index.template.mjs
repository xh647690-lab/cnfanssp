import {catalog} from './catalog.mjs';
import {assets} from './assets.mjs';

export default {
  async fetch(request, env = {}) {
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
    let content = asset[0];
    if (asset[1] === 'text/html' && /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID ?? '')) {
      const id = env.GA4_MEASUREMENT_ID;
      const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>' +
        '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + id + '");</script>';
      content = content.replace('</head>', tag + '</head>');
    }
    return new Response(content, {headers:{...headers,'Content-Type':asset[1]+'; charset=utf-8'}});
  }
};
