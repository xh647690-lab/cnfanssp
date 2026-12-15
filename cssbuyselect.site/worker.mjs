import { pages, script, locales, logo, icon } from './assets.js';

const origin = 'https://www.cnfanssp.com';
const listingPath = /^\/AllProducts\/\d+\.html$/i;

function sourceLink(value, base) {
  if (!value) return null;
  try {
    const url = new URL(value, base);
    if (url.protocol === 'https:' && ['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname)) return url;
  } catch { /* Ignore malformed URLs in the upstream markup. */ }
  return null;
}

async function catalog() {
  const upstream = await fetch(origin + '/AllProducts/', {signal: AbortSignal.timeout(7000), redirect: 'error'});
  if (!upstream.ok || !upstream.headers.get('content-type')?.includes('text/html')) throw new Error('Invalid upstream response');
  const records = new Map();
  let current;
  const parsed = new HTMLRewriter()
    .on('a[href]', {
      element(el) {
        current = null;
        const url = sourceLink(el.getAttribute('href'), origin);
        if (!url || !listingPath.test(url.pathname)) return;
        const key = url.pathname;
        const entry = records.get(key) || {url: url.href, snippets: [], name: ''};
        const chunks = [];
        current = entry;
        const title = el.getAttribute('title')?.trim();
        if (title && !entry.name) entry.name = title;
        records.set(key, entry);
        el.onEndTag(() => { entry.snippets.push(chunks.join('').trim()); current = null; });
        entry.chunks = chunks;
      },
      text(chunk) { current?.chunks.push(chunk.text); }
    })
    .on('a[href] img', {
      element(el) {
        if (!current) return;
        const image = sourceLink(el.getAttribute('data-src') || el.getAttribute('data-original') || el.getAttribute('src'), origin);
        if (image && !current.image) current.image = image.href;
        const alt = el.getAttribute('alt')?.trim();
        if (alt && !current.name) current.name = alt;
      }
    }).transform(upstream);
  await parsed.arrayBuffer();
  const output = [...records.values()].map(({url, name, image, snippets}) => ({
    url, image, name: (name || snippets.find(Boolean) || '').replace(/\s+/g,' ').slice(0,180)
  })).filter(item => item.name).slice(0,8);
  if (!output.length) throw new Error('Catalog markup unavailable');
  return output;
}

const canonical = 'https://cssbuyselect.site';
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  + Object.keys(pages).map(path => '<url><loc>'+canonical+path+'</loc></url>').join('')
  + '</urlset>';

function analyticsTag(id) {
  if (typeof id !== 'string' || !/^G-[A-Z0-9]{6,14}$/.test(id)) return '';
  return '<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script>'
    + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}'
    + 'gtag("js",new Date());gtag("config",'+JSON.stringify(id)+');</script>';
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const production = url.origin === canonical;
    const headers = {'X-Content-Type-Options':'nosniff'};
    if (!production) headers['X-Robots-Tag'] = 'noindex, nofollow';
    if (Object.hasOwn(pages, path)) {
      const metadata = production
        ? '<link rel="canonical" href="'+canonical+path+'">'+analyticsTag(env?.GA4_MEASUREMENT_ID)
        : '<meta name="robots" content="noindex,nofollow">';
      return new Response(pages[path].replace('%%DEPLOYMENT_METADATA%%',metadata), {
        headers:{...headers,'Content-Type':'text/html; charset=utf-8'}
      });
    }
    if (Object.hasOwn(pages, path+'/')) return Response.redirect(new URL(path+'/',url),308);
    const localeMatch = /^\/locale\/([a-z]{2})\.json$/.exec(path);
    if (localeMatch && Object.hasOwn(locales,localeMatch[1])) {
      return Response.json(locales[localeMatch[1]], {headers:{...headers,'Cache-Control':'max-age=300'}});
    }
    switch (path) {
      case '/robots.txt': return new Response(production ? 'User-agent: *\nAllow: /\nSitemap: '+canonical+'/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n',
        {headers:{...headers,'Content-Type':'text/plain; charset=utf-8'}});
      case '/sitemap.xml': return production ? new Response(sitemap,{headers:{...headers,'Content-Type':'application/xml; charset=utf-8'}})
        : new Response('Not found',{status:404,headers});
      case '/logo.png': return new Response(Uint8Array.from(atob(logo), c=>c.charCodeAt(0)), {headers:{...headers,'Content-Type':'image/png'}});
      case '/favicon.ico': return new Response(Uint8Array.from(atob(icon), c=>c.charCodeAt(0)), {headers:{...headers,'Content-Type':'image/x-icon'}});
      case '/app.js': return new Response(script, {headers:{...headers, 'Content-Type':'text/javascript; charset=utf-8'}});
      case '/catalog.json':
        try {
          return Response.json(await catalog(), {headers:{...headers,'Cache-Control':'no-store'}});
        } catch {
          return Response.json({error:'Catalog unavailable'}, {status:502,headers:{...headers,'Cache-Control':'no-store'}});
        }
      default: return new Response('Not found', {status:404,headers});
    }
  }
};
