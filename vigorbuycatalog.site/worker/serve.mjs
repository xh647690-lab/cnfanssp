import {catalog} from './catalog.mjs';
import {assets} from './assets.mjs';

const productionHost = 'vigorbuycatalog.site';

export default {
  async fetch(request, env = {}) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null,{status:405,headers:{Allow:'GET, HEAD'}});
    }
    const url = new URL(request.url);
    const {pathname} = url;
    const production = url.hostname === productionHost;
    if (pathname === '/catalog.json') {
      try {
        return Response.json(request.method === 'HEAD' ? null : await catalog(), {
          headers:{'cache-control':'public, max-age=120'},
        });
      } catch {
        return Response.json({error:'CNFansSP is unavailable'}, {status:502});
      }
    }

    if (!Object.hasOwn(assets,pathname) && Object.hasOwn(assets,pathname + '/')) {
      url.pathname = pathname + '/';
      return Response.redirect(url.href,308);
    }

    const asset = Object.hasOwn(assets,pathname) ? assets[pathname] : null;
    if (!asset) return new Response('Not found',{status:404});
    const headers = {'content-type':asset.type};
    if (!production) headers['x-robots-tag'] = 'noindex, nofollow';

    let body = asset.body;
    const measurementId = env.GA4_MEASUREMENT_ID;
    if (production && asset.type.startsWith('text/html') && /^G-[A-Z0-9]{6,20}$/.test(measurementId ?? '')) {
      body = body.replace('</head>', googleTag(measurementId) + '</head>');
    }
    return new Response(request.method === 'HEAD' ? null : body,{headers});
  },
};

function googleTag(id) {
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');</script>`;
}
