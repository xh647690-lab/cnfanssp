const BASE='https://www.cnfanssp.com';
const CATS={'Shoes':'/shoes/','Sweatshirts':'/hoodies-sweaters/','T-Shirts':'/t-shirts/','Jackets':'/jackets/','Pants/Shorts':'/pants-shorts/','Headwear':'/headwear/','Accessories':'/accessories/','Short Sets':'/short-sets/','Electronics':'/electronics/','Other Stuff':'/other-stuff/','Jersey':'/Jersey/'};
const safe=x=>{const u=new URL(x,BASE);if(!['www.cnfanssp.com','cnfanssp.com'].includes(u.hostname)||u.protocol!=='https:')throw Error('Invalid source');return u.href};
function parse(html){for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{const d=JSON.parse(m[1]);if(d['@type']!=='ItemList')continue;return d.itemListElement.flatMap(x=>{try{const p=x.item;return p.name&&p.image&&x.url?[{name:p.name,image:safe(p.image),url:safe(x.url),price:p.offers?.price,currency:p.offers?.priceCurrency}]:[]}catch{return []}})}catch{}}return []}
async function read(path){try{const r=await fetch(BASE+path,{headers:{Accept:'text/html'},signal:AbortSignal.timeout(15000)});return r.ok?parse(await r.text()):[]}catch{return []}}

const ESC=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const routes=['/','/spreadsheet','/categories','/guide','/faq','/articles',...TOPICS.map(t=>'/articles/'+t.slug)];
function langFor(request,url){let query=url.searchParams.get('lang'),cookie=(request.headers.get('cookie')||'').match(/(?:^|; *)hipo_lang=([^;]+)/)?.[1];return Object.hasOwn(LOCALES.packs,query)?query:Object.hasOwn(LOCALES.packs,cookie)?cookie:'en'}
function ssr(request,u,path){
 let locale=langFor(request,u),pack=LOCALES.packs[locale],t=k=>pack.ui[k]||k;
 let index=TOPICS.findIndex(x=>path==='/articles/'+x.slug),title=path==='/'?t('hero'):index>=0?pack.articles[index].title:t(({spreadsheet:'sheet',categories:'categories',guide:'guide',faq:'faq',articles:'articles'})[path.slice(1)]);
 let desc=index>=0?pack.articles[index].intro:t('sub');
 let out=HTML.replace('<body>','<body data-page="'+(path==='/'?'home':index>=0?'article':path.slice(1))+'">').replace('<html lang="en">','<html lang="'+locale+'">').replace('<title>HipoBuy Finds</title>','<title>'+ESC(title)+' | HipoBuy</title><meta name="description" content="'+ESC(desc)+'">').replace('__INITIAL_LANG__',JSON.stringify(locale));
 out=out.replace(/(<([a-z][\w-]*)\b[^>]*\bdata-t="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/gi,(_m,open,_tag,key,_old,close)=>open+ESC(t(key))+close);
 out=out.replace(/(<input\b[^>]*\bdata-p="([^"]+)"[^>]*>)/gi,(_m,tag,key)=>tag.slice(0,-1)+' placeholder="'+ESC(t(key))+'" aria-label="'+ESC(t('search'))+'">');
 out=out.replace('<select id="lang"></select>','<select id="lang" aria-label="'+ESC(t('language'))+'">'+Object.entries(LOCALES.names).map(([k,v])=>'<option value="'+ESC(k)+'"'+(k===locale?' selected':'')+'>'+ESC(v)+'</option>').join('')+'</select>');
 const categories=Object.entries(CATS).map(([k,p])=>'<a class="cat" href="'+BASE+p+'"><span>'+ESC(t(k))+'</span></a>').join('');
 out=out.replace('<div id="cats" class="cats"></div>','<div id="cats" class="cats">'+categories+'</div>');
 out=out.replace('<div class="grid" id="products"></div>','<div class="grid" id="products"><a class="empty" href="'+BASE+'/AllProducts/">'+ESC(t('loading'))+'</a></div>');
 let faq=pack.faq.slice(0,path==='/'?3:6).map(([q,a])=>'<details name="faq-items"><summary>'+ESC(q)+'</summary><p>'+ESC(a)+'</p></details>').join('');
 out=out.replace('<div id="faqList"></div>','<div id="faqList">'+faq+'</div>');
 let articles=pack.articles.slice(0,path==='/'?3:4).map((a,i)=>'<a class="article-card" href="/articles/'+TOPICS[i].slug+'"><h3>'+ESC(a.title)+'</h3><p>'+ESC(a.intro)+'</p><span class="read">'+ESC(t('read'))+'</span></a>').join('');
 out=out.replace('<div class="articles-grid" id="articleList"></div>','<div class="articles-grid" id="articleList">'+articles+'</div>');
 if(path!=='/'){
  out=out.replace('id="hero">','id="hero" hidden>');
  if(index<0)out=out.replace('<h1 id="pageTitle" class="page-title" hidden></h1>','<h1 id="pageTitle" class="page-title">'+ESC(title)+'</h1>');
  for(const k of ['categories','spreadsheet','guide','faq','articles'])if('/'+k!==path)out=out.replace('<section id="'+k+'">','<section id="'+k+'" hidden>');
  if(path==='/spreadsheet')out=out.replace('class="searchbox sheet-search" action="https://www.cnfanssp.com/search.html" method="get" hidden','class="searchbox sheet-search" action="https://www.cnfanssp.com/search.html" method="get"');
 }
 if(index>=0){const a=pack.articles[index];let body='<a class="back" href="/articles">'+ESC(t('back'))+'</a><h1>'+ESC(a.title)+'</h1><p>'+ESC(a.intro)+'</p>'+a.sections.map(([h,p])=>'<h2>'+ESC(h)+'</h2><p>'+ESC(p)+'</p>').join('')+'<details><summary>'+ESC(t('sources'))+'</summary>'+TOPICS[index].sources.map(url=>'<a href="'+ESC(url)+'" target="_blank" rel="noopener">'+ESC(new URL(url).hostname)+'</a>').join('')+'</details>';out=out.replace('<section id="articleDetail" hidden>','<section id="articleDetail">').replace('<article class="article-body" id="articleBody"></article>','<article class="article-body" id="articleBody">'+body+'</article>')}
 const canonical='https://hipobuyhaul.store'+path;
 let head='<link rel="canonical" href="'+ESC(canonical)+'">';
 let schema=index>=0?{'@context':'https://schema.org','@type':'Article',headline:pack.articles[index].title,description:desc,inLanguage:locale,mainEntityOfPage:canonical,citation:TOPICS[index].sources}:path==='/faq'?{'@context':'https://schema.org','@type':'FAQPage',inLanguage:locale,mainEntity:pack.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}:null;
 if(schema)head+='<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>';
 return out.replace('</head>',head+'</head>');
}
export default {async fetch(request, env = {}){const u=new URL(request.url);let path=u.pathname.replace(/\/$/,'')||'/';
 if(path==='/brand/logo.png'||path==='/brand/icon.png'){return new Response(Uint8Array.from(atob(path.endsWith('logo.png')?LOGO:ICON),c=>c.charCodeAt(0)),{headers:{'Content-Type':'image/png','Cache-Control':'public,max-age=86400'}})}
 if(path==='/api/catalog'){const [products,...groups]=await Promise.all([read('/AllProducts/'),...Object.values(CATS).map(read)]);return Response.json({products,categories:Object.fromEntries(Object.keys(CATS).map((k,i)=>[k,groups[i][0]||null]))},{headers:{'Cache-Control':'no-store'}})}
 if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: https://hipobuyhaul.store/sitemap.xml\n',{headers:{'content-type':'text/plain'}});
 if(path==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(p=>'<url><loc>'+ESC('https://hipobuyhaul.store'+p)+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml'}});
 if(!routes.includes(path))return new Response('Not found',{status:404});
 let html=ssr(request,u,path);const ga=env.GA_MEASUREMENT_ID;if(typeof ga==='string' && /^G-[A-Z0-9]+$/.test(ga)){html=html.replace('</head>','<script async src="https://www.googletagmanager.com/gtag/js?id='+ESC(ga)+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",'+JSON.stringify(ga)+');</script></head>')} return new Response(html,{headers:{'content-type':'text/html;charset=utf-8','Cache-Control':'no-store','Content-Language':langFor(request,u),'Vary':'Cookie'}})
}};
