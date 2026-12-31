const ORIGIN='https://www.cnfanssp.com';
const headers=(type)=>({'content-type':type,'cache-control':'no-store'});
const decode=s=>s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').trim();
const absolute=(p)=>{try{let u=new URL(decode(p),ORIGIN);return /^(www\.)?cnfanssp\.com$/.test(u.hostname)&&u.protocol==='https:'?u.href:null}catch{return null}};
const CATEGORY=['/AllProducts/','/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/short-sets/','/electronics/','/other-stuff/','/jersey/'];
async function listings(cat){const res=await fetch(ORIGIN+(CATEGORY[cat]||CATEGORY[0]),{headers:{accept:'text/html','user-agent':'Mozilla/5.0 (compatible; Catalog Discovery)'}});if(!res.ok)throw Error('Upstream '+res.status);const raw=await res.text();const records=[];const seen=new Set();for(const match of raw.matchAll(/<a\b([^>]*\bhref\s*=\s*["']([^"']+)["'][^>]*)>([\s\S]*?)<\/a>/gi)){const url=absolute(match[2]);if(!url||!new URL(url).pathname.match(/\/[a-zA-Z0-9_-]+\/\d+\.html$/i)||seen.has(url))continue;const img=match[3].match(/<img\b[^>]*>/i);if(!img)continue;const attr=k=>img[0].match(new RegExp('(?:^|\\s)'+k+'\\s*=\\s*["\']([^"\']+)["\']','i'))?.[1];const image=absolute(attr('data-src')||attr('data-original')||attr('src')||'');const name=decode(attr('alt')||attr('title')||match[1].match(/title=["']([^"']+)["']/i)?.[1]||match[3].replace(/<[^>]*>/g,' ').trim());if(!image||!name)continue;seen.add(url);records.push({url,image,name});if(records.length>=12)break}return records}

const DOMAIN='https://joyagoostyle.store';
const GUIDES=['weidian-links','qc-photos','shipping-cost','order-guide','warehouse-storage','return-exchange','parcel-consolidation','tracking','jersey-sizing','fees'];
const TITLES=['JoyaGoo link converter: open a Weidian product','JoyaGoo QC photos: what to inspect before shipping','JoyaGoo shipping calculator: compare the full parcel cost','How to order on JoyaGoo from a spreadsheet','JoyaGoo warehouse storage: deadlines and extensions','JoyaGoo returns after QC: deadline, evidence and fees','JoyaGoo parcel consolidation: combine or split an order','JoyaGoo tracking: domestic order and international parcel','JoyaGoo jersey sizing: use seller measurements and QC','JoyaGoo fees: item price versus delivered cost'];
const PATHS=['/','/faq/','/guides/','/outfit/','/categories/','/latest/',...GUIDES.map(g=>'/guides/'+g+'/')];
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function html(path,env){
 let ix=GUIDES.indexOf(path.split('/')[2]);let title=path==='/outfit/'?'JoyaGoo Outfit Builder – Mix and Match':path==='/categories/'?'JoyaGoo Product Categories – Browse the Catalog':path==='/latest/'?'JoyaGoo Latest Finds – Live Catalog':ix>=0?TITLES[ix]:path==='/faq/'?'JoyaGoo Style FAQ – Ordering, QC and Shipping':path==='/guides/'?'JoyaGoo Shopping Guides – Style Studio':'JoyaGoo Style Studio – Find outfits and live product links';
 const a=JSON.parse(EN);
 const link=(title,uri)=>'<a href="'+esc(uri)+'">'+esc(title)+'</a>';
 let body='<div class="content"><h1>'+esc(title)+'</h1>';
 if(ix>=0){const k=48+ix*8;body+='<p>'+esc(a[k+1])+'</p>';for(let j=2;j<8;j+=2)body+='<h2>'+esc(a[k+j])+'</h2><p>'+esc(a[k+j+1])+'</p>';body+=link('All shopping guides','/guides/')}
 else if(path==='/faq/'){for(let j=0;j<24;j++)body+='<details><summary>'+esc(a[j*2])+'</summary><p>'+esc(a[j*2+1])+'</p></details>'}
 else if(path==='/guides/'){for(let j=0;j<10;j++)body+='<h2>'+link(a[48+j*8],'/guides/'+GUIDES[j]+'/')+'</h2><p>'+esc(a[49+j*8])+'</p>'}
 else if(path==='/outfit/'){body+='<p>Mix a top, trousers, shoes and accessories with the live CNFansSP catalogue. Select a top category and use the next item button to try alternatives.</p><p>'+link('Open source catalogue',ORIGIN+'/AllProducts/')+'</p>'}
 else if(path==='/categories/'){body+='<p>Browse the original CNFansSP categories. Every category opens its current source catalogue.</p><ul>'+CATEGORY.map((p,j)=>'<li>'+link(a[128+j],ORIGIN+p)+'</li>').join('')+'</ul>'}
 else if(path==='/latest/'){body+='<p>Explore current CNFansSP product listings and open the original product pages directly.</p><p>'+link('Browse all source listings',ORIGIN+'/AllProducts/')+'</p>'}
 else{body+='<p>Build an outfit with live listings from CNFansSP, then explore JoyaGoo shopping guides.</p><p>'+link('Browse live products',ORIGIN+'/AllProducts/')+'</p><ul>'+CATEGORY.map((p,j)=>'<li>'+link(a[128+j],ORIGIN+p)+'</li>').join('')+'</ul>'}
 body+='<p>'+link('Frequently asked questions','/faq/')+' · '+link('Shopping guides','/guides/')+' · '+link('Style studio','/')+' · '+link('Outfit builder','/outfit/')+' · '+link('Categories','/categories/')+' · '+link('Latest finds','/latest/')+'</p></div>';
 let page=PAGE.replace('<main id="main"></main>','<main id="main">'+body+'</main>').replace(/<title>.*?<\/title>/,'<title>'+esc(title)+'</title>').replace('</head>','<link rel="canonical" href="'+DOMAIN+path+'">\n</head>');
 const id=env?.GA4_MEASUREMENT_ID;if(/^G-[A-Z0-9]+$/.test(id||'')){page=page.replace('</head>','<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script></head>')};
 return page;
}
export default {async fetch(request,env){const u=new URL(request.url);const path=u.pathname;
if(path==='/listings.json'){try{return new Response(JSON.stringify(await listings(Number(u.searchParams.get('category')||0))),{headers:headers('application/json; charset=utf-8')})}catch(e){return new Response(JSON.stringify({error:'CNFansSP temporarily unavailable'}),{status:502,headers:headers('application/json')})}}
if(path==='/app.js')return new Response(CLIENT,{headers:headers('application/javascript; charset=utf-8')});
if(path==='/logo.svg')return new Response(LOGO,{headers:headers('image/svg+xml')});
if(path==='/icon.png'||path==='/favicon.ico')return new Response(Uint8Array.from(atob(ICON),c=>c.charCodeAt(0)),{headers:headers('image/png')});
if(path==='/robots.txt')return new Response('User-agent: *\nAllow: /\nDisallow: /listings.json\nSitemap: '+DOMAIN+'/sitemap.xml\n',{headers:headers('text/plain; charset=utf-8')});
if(path==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+PATHS.map(p=>'<url><loc>'+DOMAIN+p+'</loc></url>').join('')+'</urlset>',{headers:headers('application/xml; charset=utf-8')});
if(PATHS.includes(path))return new Response(html(path,env),{headers:headers('text/html; charset=utf-8')});
if(PATHS.includes(path+'/'))return Response.redirect(DOMAIN+path+'/'+u.search,301);
return new Response('Not found',{status:404})}}
