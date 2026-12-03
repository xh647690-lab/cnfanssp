import {articles, faq, references} from './editorial.js';
const site = 'https://rizzitgoqc.site';
const publicPaths = ['/', '/categories/', '/spreadsheet/', '/faq/', '/articles/', ...articles.map(article => '/articles/' + article[0] + '/')];
const sitemapPaths = [...publicPaths, ...['zh','de','es','fr'].flatMap(language => ['/', '/categories/', '/spreadsheet/'].map(path => '/' + language + path))];
const origin = 'https://www.cnfanssp.com';
const categoryNames = /^(shoes|hoodies|sweatshirts|t-shirts|jackets|pants|headwear|accessories|jersey|electronics|other stuff)/i;
async function catalog(path) {
  const response = await fetch(origin + path, {signal: AbortSignal.timeout(10000)});
  if (!response.ok) throw Error('Catalog unavailable');
  const products = new Map();
  const categories = new Map();
  const html = await response.text();
  for (const match of html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    const [, href, body] = match;
    let url;
    try { url = new URL(href, response.url || origin); } catch { continue; }
    if (url.hostname !== 'www.cnfanssp.com' && url.hostname !== 'cnfanssp.com') continue;
    const label = body.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^\/[\w-]+\/\d+\.html$/i.test(url.pathname)) {
      const item = products.get(url.pathname) || {url: url.href};
      const img = body.match(/(?:data-src|src)=["']([^"']*\/uploads\/[^"']+)["']/i)?.[1];
      if (img) item.image = new URL(img, origin).href;
      if (label && !/^(view details|check the details)$/i.test(label)) item.name = label;
      products.set(url.pathname, item);
    } else if (/^\/[\w-]+\/$/.test(url.pathname) && categoryNames.test(label)) {
      categories.set(url.pathname.toLowerCase(), {url: url.href, name: label});
    }
  }
  const items = [...products.values()].filter(item => item.name).slice(0, 12);
  await Promise.allSettled(items.filter(item => !item.image).map(async item => {
    const page = await fetch(item.url, {signal: AbortSignal.timeout(4500)});
    const detail = await page.text();
    const img = detail.match(/["']([^"']*\/uploads\/allimg\/[^"']+\.(?:jpe?g|webp|png))["']/i)?.[1];
    if (img) item.image = new URL(img, origin).href;
  }));
  return {items, categories: [...categories.values()]};
}
export default {async fetch(request, env = {}) {
  const pathname = new URL(request.url).pathname;
  if (pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n', {headers:{'Content-Type':'text/plain; charset=utf-8'}});
  if (pathname === '/sitemap.xml') {
    const urls=sitemapPaths.map(path=>'<url><loc>'+site+path+'</loc></url>').join('');
    return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls+'</urlset>', {headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=300'}});
  }
  const parts = pathname.split('/').filter(Boolean);
  const language = ['zh','de','es','fr'].includes(parts[0]) ? parts.shift() : 'en';
  const path = '/' + parts.join('/');
  if (path === '/catalog.json') {
    try { return Response.json(await catalog('/'), {headers: {'Cache-Control':'public, max-age=120'}}); }
    catch { return Response.json({error:'Catalog unavailable'}, {status:502}); }
  }
  const page = renderPage(path, language);
  if (!page) return new Response('Not found', {status:404});
  const canonicalPath = path === '/' ? '/' : path + '/';
  const canonical = site + ((path === '/' || path === '/categories' || path === '/spreadsheet') && language !== 'en' ? '/'+language : '') + canonicalPath;
  const bing = /^[A-Fa-f0-9]{16,64}$/.test(env.BING_SITE_VERIFICATION || '') ? '<meta name="msvalidate.01" content="'+env.BING_SITE_VERIFICATION+'">' : '';
  const id = env.GA4_MEASUREMENT_ID || '';
  const ga = /^[G]-[A-Z0-9]+$/.test(id) ? '<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+id+'");</script>' : '';
  return new Response(page.replace('</style>', '</style><link rel="canonical" href="'+canonical+'">'+bing+ga), {headers:{'Content-Type':'text/html; charset=utf-8'}});
}};
const HTML = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PAGE_TITLE</title><meta name="description" content="PAGE_DESCRIPTION"><link rel="icon" href="https://rizzitgo.com/favicon.png">
<style>
*{box-sizing:border-box}body{margin:0;background:#f5f6fa;color:#17172a;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}header{background:white;border-bottom:1px solid #e0e0ec}nav,main,footer{max-width:1160px;margin:auto;padding:20px 24px}nav{display:flex;align-items:center;gap:24px;flex-wrap:wrap}strong{margin-right:auto;font-size:1.2rem}select,input,button{font:inherit;border:1px solid #c8c7d9;border-radius:10px;padding:10px 14px}button,.button{border:0;background:#5936d9;color:white;border-radius:10px;padding:11px 16px;cursor:pointer;display:inline-block;font-weight:650}.hero{background:#21183e;color:white;padding:clamp(28px,6vw,74px);border-radius:24px;margin:16px 0 32px}h1{font-size:clamp(2.1rem,7vw,4.6rem);letter-spacing:-.06em;line-height:1.02;margin:0;max-width:750px}.hero p{color:#e1d9fa;margin:20px 0 24px}form{display:flex;gap:8px;max-width:610px;margin-bottom:16px}input{min-width:0;flex:1}.subtle{background:#3d305c}h2{font-size:1.55rem;margin:30px 0 12px}.categories{display:flex;gap:8px;flex-wrap:wrap}.categories a{padding:8px 14px;background:white;border:1px solid #dddcec;border-radius:100px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:white;border:1px solid #e0e0ec;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:1;object-fit:cover;background:#ecebf5}.card span{display:block;padding:12px;font-weight:650}.card:hover,.categories a:hover{border-color:#5936d9}footer{color:#565470}footer a{margin-right:18px;text-decoration:underline}@media(max-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}nav,main,footer{padding:14px}nav{gap:12px}.hero{margin-top:6px}}
nav .brand{margin-right:auto;display:flex;align-items:center;gap:8px;font-weight:700}.brand img{width:128px;height:auto;object-fit:contain;display:block}.resources,.reading{max-width:760px}.resources{margin-top:34px}.resources h2 a,.reading a{text-decoration:underline}.entry,details{display:block;padding:10px 12px;background:white;border:1px solid #dddcec;border-radius:9px;margin:5px 0}.entry small{display:block;color:#565470}.reading h1{font-size:clamp(1.9rem,5vw,3.2rem);margin:16px 0}.reading h2{margin:20px 0 6px}.reading p{margin:7px 0 16px}summary{cursor:pointer;font-weight:650}.reading details p{margin:8px 0}.reading details section{padding-top:8px}@media(max-width:700px){nav{gap:9px 16px}nav a{font-size:.92rem}nav .brand{flex-basis:65%}.entry{padding:8px 10px}.reading h2{font-size:1.2rem}}
</style>
<header><nav><a class="brand" href="LOCALE/"><img src="data:image/png;base64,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" alt="RizzitGO"></a><a href="LOCALE/categories/" data-key="categories">Categories</a><a href="LOCALE/spreadsheet/" data-key="browse">Full catalog</a><a href="LOCALE/faq/" data-key="faq">FAQ</a><a href="LOCALE/articles/" data-key="articles">Articles</a><select id="language" aria-label="Language"><option value="en">English</option><option value="zh">简体中文</option><option value="de">Deutsch</option><option value="es">Español</option><option value="fr">Français</option></select></nav></header>
<main><section class="hero"><h1>RizzitGO Spreadsheet</h1><p data-key="intro">Browse the live CNFansSP catalog and open the original product listings.</p><form id="search" action="https://www.cnfanssp.com/search.html" method="get"><input type="search" name="keywords" required autocomplete="off" aria-label="Search products" placeholder="Search by product name"><input type="hidden" name="channelid" value="2"><button data-key="search">Search</button></form><a class="button subtle" href="https://www.cnfanssp.com/AllProducts/" data-key="browse">Full catalog</a> <a class="button" href="https://rizzitgo.com/" data-key="register">RizzitGO sign up</a></section>
<section id="categories"><h2 data-key="categories">Categories</h2><div class="categories"></div></section><section id="products"><h2 data-key="latest">Latest products</h2><p id="status" role="status"></p><div class="grid"></div></section>HOME_RESOURCES</main>
<footer><a href="https://www.cnfanssp.com/AllProducts/6667.html">Jersey-60 · ID7632511460</a><a href="https://rizzitgo.com/detail-page/?goodsId=7632511460&amp;source=3" data-key="buy">Open on RizzitGO</a></footer>
<script>
const keys=['categories','latest','intro','search','browse','register','buy','placeholder','loading','error','empty'];
const translations={
en:['Categories','Latest products','Browse the live CNFansSP catalog and open the original product listings.','Search','Full catalog','RizzitGO sign up','Open on RizzitGO','Search by product name','Loading CNFansSP catalog…','The catalog is temporarily unavailable.','No matching products in this preview.'],
zh:['商品分类','最新商品','浏览 CNFansSP 实时商品目录，打开主站商品详情。','搜索','全部商品','注册 RizzitGO','在 RizzitGO 打开','输入商品名','正在读取 CNFansSP 目录…','主站目录暂时无法读取。','预览目录里没有匹配的商品。'],
de:['Kategorien','Neueste Produkte','Entdecke den aktuellen CNFansSP-Katalog und öffne die Originalangebote.','Suchen','Gesamter Katalog','Bei RizzitGO registrieren','Auf RizzitGO öffnen','Produktname','CNFansSP-Katalog wird geladen…','Der Katalog ist vorübergehend nicht verfügbar.','Keine passenden Produkte in der Vorschau.'],
es:['Categorías','Últimos productos','Explora el catálogo actualizado de CNFansSP y abre las fichas originales.','Buscar','Catálogo completo','Registrarse en RizzitGO','Abrir en RizzitGO','Nombre del producto','Cargando el catálogo de CNFansSP…','El catálogo no está disponible temporalmente.','No hay coincidencias en esta vista previa.'],
fr:['Catégories','Derniers produits','Consultez le catalogue CNFansSP et ouvrez les fiches originales.','Rechercher','Catalogue complet','Inscription RizzitGO','Ouvrir sur RizzitGO','Nom du produit','Chargement du catalogue CNFansSP…','Le catalogue est temporairement indisponible.','Aucun produit correspondant dans cet aperçu.']
};
const select=document.querySelector('select');
const input=document.querySelector('input');
const status=document.querySelector('#status');
const grid=document.querySelector('.grid');
let items=[], state='loading';
function render(){
 const language=select.value;
 document.documentElement.lang=language;
 const labels=Object.fromEntries(keys.map((key,i)=>[key,translations[language][i]]));
 document.querySelectorAll('[data-key]').forEach(node=>node.textContent=labels[node.dataset.key]);
 if(input) input.placeholder=labels.placeholder;
 const filtered=items;
 if(!status || !grid) return;
 status.textContent=labels[state] || (filtered.length?'':labels.empty);
 grid.replaceChildren(...filtered.map(item=>{
  const link=document.createElement('a');link.className='card';link.href=item.url;
  if(item.image){const img=document.createElement('img');img.src=item.image;img.alt='';img.loading='lazy';link.append(img);}
  const name=document.createElement('span');name.textContent=item.name;link.append(name);return link;
 }));
}
const route=location.pathname.replace(/^[/](zh|de|es|fr)(?=[/]|$)/,'') || '/';
select.value=document.documentElement.lang;
select.onchange=()=>{ location.href=(select.value==='en'?'':'/'+select.value)+route; };
const navigation={en:['FAQ','Articles'],zh:['常见问题','选购指南'],de:['FAQ','Ratgeber'],es:['Preguntas frecuentes','Guías'],fr:['FAQ','Guides']};
keys.push('faq','articles');
Object.entries(translations).forEach(([code, labels])=>labels.push(...navigation[code]));
const question = location.hash.startsWith('#faq-') && document.getElementById(location.hash.slice(1));
if(question){question.closest('section')?.closest('details')?.setAttribute('open','');question.open=true;question.scrollIntoView();}
render();
if(grid || document.querySelector('.categories')) fetch('/catalog.json').then(response=>{if(!response.ok)throw Error();return response.json();}).then(data=>{
 items=data.items;state='';
 document.querySelector('.categories')?.replaceChildren(...data.categories.map(item=>{
 const link=document.createElement('a');link.href=item.url;link.textContent=item.name;return link;
 }));
}).catch(()=>state='error').finally(render);
</script></html>`;

const escape = value => String(value).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const articleLink = (article, prefix) => '<a class="entry" href="'+prefix+'/articles/'+article[0]+'/">'+escape(article[1])+'<small>'+escape(article[2])+'</small></a>';
function renderPage(path, language) {
  const prefix = language === 'en' ? '' : '/'+language;
  const accordion = ([group,q,a], i) => '<details id="faq-'+i+'"><summary>'+escape(q)+'</summary><p>'+escape(a)+'</p></details>';
  const source = (url, text) => '<a href="'+escape(url)+'">'+escape(text)+'</a>';
  let title='RizzitGO Spreadsheet', description='Browse the live CNFansSP catalog and RizzitGO buying guides.', body='';
  if(path==='/faq'){
    title='RizzitGO FAQ';
    body=['Catalog','Ordering','Shipping'].map(group=>'<details><summary>'+group+'</summary><section>'+faq.map((row,i)=>row[0]===group?accordion(row,i):'').join('')+'</section></details>').join('')+'<p>'+source(references.example,'CNFansSP Jersey-60')+' · '+source(references.guide,'Ordering guide')+' · '+source(references.catalogGuide,'Shipping and support reference')+'</p>';
  } else if (path==='/articles') {
    title='RizzitGO Buying Guides';
    body=articles.map(article=>articleLink(article,prefix)).join('');
  } else if (path.startsWith('/articles/')) {
    const article=articles.find(item=>path==='/articles/'+item[0]);
    if(!article) return;
    title=article[1]; description=article[2];
    body='<p>'+escape(description)+'</p>'+article[4].map(([heading,copy])=>'<h2>'+escape(heading)+'</h2><p>'+escape(copy)+'</p>').join('')+'<p>'+source(article[3],'Reference')+' · '+source(references.official,'Official RizzitGO')+(article[0]==='weidian-links'?' · '+source(references.example,'CNFansSP Jersey-60'):'')+'</p><a href="'+prefix+'/articles/">All guides</a>';
  } else if (path==='/categories' || path==='/spreadsheet'){
    const categories=path==='/categories';
    title=categories?'Product Categories':'RizzitGO Spreadsheet';
    body=categories?'<div class="categories"></div>':'<form action="https://www.cnfanssp.com/search.html"><input type="search" name="keywords" required aria-label="Search products"><input type="hidden" name="channelid" value="2"><button data-key="search">Search</button></form><p id="status" role="status"></p><div class="grid"></div>';
    body+='<p>'+source(origin+'/AllProducts/','Browse all products on CNFansSP')+'</p>';
  } else if (path!=='/') return;
  const home='<section class="resources"><h2><a data-key="faq" href="'+prefix+'/faq/">FAQ</a></h2>'+faq.slice(0,3).map((row,i)=>'<a class="entry" lang="en" href="'+prefix+'/faq/#faq-'+i+'">'+escape(row[1])+'</a>').join('')+'<h2><a data-key="articles" href="'+prefix+'/articles/">Articles</a></h2>'+articles.slice(0,3).map(article=>articleLink(article,prefix)).join('')+'</section>';
  let page=HTML.replace('lang="en"','lang="'+language+'"').replaceAll('LOCALE',prefix).replace('PAGE_TITLE',escape(title)).replace('PAGE_DESCRIPTION',escape(description));
  if(path==='/') return page.replace('HOME_RESOURCES',home);
  const localizedHeading=path==='/categories'?' data-key="categories"':'';
  return page.replace(/<main>[\s\S]*?<\/main>/,()=>'<main><div '+(path==='/faq'||path.startsWith('/articles')?'lang="en" ':'')+'class="'+(path==='/spreadsheet'?'':'reading')+'"><h1'+localizedHeading+'>'+escape(title)+'</h1>'+body+'</div></main>');
}
