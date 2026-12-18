const MAIN='https://cnfanssp.com';
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeJSON=x=>JSON.stringify(x).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
export function parse(html){
 const cards=html.split(/<div class="product-card glass-card"/).slice(1),out=[];
 for(const c of cards){
  const url=c.match(/href="(\/AllProducts\/\d+\.html)"/)?.[1];
  const image=c.match(/data-src="(\/uploads\/[^"]+)"/)?.[1];
  const name=c.match(/alt="([^"]*)"/)?.[1];
  const price=c.match(/class="product-price">\s*([^<]+)/)?.[1]?.trim();
  if(url&&image&&name&&price)out.push({url:MAIN+url,image:MAIN+image,name:decode(name),price:decode(price)});
  if(out.length>=24)break;
 }return out;
}
const ORIGIN='https://ootdbuyhaul.site';
const headers={'Content-Type':'text/html; charset=UTF-8','Cache-Control':'no-store'};
function staticBytes(base64,type){return new Response(Uint8Array.from(atob(base64),c=>c.charCodeAt(0)),{headers:{'Content-Type':type,'Cache-Control':'public,max-age=86400'}})}
export default {async fetch(request,env={}){
 const u=new URL(request.url),path=u.pathname;
 const isProduction=u.hostname==='ootdbuyhaul.site';
 const routes=['/','/catalog/','/categories/','/guide/','/faq/','/articles/',...TRANSLATIONS.en.articles.map(a=>'/articles/'+a.slug+'/')];
 if(path==='/robots.txt')return new Response(isProduction?'User-agent: *\nAllow: /\nSitemap: '+ORIGIN+'/sitemap.xml\n':'User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
 if(path==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(p=>'<url><loc>'+ORIGIN+p+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public,max-age=300'}});
 const htmlToken=String(env.GSC_HTML_FILE||'');
 if(/^google[a-zA-Z0-9]+\.html$/.test(htmlToken)&&path==='/'+htmlToken)return new Response('google-site-verification: '+htmlToken,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
 const bingToken=String(env.BING_VERIFICATION||'');
 if(path==='/BingSiteAuth.xml'&&/^[A-Za-z0-9]+$/.test(bingToken))return new Response('<?xml version="1.0" encoding="utf-8"?><users><user>'+bingToken+'</user></users>',{headers:{'Content-Type':'application/xml; charset=utf-8'}});

 if(path==='/logo.png')return staticBytes(LOGO,'image/png');
 if(path==='/favicon.ico')return staticBytes(FAVICON,'image/x-icon');
 const locale=path.match(/^\/i18n\/([a-z]+)\.json$/)?.[1];
 if(locale)return TRANSLATIONS[locale]?Response.json(TRANSLATIONS[locale],{headers:{'Cache-Control':'public,max-age=3600'}}):new Response('Not found',{status:404});
 if(path!== '/'&&!path.endsWith('/')&&(/^\/(catalog|categories|guide|faq|articles)(\/[^/]+)?$/.test(path))){u.pathname=path+'/';return Response.redirect(u,301)}
 const article=path.startsWith('/articles/')&&path!=='/articles/'?TRANSLATIONS.en.articles.find(a=>path==='/articles/'+a.slug+'/'):null;
 if(!['/','/catalog/','/categories/','/guide/','/faq/','/articles/'].includes(path)&&!article)return new Response('Not found',{status:404});
 let data=[];
 if(['/','/catalog/','/categories/'].includes(path))try{const r=await fetch(MAIN+'/AllProducts/',{headers:{'User-Agent':'Mozilla/5.0 (compatible; catalog reader)'},signal:AbortSignal.timeout(9000)});if(r.ok)data=parse(await r.text())}catch(e){}
 // Send only the editorial material used by this route; switching is synchronous.
 const selected=(request.headers.get('Cookie')||'').match(/(?:^|;\s*)ootd-language=([a-z]+)(?:;|$)/)?.[1];
 const initialLocale=selected&&TRANSLATIONS[selected]?selected:'en';
 const compact=a=>({slug:a.slug,title:a.title,summary:a.summary});
 const pack=Object.fromEntries(Object.entries(TRANSLATIONS).map(([code,d])=>[code,{
  labels:d.labels,
  faq:path==='/faq/'?d.faq:path==='/'?d.faq.slice(0,3):[],
  articles:article?d.articles.filter(a=>a.slug===article.slug):path==='/articles/'?d.articles.map(compact):path==='/'||path==='/guide/'?d.articles.slice(0,3).map(compact):[]
 }]));
 const t=LANGS[initialLocale][1].split('|'),l=TRANSLATIONS[initialLocale].labels,x=EXTRA[initialLocale];
 const result=renderPage(initialLocale,pack[initialLocale],data,path,Number(u.searchParams.get('page'))||1);
 const options=Object.entries(LANGS).map(([code,[name]])=>'<option value="'+esc(code)+'"'+(code===initialLocale?' selected':'')+'>'+esc(name+' '+code.toUpperCase())+'</option>').join('');
 const ga=String(env.GA4_MEASUREMENT_ID||'');
 const seo='<meta name="robots" content="'+(isProduction?'index,follow':'noindex,nofollow')+'"><link rel="canonical" href="'+ORIGIN+esc(path)+'">'+(env.GSC_VERIFICATION?'<meta name="google-site-verification" content="'+esc(env.GSC_VERIFICATION)+'">':'')+(bingToken?'<meta name="msvalidate.01" content="'+esc(bingToken)+'">':'')+(isProduction&&/^G-[A-Z0-9]+$/.test(ga)?'<script async src="https://www.googletagmanager.com/gtag/js?id='+ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",'+JSON.stringify(ga)+');</script>':'');
 let html=PAGE.replace('__SEO_HEAD__',()=>seo).replace('<html lang="en">','<html lang="'+initialLocale+'">')
  .replace('__PAGE_TITLE__',()=>esc(result.title)).replace('__PAGE_DESC__',()=>esc(result.description))
  .replace('__INITIAL__',()=>result.html)
  .replace(/(data-k="(\d+)"[^>]*>)[^<]*(<)/g,(_,a,i,b)=>a+esc(t[Number(i)])+b)
  .replace(/(data-ed="(\d+)"[^>]*>)[^<]*(<)/g,(_,a,i,b)=>a+esc(l[Number(i)])+b)
  .replace(/(data-extra="(\d+)"[^>]*>)[^<]*(<)/g,(_,a,i,b)=>a+esc(x[Number(i)])+b)
  .replace('aria-label="Language" id="lang"></select>','aria-label="'+esc(x[1])+'" title="'+esc(x[1])+'" id="lang">'+options+'</select>')
  .replace('/*DATA*/',()=> 'const DATA='+safeJSON(data)+';const EDITORIAL_PACK='+safeJSON(pack)+';const INITIAL_LOCALE='+safeJSON(initialLocale)+';');

 return new Response(html,{headers:{...headers,'Vary':'Cookie','X-Robots-Tag':isProduction?'index,follow':'noindex,nofollow'}});
}};
