import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {languages,dictionary} from './i18n.js';
const copy=JSON.parse(await readFile('editorial.json','utf8'));
const en=JSON.parse(await readFile('locales/en.json','utf8'));
const template=await readFile('index.html','utf8');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const text=(s,tag='span')=>'<'+tag+' data-text="'+en.indexOf(s)+'">'+esc(s)+'</'+tag+'>';
const search='<form class="searchform" action="https://www.cnfanssp.com/search.html" method="get"><input name="keywords" type="search" required data-placeholder="search" placeholder="Search products"><button data-k="search">Search</button></form>';
const heading=(k,title,href,label)=>'<div class="section-head"><h2 data-k="'+k+'">'+title+'</h2>'+(href?'<a href="'+href+'" data-k="'+label+'"></a>':'')+'</div>';
const cats='<section id="categories">'+heading('categories','Categories','/categories/','allCats')+'<div class="category-grid" id="category-grid"></div></section>';
const products='<section id="products">'+heading('latest','Latest products','https://www.cnfanssp.com/AllProducts/','allProducts')+'<div class="products" id="product-grid"></div><p id="status" data-k="loading">Loading products…</p></section>';
const faqs=(rows)=>'<div class="faq-grid">'+rows.map(([q,a])=>'<details id="q-'+(copy.faq.findIndex(f=>f[0]===q)+1)+'"><summary>'+text(q)+'</summary>'+text(a,'p')+'</details>').join('')+'</div>';
const cards=(rows)=>'<div class="guide-grid">'+rows.map(a=>'<a class="guide-card" href="/guides/'+a.slug+'/">'+text(a.title,'h3')+text(a.description,'p')+'<span class="guide-action">'+text(copy.labels[1])+'</span></a>').join('')+'</div>';
const pageNav=(path,n,max)=>'<div class="pagination">'+(n>1?'<a href="'+path+'?page='+(n-1)+'" data-k="previous">Previous</a>':'')+Array.from({length:max},(_,i)=>'<a href="'+path+'?page='+(i+1)+'" '+(i+1===n?'class="active" aria-current="page"':'')+'>'+(i+1)+'</a>').join('')+(n<max?'<a href="'+path+'?page='+(n+1)+'" data-k="next">Next</a>':'')+'</div>';
const hero='<section id="hero" class="hero"><div class="hero-copy"><h1>CSSBuy <span data-k="catalog">Spreadsheet</span></h1><p class="intro" data-k="intro">Browse listings from CNFansSP and open your finds in CSSBuy.</p>'+search+'<div class="hero-links"><a class="button light" data-k="browse" href="/catalog/">Browse spreadsheet</a><a class="secondary" data-k="buy" href="https://www.cssbuy.com/shop/goodsDetail?type=micro&amp;id=7632511460" target="_blank" rel="noopener">Buy on CSSBuy</a></div></div><a class="hero-visual" id="feature" href="https://www.cnfanssp.com/AllProducts/6667.html"></a></section>';
const compactSearch='<div class="compact-search">'+search+'</div>';
const routes={};
function page(path,kind,title,desc,content){routes[path]=template.replace('{{TITLE}}',esc(title)).replace('{{DESC}}',esc(desc)).replace('{{DESC_INDEX}}',String(en.indexOf(desc))).replace('{{PAGE}}',kind).replace('{{CONTENT}}',content)}
page('/','home','CSSBuy Spreadsheet & Product Catalog','Browse CNFansSP product links, category listings and CSSBuy shopping guides.',hero+cats+products+'<section>'+heading('latestFAQ','Latest FAQ','/faq/','faq')+faqs(copy.faq.slice(-3).reverse())+'</section><section>'+heading('latestGuides','Latest guides','/guides/','guides')+cards(copy.articles.slice(-3).reverse())+'</section>');
page('/catalog/','catalog','CSSBuy Spreadsheet | CSSBuy Catalog','Browse live product listings from CNFansSP.',compactSearch+products);
page('/categories/','categories','Product Categories | CSSBuy Catalog','Explore CNFansSP categories and open marketplace product details.',compactSearch+cats+products);
for(let n=1;n<=4;n++){const path='/faq/'+(n===1?'':'?page='+n);page(path,'faq','CSSBuy FAQ — Page '+n,'Frequently asked questions about the catalog, CSSBuy ordering, QC and shipping.','<section class="reading"><h1 data-k="faq">FAQ</h1>'+faqs(copy.faq.slice((n-1)*6,n*6))+pageNav('/faq/',n,4)+'</section>')}
for(let n=1;n<=2;n++){page('/guides/'+(n===1?'':'?page='+n),'guides','CSSBuy Shopping Guides — Page '+n,'CSSBuy buyer guides covering shopping, shipping, QC and marketplaces.','<section class="reading"><h1 data-k="guides">Guides</h1>'+cards([...copy.articles].reverse().slice((n-1)*5,n*5))+pageNav('/guides/',n,2)+'</section>')}
for(const a of copy.articles){let body='<article class="article"><a class="back" href="/guides/" data-k="guides">Guides</a>'+text(a.title,'h1')+text(a.intro,'p')+a.sections.map(([h,p])=>text(h,'h2')+text(p,'p')).join('')+'<aside><h3 data-k="references">Sources</h3><ul>'+a.sources.map(s=>'<li><a href="'+esc(s)+'" target="_blank" rel="noopener">'+esc(new URL(s).hostname)+'</a></li>').join('')+'</ul>'+text(copy.labels[3],'small')+'</aside></article>';page('/guides/'+a.slug+'/','article',a.title+' | CSSBuy Catalog',a.description,body)}
const files={'/style.css':'style.css','/app.js':'app.js','/i18n.js':'i18n.js','/localization.js':'localization.js'};
const assets={};for(const [p,f] of Object.entries(files))assets[p]=await readFile(f,'utf8');
const editorial={};for(const file of await readdir('locales')) if(file.endsWith('.json')){const raw=await readFile('locales/'+file,'utf8');assets['/locales/'+file]=raw;editorial[file.slice(0,-5)]=JSON.parse(raw)}
for(const [code] of languages){if(!editorial[code]||editorial[code].length!==en.length||editorial[code].some(t=>typeof t!=='string'||!t.trim()))throw Error('Incomplete translation: '+code)}
assets['/locales.js']='export const editorial='+JSON.stringify(editorial)+';';
const worker=await readFile('worker.js','utf8');
await mkdir('dist/server',{recursive:true});await writeFile('dist/server/index.js','const assets='+JSON.stringify(assets)+';\nconst pages='+JSON.stringify(routes)+';\nconst ui='+JSON.stringify(dictionary)+';\nconst localeOptions='+JSON.stringify(languages)+';\n'+worker);
console.log('Built',Object.keys(routes).length,'page variants',Object.keys(assets).length,'assets');
