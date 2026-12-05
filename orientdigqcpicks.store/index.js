import messages from './messages.js';
import {faqs,guides,sources} from './editorial.js';
import {extra,localizedCategories} from './languages.js';
import logo from './logo.js';
const site='https://orientdigqcpicks.store';
const upstream = 'https://cnfanssp.com';
const copy = {
 en:['Catalog','Categories','Sign up','Shopping catalog','Find your next pick','Search the CNFansSP catalog, then open supported items in OrientDig.','Search products or item IDs','Search','Browse categories','Recently added','View full catalog','Details','Buy on OrientDig','Catalog temporarily unavailable','Try again'],
 'zh-CN':['商品目录','分类','注册','商品目录','发现你想找的商品','通过 CNFansSP 查找商品，再前往 OrientDig 购买支持的商品。','搜索商品或商品编号','搜索','按分类浏览','最新上架','查看完整目录','商品详情','前往 OrientDig 购买','暂时无法加载主站目录','重试'],
 es:['Catálogo','Categorías','Registro','Catálogo de compras','Encuentra tu próxima compra','Busca en CNFansSP y abre los artículos compatibles en OrientDig.','Busca productos o ID','Buscar','Explorar categorías','Novedades','Ver todo el catálogo','Detalles','Comprar en OrientDig','Catálogo temporalmente no disponible','Reintentar'],
 fr:['Catalogue','Catégories','Inscription','Catalogue d’achat','Trouvez votre prochain article','Explorez CNFansSP et ouvrez les articles compatibles dans OrientDig.','Rechercher un article ou son ID','Rechercher','Parcourir les catégories','Derniers ajouts','Voir tout le catalogue','Détails','Acheter sur OrientDig','Catalogue temporairement indisponible','Réessayer'],
 de:['Katalog','Kategorien','Registrieren','Einkaufskatalog','Finde deinen nächsten Artikel','Durchsuche CNFansSP und öffne unterstützte Artikel in OrientDig.','Artikel oder Artikel-ID suchen','Suchen','Kategorien durchsuchen','Neu hinzugefügt','Gesamten Katalog ansehen','Details','Bei OrientDig kaufen','Katalog vorübergehend nicht verfügbar','Erneut versuchen']
};
const names = {en:'English','zh-CN':'简体中文',es:'Español',fr:'Français',de:'Deutsch'};
const guideLabels = {en:'Guides','zh-CN':'购物指南',es:'Guías',fr:'Guides',de:'Ratgeber'};
for (const [code,row] of Object.entries(extra)) {
 const [name,catalog,categories,signup,search,recent,details,buy,retry,guidesLabel]=row.split('|');
 names[code]=name;
 guideLabels[code]=guidesLabel;
 copy[code]=[catalog,categories,signup,catalog,catalog,'',search,search,categories,recent,catalog,details,buy,retry,retry];
}
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function sourceURL(path, product = false) {
 if (!path) return '';
 const url = new URL(path, upstream);
 return ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) && url.protocol === 'https:' && (!product || /^\/AllProducts\/\d+\.html$/.test(url.pathname)) ? url.href : '';
}
async function catalog() {
 const response = await fetch(upstream + '/', {signal:AbortSignal.timeout(8500)});
 if (!response.ok) throw new Error('Upstream unavailable');
 const products = [], categories = [];
 let product, category;
 await new HTMLRewriter()
 .on('.product-card', {element(){ product = {}; products.push(product); }})
 .on('.product-card .product-image', {element(e){ product.url = sourceURL(e.getAttribute('href'),true); }})
 .on('.product-card .product-image img', {element(e){ product.image = sourceURL(e.getAttribute('data-src')); product.name = e.getAttribute('alt'); }})
 .on('.product-card .product-price', {text(t){ product.price = (product.price || '') + t.text; }})
 .on('.category-grid a.category-item', {element(e){ category = {url:sourceURL(e.getAttribute('href')),name:''}; categories.push(category); },text(t){category.name += t.text;}})
 .transform(response).text();
 return {products:products.filter(p=>p.url&&p.name).slice(0,12),categories:categories.filter(c=>c.url&&c.name.trim())};
}
const translatedCategories={
 ...localizedCategories,
 'zh-CN':['鞋履','连帽衫与毛衣','T 恤','夹克','裤装','帽饰','配饰','球衣','电子产品','其他'],
 es:['Calzado','Sudaderas y jerséis','Camisetas','Chaquetas','Pantalones','Sombreros','Accesorios','Camisetas deportivas','Electrónica','Otros'],
 fr:['Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons','Chapeaux','Accessoires','Maillots','Électronique','Autres'],
 de:['Schuhe','Hoodies und Pullover','T-Shirts','Jacken','Hosen','Kopfbedeckung','Accessoires','Trikots','Elektronik','Sonstiges']
};
const slugs=['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','Jersey','electronics','other-stuff'];
export default {async fetch(request, env={}) {
 const url=new URL(request.url);
 const route=url.pathname.replace(/\/$/,'')||'/';
 if(route==='/logo.svg')return new Response(logo,{headers:{'content-type':'image/svg+xml'}});
 if(route==='/robots.txt')return new Response('User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n',{headers:{'content-type':'text/plain; charset=utf-8'}});
 if(route==='/sitemap.xml'){
   const paths=['/','/catalog','/categories','/faq','/guides',...guides.map(g=>'/guides/'+g[0])];
   return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+site+path+'</loc></url>').join('')+'</urlset>',{headers:{'content-type':'application/xml; charset=utf-8'}});
 }
 const requested=url.searchParams.get('lang');
 const lang=Object.hasOwn(copy,requested)?requested:'en';
 const t=[...copy[lang]], guideLabel=guideLabels[lang];
 const tr=text=>messages[lang]?.[text] ?? text;
 const faqLabel=tr('Frequently asked questions');
 const localizedFaqs=faqs.map(pair=>pair.map(tr));
 const localizedGuides=guides.map(([slug,title,,references,sections])=>[slug,tr(title),references,sections.map(pair=>pair.map(tr))]);
 if(Object.hasOwn(extra,lang)) {
   const supplemental={4:'Find your next pick',5:'Search the CNFansSP catalog, then open supported items in OrientDig.',6:'Search products or item IDs',8:'Browse categories',10:'View full catalog',13:'Catalog temporarily unavailable'};
   for (const [key,label] of Object.entries(supplemental)) t[key]=tr(label);
 }
 const localeURL=new URLSearchParams();
 if(url.searchParams.has('page')) localeURL.set('page',url.searchParams.get('page'));
 const retainQuery=[...localeURL].map(([key,value])=>'<input type="hidden" name="'+esc(key)+'" value="'+esc(value)+'">').join('');

 const local=(path,params={})=>path+'?'+new URLSearchParams({lang,...params});
 const nav=(path,label)=>'<a class="nav" href="'+esc(local(path))+'">'+esc(label)+'</a>';
 const guide=localizedGuides.find(g=>route==='/guides/'+g[0]);
 if(!['/','/catalog','/categories','/faq','/guides'].includes(route)&&!guide)return new Response(null,{status:404});
 let data={products:[],categories:[]};
 if(['/','/catalog','/categories'].includes(route))try { data=await catalog(); } catch {}
 const options=Object.keys(copy).map(code=>'<option value="'+code+'"'+(lang===code?' selected':'')+'>'+names[code]+'</option>').join('');
 const categories=data.categories.map(c=>'<a href="'+esc(c.url)+'">'+esc(translatedCategories[lang]?.[slugs.indexOf(new URL(c.url).pathname.split('/')[1])]||c.name.trim())+'</a>').join('');
 const products=data.products.map((p,i)=>'<article><a href="'+esc(p.url)+'">'+(p.image?'<img '+(i>3?'loading="lazy" ':'')+'src="'+esc(p.image)+'" alt="'+esc(p.name)+'">':'')+'</a><div class="card"><h3><a href="'+esc(p.url)+'">'+esc(p.name)+'</a></h3>'+(p.price?.trim()?'<b>¥'+esc(p.price.trim())+'</b>':'')+'<div class="actions"><a href="'+esc(p.url)+'">'+t[11]+'</a>'+(new URL(p.url).pathname==='/AllProducts/6667.html'?'<a href="https://orientdig.com/product/?shop_type=weidian&amp;id=7632511460">'+t[12]+'</a>':'')+'</div></div></article>').join('');
 const pageNav=(path,current,total)=>'<nav class="pages" aria-label="'+esc(tr('Page navigation'))+'">'+Array.from({length:total},(_,index)=>index+1===current?'<b aria-current="page">'+current+'</b>':'<a href="'+esc(local(path,{page:index+1}))+'">'+(index+1)+'</a>').join('')+'</nav>';
 const list=(items,path)=>items.map(item=>'<a class="entry" href="'+esc(local(path+item[0]))+'">'+esc(item[1])+'</a>').join('');
 const guideCards=list(localizedGuides.slice(0,3),'/guides/');
 const pagination=(count,size)=>Math.min(Math.ceil(count/size),Math.max(1,Number.parseInt(url.searchParams.get('page'),10)||1));
 const faqPage=pagination(faqs.length,8);
 const catalogPage=pagination(data.products.length||1,6);
 const cards=route==='/catalog'?products.split(/(?=<article>)/).filter(Boolean).slice((catalogPage-1)*6,catalogPage*6).join(''):products;
 const productSection='<section><div class="section-title"><h2>'+t[9]+'</h2><a href="https://cnfanssp.com/AllProducts/">'+esc(t[10])+'</a></div>'+(cards?'<div class="grid">'+cards+'</div>':'<p>'+esc(t[13])+' · <a href="'+esc(local(route))+'">'+esc(t[14])+'</a></p>')+(route==='/catalog'?pageNav('/catalog',catalogPage,Math.ceil(data.products.length/6)):'')+'</section>';
 const categorySection='<section><h2>'+esc(t[8])+'</h2><div class="chips">'+categories+'</div></section>';
 const search='<form class="search" action="https://cnfanssp.com/index.php"><input type="hidden" name="m" value="home"><input type="hidden" name="c" value="Search"><input type="hidden" name="a" value="lists"><input type="search" name="keywords" aria-label="'+esc(t[6])+'" placeholder="'+esc(t[6])+'" required><button>'+t[7]+'</button></form>';
 const sourceList=keys=>'<ul>'+keys.map(key=>'<li><a href="'+sources[key][1]+'">'+esc(tr(sources[key][0]))+'</a></li>').join('')+'</ul>';
 const titles={'/catalog':t[0],'/categories':t[1],'/faq':faqLabel,'/guides':guideLabel};
 let content;
 if(route==='/') {
   const previews=(heading,entries)=>'<section><h2>'+heading+'</h2><div class="previews">'+entries+'</div></section>';
   const firstFaqs=localizedFaqs.slice(0,3).map(([q],i)=>'<a class="entry" href="'+esc(local('/faq'))+'#faq-'+(i+1)+'">'+esc(q)+'</a>').join('');
   content='<section class="hero"><h1>'+esc(t[4])+'</h1>'+(t[5]?'<p>'+esc(t[5])+'</p>':'')+search+'</section>'+categorySection+productSection+previews(esc(faqLabel),firstFaqs)+previews(guideLabel,guideCards);
 } else if(route==='/catalog') content='<section class="hero small"><h1>'+t[0]+'</h1>'+search+'</section>'+productSection;
 else if(route==='/categories') content='<section class="hero small"><h1>'+t[1]+'</h1>'+search+'</section>'+categorySection;
 else if(route==='/faq') content='<section class="reading"><h1>'+esc(faqLabel)+'</h1>'+localizedFaqs.slice((faqPage-1)*8,faqPage*8).map(([q,a],i)=>'<details id="faq-'+((faqPage-1)*8+i+1)+'"><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+pageNav('/faq',faqPage,3)+sourceList(['platform','workflow','catalog'])+'</section>';
 else if(guide) content='<section class="reading"><a href="'+esc(local('/guides'))+'">'+esc(guideLabel)+'</a><h1>'+esc(guide[1])+'</h1>'+guide[3].map(([heading,paragraph])=>'<h2>'+esc(heading)+'</h2><p>'+esc(paragraph)+'</p>').join('')+'<h2>'+esc(tr('Sources'))+'</h2>'+sourceList(guide[2])+'</section>';
 else content='<section class="reading"><h1>'+guideLabel+'</h1><div>'+list(localizedGuides,'/guides/')+'</div></section>';
 const canonical=new URL(route,site);
 if(lang!=='en') canonical.searchParams.set('lang',lang);
 if(localeURL.has('page') && Number(localeURL.get('page'))>1 && ['/catalog','/faq'].includes(route))canonical.searchParams.set('page',String(route==='/faq'?faqPage:catalogPage));
 const measurementId=/^G-[A-Z0-9]+$/.test(env.GA_MEASUREMENT_ID||'')?env.GA_MEASUREMENT_ID:'';
 const analytics=measurementId?'<script async src="https://www.googletagmanager.com/gtag/js?id='+measurementId+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+measurementId+'");</script>':'';
 const verifications=[['google-site-verification',env.GSC_VERIFICATION],['msvalidate.01',env.BING_VERIFICATION]].filter(([,value])=>value).map(([name,value])=>'<meta name="'+name+'" content="'+esc(value)+'">').join('');
 return new Response(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${esc(canonical.href)}">${verifications}${analytics}<link rel="icon" href="https://orientdig.com/site.ico"><title>OrientDig · ${esc(guide?.[1]||titles[route]||t[0])}</title><style>
 *{box-sizing:border-box}body{margin:0;background:#f6f7f2;color:#192622;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}header{background:#fff;border-bottom:1px solid #dce2d9}.bar,main,footer{max-width:1200px;margin:auto;padding:0 24px}.bar{min-height:74px;display:flex;align-items:center;gap:24px}.brand{font-weight:850;font-size:24px;letter-spacing:-1px;margin-right:auto}.brand span{color:#168463}.bar a:not(.brand){font-size:14px;font-weight:650}select,button,input{font:inherit}select{border:1px solid #cad6cd;border-radius:8px;padding:7px;background:white;color:#192622;max-width:120px}.signup{background:#14634f;color:white;padding:10px 14px;border-radius:8px}.hero{margin:26px 0 30px;border-radius:22px;background:#112e29;color:#fff;padding:clamp(25px,6vw,72px);min-height:335px;background-image:radial-gradient(ellipse at 93% 8%,#2d654b,transparent 60%)}.kicker{color:#bef691;font-weight:700}h1{font-size:clamp(38px,6vw,76px);line-height:1.02;letter-spacing:-.055em;margin:13px 0}p{line-height:1.55}.hero p{color:#e0ece4}.search{display:flex;max-width:650px;gap:8px;margin-top:25px}.search input{width:100%;min-width:0;padding:12px;border:0;border-radius:8px}.search button{border:0;border-radius:8px;background:#c8f79d;color:#102b23;font-weight:750;padding:12px 20px;cursor:pointer}.chips,.actions{display:flex;flex-wrap:wrap;gap:10px}.chips a{background:#fff;border:1px solid #dce2d9;padding:9px 14px;border-radius:20px}.section-title{display:flex;gap:12px;align-items:center;justify-content:space-between;margin-top:26px}.section-title>a,.actions a{color:#145b48;font-weight:650;font-size:14px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}article{background:white;border:1px solid #dce2d9;border-radius:14px;overflow:hidden}article img{width:100%;aspect-ratio:1.18;object-fit:contain;background:#e9ede7;display:block}.card{padding:14px}h3{margin:0 0 8px;font-size:17px}.actions{padding-top:10px}footer{padding-top:35px;padding-bottom:30px;color:#516159}@media(max-width:720px){.bar{gap:10px;flex-wrap:wrap;padding-block:12px}.bar>a.nav{display:none}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{margin-top:14px}.bar,main,footer{padding-inline:14px}}
 .brand img{display:block;width:150px;height:auto}.previews{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.entry,details{display:block;background:white;border:1px solid #dce2d9;border-radius:10px;padding:12px;margin-bottom:8px}.entry{font-weight:650}.reading{max-width:730px;margin:28px auto}.reading h1{font-size:clamp(32px,5vw,52px);margin:18px 0 20px}.reading h2{font-size:21px;margin:20px 0 8px}.reading p{margin:8px 0 13px}.reading summary{cursor:pointer;font-weight:650}.reading ul{padding-left:22px}.reading li{margin:7px 0}.pages{display:flex;gap:10px;margin:15px 0}.pages>*{padding:7px 11px;border:1px solid #cad6cd;border-radius:8px}.hero.small{min-height:initial;padding-block:30px}.bar{min-height:74px}.navs{display:flex;gap:16px;flex-wrap:wrap}.navs .nav{font-weight:650;font-size:14px}
 @media(max-width:720px){.navs{order:3;width:100%;gap:14px}.bar .navs>a.nav{display:inline}.brand img{width:118px}.signup{padding:8px 10px}.previews{grid-template-columns:1fr;gap:2px}.reading{margin-top:20px}.reading h2{font-size:19px}}
 </style><header><div class="bar"><a class="brand" href="${esc(local('/'))}"><img src="/logo.svg" alt="OrientDig"></a><nav class="navs">${nav('/catalog',t[0])}${nav('/categories',t[1])}${nav('/faq',faqLabel)}${nav('/guides',guideLabel)}</nav><form>${retainQuery}<select name="lang" aria-label="${esc(tr('Language'))}" onchange="this.form.action=location.pathname+location.hash;this.form.submit()">${options}</select><noscript><button>${esc(tr('Apply'))}</button></noscript></form><a class="signup" href="https://orientdig.com/register/">${t[2]}</a></div></header><main>${content}</main><footer>OrientDig · <a href="https://cnfanssp.com/">CNFansSP</a></footer><script>if(/^#faq-[0-9]+$/.test(location.hash)){const item=document.getElementById(location.hash.slice(1));if(item)item.open=true;}</script></html>`,{headers:{'content-type':'text/html; charset=utf-8'}});
}};
