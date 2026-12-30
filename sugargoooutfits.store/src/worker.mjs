import {locales} from './base-ui.mjs';
import {extra} from './extra.mjs';
import {editorial,guides,refs} from './editorial.mjs';
import {parseCatalog} from './catalog.mjs';
const categories=['/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/short-sets/','/electronics/','/other-stuff/','/jersey/'];
const base='https://www.cnfanssp.com';
async function get(path){const r=await fetch(base+path,{headers:{accept:'text/html','user-agent':'Mozilla/5.0'},signal:AbortSignal.timeout(9000)});if(!r.ok)throw new Error('upstream');return parseCatalog(await r.text())}
async function catalog(){
 const [all,...groups]=await Promise.allSettled([get('/AllProducts/'),...categories.map(get)]);
 if(all.status!=='fulfilled')throw Error('upstream');
 const out=all.value;const byPath={};for(let i=0;i<categories.length;i++)byPath[categories[i]]=groups[i].status==='fulfilled'?groups[i].value.products:[];
 const top=[...byPath['/t-shirts/'],...byPath['/hoodies-sweaters/'],...byPath['/jackets/']];
 const bottom=byPath['/pants-shorts/'];const shoes=byPath['/shoes/'];
 const featured=[];const seen=new Set();
 const add=p=>{if(p&&!seen.has(p.url)){seen.add(p.url);featured.push(p)}};
 const clothing=categories.filter(p=>!['/electronics/','/other-stuff/'].includes(p));
 for(let i=0;i<4;i++)clothing.forEach(c=>add(byPath[c][i]));
 out.products.forEach(add);
 const categoryImages={};categories.forEach(c=>{const p=byPath[c].find(x=>x.image);if(p)categoryImages[c]=p.image});
 return {categories:out.categories,featured:featured.slice(0,36),groups:{top,bottom,shoes},categoryImages};
}

const domain='https://sugargoooutfits.store';
const pages={'/':'Sugargoo Outfits – outfit ideas and finds','/spreadsheet/':'Sugargoo Outfit Spreadsheet','/categories/':'Sugargoo Outfit Categories','/faq/':'Sugargoo Outfits FAQ','/guides/':'Sugargoo Outfit Guides','/about/':'About Sugargoo Outfits'};
const labels={'outfit-ideas':'Outfit Ideas','spreadsheet':'Spreadsheet Guide','streetwear':'Streetwear Outfits','summer-outfits':'Summer Outfits','winter-outfits':'Winter Outfits','matching-sets':'Matching Sets','sneakers':'Sneaker Guide','qc-photos':'QC Photo Guide','haul-shipping':'Haul and Shipping Guide','sizing-guide':'Sizing Guide'};
for(const [slug] of SEO_GUIDES)pages['/guides/'+slug+'/']='Sugargoo '+labels[slug];
const escape=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function textPage(path){
 const guide=SEO_GUIDES.find(([slug])=>path==='/guides/'+slug+'/');
 const indexes=guide?guide[1]:path==='/faq/'?SEO_EDITORIAL.map((_,i)=>i):path==='/about/'?[0,23]:[2,0];
 const desc=guide?SEO_EDITORIAL[indexes[0]][1]:path==='/'?'Discover outfit ideas, browse live CNFansSP finds, and plan your own combination. Independent catalog.':pages[path]+'. Explore live CNFansSP listings and practical outfit guidance.';
 const content='<section class="wide subhead"><h1>'+escape(pages[path])+'</h1><p>'+escape(desc)+'</p></section><section class="reading">'+indexes.map(i=>'<h2>'+escape(SEO_EDITORIAL[i][0])+'</h2><p>'+escape(SEO_EDITORIAL[i][1])+'</p>').join('')+'<nav>'+Object.entries(pages).map(([href,title])=>'<p><a href="'+href+'">'+escape(title)+'</a></p>').join('')+'</nav></section>';
 return HTML.replace('__SEO_TITLE__',()=>escape(pages[path])).replace('__SEO_DESCRIPTION__',()=>escape(desc)).replace('__CANONICAL__',()=>domain+path).replace('__SEO_CONTENT__',()=>content);
}
export default {async fetch(request,env){
 const url=new URL(request.url),p=url.pathname;
 if(p==='/sitemap.xml')return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).map(path=>'<url><loc>'+domain+path+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
 if(p==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+domain+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
 if(p==='/api/catalog'){try{return Response.json(await catalog(),{headers:{'cache-control':'no-store'}})}catch{return Response.json({error:'CNFansSP unavailable'},{status:503})}}
 if(p==='/brand/logo.png')return new Response(Uint8Array.from(atob(LOGO),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png','cache-control':'public,max-age=86400'}});
 if(p==='/favicon.ico')return new Response(Uint8Array.from(atob(ICON),c=>c.charCodeAt(0)),{headers:{'content-type':'image/png'}});
 if(!pages[p]&&pages[p+'/'])return Response.redirect(domain+p+'/'+url.search,301);
 if(!pages[p])return new Response('Not found',{status:404});
 let body=textPage(p);
 const id=env?.GA4_MEASUREMENT_ID;
 if(/^G-[A-Z0-9]+$/.test(id||'')&&url.hostname==='sugargoooutfits.store')body=body.replace('</head>','<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script></head>');
 return new Response(body,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
