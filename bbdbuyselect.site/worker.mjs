import {files, snapshot} from './bundle.mjs';

const origin = 'https://www.cnfanssp.com';
const production = 'https://bbdbuyselect.site';
const headers = {'x-content-type-options':'nosniff'};
const sitemapPaths = Object.keys(files).filter(key => key.endsWith(':en')).map(key => key.slice(0,-3));
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>'
  + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  + sitemapPaths.map(path => '<url><loc>' + production + path + '</loc></url>').join('')
  + '</urlset>';

function pageHead(path, lang, id) {
  const canonical = production + path + (lang === 'en' ? '' : '?lang=' + lang);
  const alternates = Object.keys(files).filter(key => key.startsWith(path + ':')).map(key => {
    const code = key.slice(path.length + 1);
    return '<link rel="alternate" hreflang="' + (code === 'zh' ? 'zh-CN' : code) + '" href="'
      + production + path + (code === 'en' ? '' : '?lang=' + code) + '">';
  }).join('');
  const analytics = /^G-[A-Z0-9]{6,20}$/.test(id ?? '')
    ? '<script async src="https://www.googletagmanager.com/gtag/js?id=' + id + '"></script>'
      + '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + id + '");</script>'
    : '';
  return '<link rel="canonical" href="' + canonical + '">' + alternates
    + '<link rel="alternate" hreflang="x-default" href="' + production + path + '">' + analytics;
}

function attribute(html, name) {
  return html.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*["\']([^"\']+)["\']', 'i'))?.[1] ?? '';
}

function clean(html = '') {
  return html.replace(/<[^>]*>/g, '').replace(/&(amp|quot|apos|lt|gt|nbsp|#39);/g, (_, code) => ({
    amp:'&', quot:'"', apos:"'", lt:'<', gt:'>', nbsp:' ', '#39':"'"
  })[code]).trim();
}

function sourceImage(tag = '') {
  const value = attribute(tag, 'data-src') || attribute(tag, 'data-original') || attribute(tag, 'src');
  if (!value) return '';
  try {
    const url = new URL(value, origin);
    return url.protocol === 'https:' && ['www.cnfanssp.com','cnfanssp.com'].includes(url.hostname) && url.pathname.startsWith('/uploads/') ? url.href : '';
  } catch {
    return '';
  }
}

export function readProducts(html) {
  const products = new Map();
  const cards = html.split(/<div\b[^>]*\bclass=["'][^"']*\bproduct-card\b[^"']*["'][^>]*>/gi).slice(1);
  for (const card of cards) {
    const path = card.match(/\/AllProducts\/\d+\.html/i)?.[0];
    const name = clean(card.match(/<h[2-5]\b[^>]*>([\s\S]*?)<\/h[2-5]>/i)?.[1]);
    const price = clean(card.match(/class=["'][^"']*\bproduct-price\b[^"']*["'][^>]*>([\s\S]*?)<\//i)?.[1]);
    const image = sourceImage(card.match(/<img\b[^>]*>/i)?.[0]);
    if (path && name && !products.has(path)) products.set(path, {path, name, price, image});
    if (products.size >= 48) break;
  }
  return [...products.values()];
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const isProduction = url.origin === production;
    const responseHeaders = isProduction ? headers : {...headers, 'x-robots-tag':'noindex, nofollow'};
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, {status:405, headers:{...headers,allow:'GET, HEAD'}});
    if (url.pathname === '/api/catalog') {
      let result = {items:snapshot, snapshot:true};
      try {
        const upstream = await fetch(origin + '/AllProducts/', {signal:AbortSignal.timeout(4500), cf:{cacheTtl:120}});
        if (upstream.ok) {
          const items = readProducts(await upstream.text());
          if (items.length) result = {items, snapshot:false};
        }
      } catch {
        // The last catalog exported from CNFansSP is available during upstream errors.
      }
      return Response.json(result, {headers:{...headers,'cache-control':result.snapshot ? 'no-store' : 'public,max-age=60'}});
    }
    if (url.pathname === '/robots.txt') {
      const robots = isProduction ? 'User-agent: *\nAllow: /\nSitemap: ' + production + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n';
      return new Response(request.method === 'HEAD' ? null : robots, {headers:{...responseHeaders,'content-type':'text/plain; charset=utf-8'}});
    }
    if (isProduction && url.pathname === '/sitemap.xml') {
      return new Response(request.method === 'HEAD' ? null : sitemap, {headers:{...headers,'content-type':'application/xml; charset=utf-8'}});
    }
    if (url.pathname === '/search/') {
      const query = (url.searchParams.get('keywords') ?? '').trim();
      if (!query) return Response.redirect(origin + '/AllProducts/', 302);
      if (query === '7632511460') return Response.redirect(origin + '/AllProducts/6667.html', 302);
      return Response.redirect(origin + '/search.html?' + new URLSearchParams({channelid:'2',keywords:query}), 302);
    }
    const lang = url.searchParams.get('lang') ?? 'en';
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname + '/';
    const file = files[path + ':' + lang] ?? files[path + ':en'] ?? files[url.pathname];
    if (!Array.isArray(file)) return new Response('Not found', {status:404,headers});
    let body = file[1];
    if (isProduction && file[0] === 'text/html') {
      const pageLanguage = Object.hasOwn(files, path + ':' + lang) ? lang : 'en';
      body = body.replace('<meta name="robots" content="noindex, nofollow">', pageHead(path,pageLanguage,env.GA4_MEASUREMENT_ID));
    }
    return new Response(request.method === 'HEAD' ? null : body, {headers:{...responseHeaders, 'content-type':file[0] + '; charset=utf-8'}});
  }
};
