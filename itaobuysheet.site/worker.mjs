function escapeHtml(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function asset(data,type){return new Response(Uint8Array.from(atob(data),c=>c.charCodeAt(0)),{headers:{'Content-Type':type,'Cache-Control':'public,max-age=86400'}})}
function localized(lang,en,zh){return lang==='zh'?zh:lang==='en'?en:L10N[lang]?.[en]||en}
function renderPage(u,path,article,env){
 const candidate=u.searchParams.get('lang'),lang=Object.hasOwn(UI,candidate)?candidate:'en',t=UI[lang],x=UX[lang],name='iTaoBuy '+LABELS[lang][0];
 const tr=(en,zh)=>escapeHtml(localized(lang,en,zh));
 const rel=href=>{const url=new URL(href,u.origin);url.searchParams.set('lang',lang);return escapeHtml(url.pathname+url.search+url.hash)};
 const title=article?localized(lang,article.title,article.zh):({'/spreadsheet':t[1],'/categories':t[2],'/faq':t[3],'/guides':x[0]}[path]||name);
 let html=PAGE.replace('<html lang="en">','<html lang="'+lang+'">').replace('<title>iTaoBuy Sheet</title>','<title>'+escapeHtml(title)+(path==='/'?'':' | '+escapeHtml(name))+'</title>').replace('id="brandName">Finds</span>','id="brandName">'+escapeHtml(LABELS[lang][0])+'</span>').replace('aria-label="iTaoBuy Sheet"','aria-label="'+escapeHtml(name)+'"').replace('aria-label="Language"','aria-label="'+escapeHtml(LABELS[lang][7])+'"');
 // Only replace empty UI nodes in the document, not the embedded client program.
 const boundary=html.indexOf('<script>');let markup=html.slice(0,boundary),script=html.slice(boundary);
 markup=markup.replace(/(<([a-z0-9]+)\b[^>]*\bdata-(t|x)="(\d+)"[^>]*>)(<\/\2>)/gi,(_,opening,tag,kind,key,closing)=>opening+escapeHtml((kind==='t'?t:x)[Number(key)])+closing);
 markup=markup.replace(/(<input\b[^>]*\bdata-ph="(\d+)"[^>]*)(>)/gi,(_,input,key,end)=>input.replace(/aria-label="[^"]*"/g,'aria-label="'+escapeHtml(t[+key])+'"')+' placeholder="'+escapeHtml(t[+key])+'"'+end);
 markup=markup.replace(/href="(\/(?!\/)[^"]*)"/g,(_,href)=>href.startsWith('/brand-logo')||href.startsWith('/favicon')?'href="'+href+'"':'href="'+rel(href)+'"');
 if(path==='/'||path==='/faq'){
  const faqs=path==='/'?CONTENT.faqs.slice(0,3):CONTENT.faqs;
  markup=markup.replace('<!--FAQ_LIST-->',faqs.map((f,i)=>path==='/'?'<a class="resource-card" href="'+rel('/faq?q='+i)+'"><h3>'+tr(f.q,f.zq)+'</h3><p>'+tr(f.a,f.za)+'</p></a>':'<details><summary>'+tr(f.q,f.zq)+'</summary><p>'+tr(f.a,f.za)+'</p></details>').join(''))
 }
 if(path==='/'||path==='/guides'){
  const guides=path==='/'?CONTENT.articles.slice(0,3):CONTENT.articles;
  markup=markup.replace('<!--GUIDE_LIST-->',guides.map(a=>'<a class="resource-card" href="'+rel('/guides/'+a.slug)+'"><h3>'+tr(a.title,a.zh)+'</h3><p>'+tr(a.desc,a.zdesc)+'</p></a>').join(''))
 }
 if(article){markup=markup.replace('Independent iTaoBuy product discovery directory powered by CNFansSP.',tr(article.desc,article.zdesc)).replace('<!--ARTICLE_BODY-->','<h1>'+tr(article.title,article.zh)+'</h1><p>'+tr(article.desc,article.zdesc)+'</p>'+article.sections.map(s=>'<h2>'+tr(s.h,s.zh)+'</h2><p>'+tr(s.p,s.zp)+'</p>').join(''))}
 let extraHead='<link rel="canonical" href="https://itaobuysheet.site'+path+'">';
 const id=env?.GA4_ID;if(typeof id==='string'&&/^G-[A-Z0-9]+$/.test(id))extraHead+='<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script>';
 const bing=env?.BING_VERIFICATION;if(typeof bing==='string'&&/^[A-Za-z0-9_-]+$/.test(bing))extraHead+='<meta name="msvalidate.01" content="'+bing+'">';
 const gsc=env?.GSC_VERIFICATION;if(typeof gsc==='string'&&/^[A-Za-z0-9_-]+$/.test(gsc))extraHead+='<meta name="google-site-verification" content="'+gsc+'">';
 markup=markup.replace('</head>',extraHead+'</head>');return markup+script
}
export default {async fetch(req,env){const u=new URL(req.url),path=u.pathname.replace(/\/$/,'')||'/';if(path==='/brand-logo.png')return asset(LOGO,'image/png');if(path==='/favicon.ico')return asset(FAVICON,'image/x-icon');if(path==='/api/products'){try{const data=await products('AllProducts');if(!data.length)throw Error('Empty source');return Response.json(data,{headers:{'Cache-Control':'no-store'}})}catch(err){return Response.json({error:'Upstream unavailable'},{status:502})}}if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://itaobuysheet.site/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=utf-8'}});if(path==='/sitemap.xml'){const paths=['/','/spreadsheet','/categories','/faq','/guides',...CONTENT.articles.map(a=>'/guides/'+a.slug)];return new Response('<?xml version="1.0" encoding="UTF-8"?>'+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(p=>'<url><loc>https://itaobuysheet.site'+p+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml;charset=utf-8','cache-control':'public,max-age=3600'}})};const article=path.startsWith('/guides/')?CONTENT.articles.find(a=>path==='/guides/'+a.slug):null;if(!article&&!['/','/spreadsheet','/categories','/faq','/guides'].includes(path))return new Response('Not found',{status:404});return new Response(renderPage(u,path,article,env),{headers:{'content-type':'text/html;charset=utf-8','x-robots-tag':'index, follow','cache-control':'no-store'}})}};
