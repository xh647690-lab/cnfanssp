const ORIGIN='https://usfansdeals.store';
const BASE='https://www.cnfanssp.com';
function safe(s){try{const u=new URL(s,BASE);return u.protocol==='https:'&&['www.cnfanssp.com','cnfanssp.com'].includes(u.hostname)&&!u.username&&!u.password?u.href:''}catch{return ''}}
function normalized(x){return {name:String(x.name||'').trim(),url:safe(x.url),image:x.image?safe(x.image):'',price:String(x.price||'').trim()}}
async function read(path){const res=await fetch(BASE+path,{headers:{Accept:'text/html','User-Agent':'Mozilla/5.0'},signal:AbortSignal.timeout(10000)});if(!res.ok)throw Error('Source '+res.status);let html=await res.text(),list=[];for(const m of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)){try{const j=JSON.parse(m[1]);for(const d of Array.isArray(j)?j:[j])if(d['@type']==='ItemList')for(const x of d.itemListElement||[]){const p=x.item||x;list.push(normalized({name:p.name,url:x.url||p.url,image:Array.isArray(p.image)?p.image[0]:p.image,price:p.offers?.price!=null?(p.offers.priceCurrency||'')+' '+p.offers.price:''}))}}catch{}}
if(!list.some(x=>x.name&&x.url)){let item;list=[];await new HTMLRewriter().on('.product-card',{element(){item={name:'',price:''};list.push(item)}}).on('.product-card .product-image',{element(e){if(item)item.url=e.getAttribute('href')}}).on('.product-card .product-image img',{element(e){if(item)item.image=e.getAttribute('data-src')||e.getAttribute('src')}}).on('.product-card .product-title h3',{text(t){if(item)item.name+=t.text}}).on('.product-card .product-price',{text(t){if(item)item.price+=t.text}}).transform(new Response(html)).arrayBuffer();list=list.map(normalized)}
let categories={},category;
try{await new HTMLRewriter().on('.category-item',{element(e){category={name:'',url:safe(e.getAttribute('href'))}}}).on('.category-item h3',{text(t){if(category)category.name+=t.text;if(t.lastInTextNode&&category?.url&&category.name.trim()){const k=category.name.trim();categories[k==='Hoodies/Sweaters'?'Sweatshirts':k]=category.url}}}).transform(new Response(html)).arrayBuffer()}catch{}
return {products:list.filter(p=>p.name&&p.url&&new URL(p.url).pathname.startsWith('/AllProducts/')).slice(0,60),categories}}
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function initialHTML(url,path,index){
 const locale=Object.hasOwn(DICT.packs,url.searchParams.get('lang'))?url.searchParams.get('lang'):'en';
 const pack=DICT.packs[locale],t=k=>pack.ui[k]||'', home=path==='/',page=path.split('/')[1]||'home';
 let html=HTML.replace('<html lang="en">','<html lang="'+locale+'">');
 const title=index>=0?pack.articles[index].title:t({home:'hero',spreadsheet:'sheet',categories:'categories',guide:'guide',faq:'faq',articles:'articles'}[page]);
 html=html.replace('<title>USFans Finds</title>','<title>'+esc(title)+' | USFans</title>').replace('content="USFans catalog and shopping guides"','content="'+esc(index>=0?pack.articles[index].intro:t('sub'))+'"');
 html=html.replace(/(<([a-z][\w-]*)\b[^>]*\bdata-t="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/gi,(_a,open,tag,key,_v,end)=>open+esc(t(key))+end);
 html=html.replace('<select id="lang"></select>','<select id="lang" aria-label="'+esc(t('language'))+'">'+Object.keys(DICT.names).map(code=>'<option value="'+esc(code)+'"'+(code===locale?' selected':'')+'>'+esc(languageText(code,locale,DICT.names)+' · '+code.toUpperCase())+'</option>').join('')+'</select>');
 html=html.replace(/(<input[^>]*data-p="([^"]+)"[^>]*>)/g,(all,_tag,key)=>all.replace(/>$/,' placeholder="'+esc(t(key))+'" aria-label="'+esc(t('search'))+'">'));
 if(!home){html=html.replace('<div id="home">','<div id="home" class="hidden">');if(index<0)html=html.replace('<div id="pagehead" class="pagehead hidden"><h1 id="pagetitle"></h1>','<div id="pagehead" class="pagehead"><h1 id="pagetitle">'+esc(title)+'</h1>');for(const [p,id] of Object.entries({categories:'catsection',spreadsheet:'prodsection',guide:'guidesection',faq:'faqsection',articles:'articlesection'}))if(p!==page||index>=0)html=html.replace('<section id="'+id+'" class="section">','<section id="'+id+'" class="section hidden">')}
 const faq=home?pack.faq.slice(0,3):page==='faq'?pack.faq.slice(0,8):[];
 html=html.replace('<div id="faqs" class="faqs"></div>','<div id="faqs" class="faqs">'+faq.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+'</div>');
 const articles=home?pack.articles.slice(0,3):page==='articles'&&index<0?pack.articles.slice(0,5):[];
 html=html.replace('<div id="articles" class="guides"></div>','<div id="articles" class="guides">'+articles.map((a,i)=>'<a class="guidecard" href="/articles/'+META[i].slug+'?lang='+locale+'"><h3>'+esc(a.title)+'</h3><p>'+esc(a.intro)+'</p><span>'+esc(t('read'))+'</span></a>').join('')+'</div>');
 if(index>=0){const a=pack.articles[index],m=META[index];html=html.replace('</head>','<meta name="keywords" content="'+esc(m.keywords)+'"></head>');let body='<a class="back" href="/articles?lang='+locale+'">'+esc(t('back'))+'</a><h1>'+esc(a.title)+'</h1><p>'+esc(a.intro)+'</p>'+a.sections.map(([h,p])=>'<h2>'+esc(h)+'</h2><p>'+esc(p)+'</p>').join('')+'<div class="sources"><h2>'+esc(t('sources'))+'</h2>'+m.sources.map((u,i)=>'<a href="'+esc(u)+'">'+esc(sourceText(u,locale,t,i))+'</a>').join('')+'</div>';
 html=html.replace('<section id="detailsection" class="section hidden">','<section id="detailsection" class="section">').replace('<div id="articleBody" class="articlebody"></div>','<div id="articleBody" class="articlebody">'+body+'</div>')}
 html=html.replace('</head>','<link rel="canonical" href="'+ORIGIN+path+'"></head>');
 return html;
}
function logo(){return new Response(Uint8Array.from(atob(LOGO),c=>c.charCodeAt(0)),{headers:{'content-type':'image/webp','cache-control':'public,max-age=86400'}})}
export default {async fetch(req,env={}){await init();let u=new URL(req.url);if(u.pathname==='/brand/logo.webp')return logo();if(u.pathname==='/brand/favicon.png'){try{const res=await fetch('https://usfans.com/favicon.png',{signal:AbortSignal.timeout(4000)});if(res.ok&&res.headers.get('content-type')?.startsWith('image/'))return new Response(res.body,{headers:{'content-type':res.headers.get('content-type'),'cache-control':'public,max-age=86400','x-brand-icon':'official'}})}catch{}let fallback=logo();let h=new Headers(fallback.headers);h.set('x-brand-icon','logo-fallback');return new Response(fallback.body,{headers:h})}
if(u.pathname==='/api/catalog'){const [home,all]=await Promise.allSettled([read('/'),read('/AllProducts/')]);const h=home.status==='fulfilled'?home.value:{products:[],categories:{}},a=all.status==='fulfilled'?all.value:{products:[],categories:{}};const data={products:a.products.length?a.products:h.products,categories:{...h.categories,...a.categories}};return Response.json(data,{headers:{'cache-control':'no-store'}})}
if(u.pathname==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+ORIGIN+'/sitemap.xml\n',{headers:{'content-type':'text/plain'}});
if(u.pathname==='/sitemap.xml'){
 const paths=['/','/spreadsheet','/categories','/guide','/faq','/articles',...META.map(a=>'/articles/'+a.slug)];
 return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+ORIGIN+path+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
}
const path=u.pathname.replace(/\/$/,'')||'/',index=META.findIndex(a=>path==='/articles/'+a.slug);
if(index<0&&!['/','/spreadsheet','/categories','/guide','/faq','/articles'].includes(path))return new Response('Not found',{status:404});
let html=initialHTML(u,path,index);
const ga=String(env.GA4_ID||'');if(/^G-[A-Z0-9]+$/.test(ga)){html=html.replace('</head>','<script async src="https://www.googletagmanager.com/gtag/js?id='+ga+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+ga+'");</script></head>')}
for(const [name,value] of [['google-site-verification',env.GSC_VERIFY],['msvalidate.01',env.BING_VERIFY]])if(value&&/^[A-Za-z0-9_-]+$/.test(value))html=html.replace('</head>','<meta name="'+name+'" content="'+esc(value)+'"></head>');
return new Response(html,{headers:{'content-type':'text/html; charset=utf-8','x-robots-tag':'index, follow'}})}};
