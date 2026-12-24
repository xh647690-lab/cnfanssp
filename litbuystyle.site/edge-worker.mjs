const SITE = 'https://litbuystyle.site';
const ORIGIN = 'https://litbuy-403-preview.pages.dev';
const ID = 'G-Z1YK6C6Z2Y';
const rewrite = value => value.replaceAll(ORIGIN, SITE).replaceAll('https://litbuy.food', SITE);
const tag = '<script async src="https://www.googletagmanager.com/gtag/js?id='+ID+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","'+ID+'");</script>';
export default {
 async fetch(request) {
  const url = new URL(request.url);
  if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed',{status:405});
  if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
  const upstream = new URL(ORIGIN); upstream.pathname = url.pathname; upstream.search = url.search;
  const response = await fetch(upstream, {method:request.method, redirect:'manual', headers:{Accept:request.headers.get('Accept') || '*/*'}});
  const headers=new Headers(response.headers);
  if(headers.has('location')) headers.set('location',rewrite(headers.get('location')));
  if(request.method==='HEAD') return new Response(null,{status:response.status,headers});
  if(url.pathname==='/sitemap.xml' && response.ok){
   const xml=rewrite(await response.text());
   headers.delete('content-length');headers.delete('content-encoding');headers.delete('etag');
   headers.set('content-type','application/xml; charset=utf-8');headers.set('cache-control','no-store');
   return new Response(xml,{status:response.status,headers});
  }
  if((headers.get('content-type')||'').includes('text/html')){
   headers.delete('content-length');headers.delete('etag');headers.delete('content-encoding');headers.delete('link');
   headers.set('cache-control','no-store');
   const body = await response.text();
   const canonical = SITE + url.pathname;
   return new HTMLRewriter()
    .on('link[rel="canonical"]',{element(e){e.setAttribute('href',canonical);}})
    .on('link[rel="alternate"][href]',{element(e){e.setAttribute('href',rewrite(e.getAttribute('href')));}})
    .on('meta[property="og:url"]',{element(e){e.setAttribute('content',canonical);}})
    .on('a[href]',{element(e){const h=e.getAttribute('href');if(h) e.setAttribute('href',rewrite(h));}})
    .on('head',{element(e){if(url.hostname==='litbuystyle.site')e.append(tag,{html:true});}})
    .transform(new Response(body,{status:response.status,headers}));
  }
  return new Response(response.body,{status:response.status,headers});
 }
};
