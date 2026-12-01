import {readFileSync, mkdirSync, writeFileSync, cpSync} from 'node:fs';
const {faq, articles} = JSON.parse(readFileSync('editorial.json', 'utf8'));
const template = readFileSync('homepage.html', 'utf8');
const escape = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const origin = 'https://lovegobuysheet.biz';
const measurementId = 'G-LL2T3DH69D';
if (measurementId && !/^G-[A-Z0-9]+$/.test(measurementId)) {
  throw new Error('Invalid GA4_MEASUREMENT_ID');
}
const paths = [];
const routes = [
  ['catalog','/catalog/','Catalog'],
  ['categories','/categories/','Categories'],
  ['faq','/faq/','FAQ'],
  ['guides','/guides/','Guides']
];
const officialGuide = 'https://www.lovegobuy.com/article/index?article_id=10003';
const officialQC = 'https://lovegobuy.com/articles/lovegobuy-quality-check-guide-how-to-inspect-your-items-before-shipping/';
const sourceLinks = (links) => '<aside class="references"><strong data-i="references">References</strong><ul>' + links.map(([url,label])=>'<li><a href="'+escape(url)+'">'+escape(label)+'</a></li>').join('') + '</ul></aside>';
const link = (url, key, label) => '<a href="'+url+'" data-local data-i="'+key+'">'+label+'</a>';
const extraCopy = {
  en:['FAQ','Guides','References','Back to guides','Questions and answers','Order and shipping guides','Content is in English.','Home','View all'],
  de:['FAQ','Ratgeber','Quellen','Zurück zu den Ratgebern','Fragen und Antworten','Bestell- und Versandratgeber','Die Inhalte sind auf Englisch.','Startseite','Alle anzeigen'],
  es:['Preguntas frecuentes','Guías','Fuentes','Volver a las guías','Preguntas y respuestas','Guías de compra y envío','El contenido está en inglés.','Inicio','Ver todo'],
  fr:['FAQ','Guides','Sources','Retour aux guides','Questions et réponses','Guides d’achat et de livraison','Le contenu est en anglais.','Accueil','Tout afficher'],
  zh:['常见问题','购物指南','参考来源','返回购物指南','常见问题与解答','下单与运送指南','正文为英文。','首页','查看全部']
};
const style = `
header{gap:16px}.brand img{display:block;max-width:148px;max-height:38px;width:auto;height:auto}.site-nav{flex-wrap:wrap}.site-nav a[aria-current]{text-decoration:underline;text-underline-offset:5px}.page-title{padding:30px 0 14px;font-size:clamp(34px,6vw,66px)}.strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.tile,.question,.guide-row{background:white;border:1px solid var(--line);border-radius:10px;padding:12px}.tile{display:block}.tile h3,.guide-row h3{margin:0;font-size:17px}.tile p,.guide-row p{margin:6px 0 0;color:#415648;font-size:14px}.question{padding:0}.question summary{padding:11px 12px;font-weight:650;cursor:pointer}.question p{margin:0;padding:0 13px 12px}.question-list,.guide-list{display:grid;gap:6px}.editorial{max-width:760px}.editorial section{margin-block:18px}.editorial h2{font-size:22px}.editorial p{margin:5px 0}.references{font-size:14px;margin-top:23px;color:#425647}.references a{text-decoration:underline}.references ul{padding-left:20px}.eyebrow{font-size:14px;color:#415648}.category-page .chips{display:grid;grid-template-columns:repeat(3,1fr)}.category-page .chips a{padding:16px}.note{font-size:14px}.localized-note:lang(en){display:none}
@media(max-width:640px){.site-nav{gap:10px}.site-nav a{font-size:14px}.brand img{max-width:108px;max-height:30px}.strip{grid-template-columns:1fr;gap:6px}.tile{padding:9px}.tile h3{font-size:15px}.home-excerpts .tile p{display:none}.category-page .chips{grid-template-columns:repeat(2,1fr)}.category-page .chips a{padding:12px}.page-title{padding-top:23px}.question summary{font-size:14px;padding:8px 10px}.guide-row{padding:9px 11px}.guide-row p{font-size:14px}}
`;
const nav = '<nav class="site-nav" aria-label="Navigation">'+routes.map(([key,url,label])=>link(url,key,label)).join('')+'</nav>';
const official = JSON.parse(readFileSync('brand.json','utf8'));
const brand = official.logo ? '<img src="'+escape(official.logo)+'" alt="LoveGoBuy">' : 'LoveGo<span>Buy</span>';
const base = template.replace('</style>',style+'</style>')
  .replace(/<nav[\s\S]*?<\/nav>/,nav)
  .replace(/<a class="brand"[\s\S]*?<\/a>/,'<a class="brand" href="/" data-local aria-label="LoveGoBuy · Home">'+brand+'</a>')
  .replace('<title>',(official.icon?'<link rel="icon" href="'+escape(official.icon)+'">':'')+'<title>')
  .replace("'source','placeholder'];","'source','placeholder','faq','guides','references','back','faqTitle','guideTitle','englishNote','home','viewAll'];")
  .replace('const categories=', 'const extraCopy='+JSON.stringify(extraCopy)+';\nconst categories=')
  .replace('const words=copy[lang];','const words=[...copy[lang],...extraCopy[lang]];')
  .replace('document.title=words[3];','document.querySelectorAll("[data-local]").forEach(link=>{const target=new URL(link.getAttribute("href"),location.origin);if(lang==="en")target.searchParams.delete("lang");else target.searchParams.set("lang",lang);link.href=target.pathname+target.search+target.hash;if(link.matches("nav a")&&target.pathname===location.pathname)link.setAttribute("aria-current","page");});')
  .replace('search.placeholder=words[10];','if(search) search.placeholder=words[10];')
  .replace("search.setAttribute('aria-label',words[10]);","if(search) search.setAttribute('aria-label',words[10]);")
  .replace('picker.value=lang;','picker.value=lang; document.querySelectorAll(".localized-note").forEach(note=>{note.hidden=lang==="en"});');
const catalogSection = base.match(/<section id="catalog">[\s\S]*?<\/section>/)[0];
const categorySection = base.match(/<section id="categories">[\s\S]*?<\/section>/)[0];
const faqTiles = faq.slice(-3).reverse().map(([q,a],i)=>'<a class="tile" data-local href="/faq/#q'+(faq.length-i)+'"><h3>'+escape(q)+'</h3><p>'+escape(a)+'</p></a>').join('');
const guideTiles = articles.slice(-3).reverse().map(([id,title,desc])=>'<a class="tile" data-local href="/guides/'+id+'/"><h3>'+escape(title)+'</h3><p>'+escape(desc)+'</p></a>').join('');
const head = (title,desc) => '<h1 class="page-title"'+(desc?' data-i="'+desc+'"':'')+'>'+escape(title)+'</h1>';
const listHeader = (key,title,path) => '<div class="section-head"><h2 data-i="'+key+'">'+title+'</h2>'+link(path,'viewAll','View all')+'</div>';
function write(path,title,contents,description='Browse the CNFansSP catalog and LoveGoBuy guides.') {
  const dir = 'dist'+path;
  paths.push(path);
  const tag = measurementId ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}if(location.hostname==='lovegobuysheet.biz'){gtag('js',new Date());gtag('config','${measurementId}');}</script>` : '';
  const metadata = '<link rel="canonical" href="'+origin+path+'">'+tag;
  mkdirSync(dir,{recursive:true});
  writeFileSync(dir+'index.html',base.replace('<meta name="robots" content="noindex,nofollow">',metadata).replace(/<title>.*?<\/title>/,'<title>'+escape(title)+' · LoveGoBuy Spreadsheet</title><meta name="description" content="'+escape(description)+'">').replace(/<main>[\s\S]*?<\/main>/,'<main>'+contents+'</main>').replace('</script>','function openQuestion(){ const id=location.hash.slice(1); const question=document.getElementById(id); if(question instanceof HTMLDetailsElement){ question.open=true; question.scrollIntoView(); } } if(location.hash) window.addEventListener("load",openQuestion); window.addEventListener("hashchange",openQuestion);</script>'));
}
const home = base.match(/<main>([\s\S]*?)<\/main>/)[1];
write('/','Home',home+'<div class="home-excerpts"><section>'+listHeader('faq','FAQ','/faq/')+'<div class="strip" lang="en">'+faqTiles+'</div></section><section>'+listHeader('guides','Guides','/guides/')+'<div class="strip" lang="en">'+guideTiles+'</div></section></div>');
write('/catalog/','Catalog',head('Catalog','catalog')+base.match(/<form[\s\S]*?<\/form>/)[0]+catalogSection);
write('/categories/','Categories','<div class="category-page">'+head('Categories','categories')+categorySection.replace(/<div class="section-head">.*?<\/div>/,'')+'</div>');
write('/faq/','FAQ',head('Questions and answers','faqTitle')+'<p class="note localized-note" data-i="englishNote">Content is in English.</p><div class="question-list" lang="en">'+faq.map(([q,a],i)=>'<details class="question" id="q'+(i+1)+'"><summary>'+escape(q)+'</summary><p>'+escape(a)+'</p></details>').join('')+'</div>'+sourceLinks([[officialGuide,'LoveGoBuy purchase guide'],[officialQC,'LoveGoBuy warehouse inspection guide'],['https://www.cnfanssp.com/AllProducts/6667.html','CNFansSP Jersey-60']]));
write('/guides/','Guides',head('Order and shipping guides','guideTitle')+'<p class="note localized-note" data-i="englishNote">Content is in English.</p><div class="guide-list" lang="en">'+articles.map(([id,title,desc])=>'<article class="guide-row"><h3><a data-local href="/guides/'+id+'/">'+escape(title)+'</a></h3><p>'+escape(desc)+'</p></article>').join('')+'</div>');
for (const [id,title,desc,...sections] of articles){
  const links=[[officialGuide,'LoveGoBuy purchase guide']];
  if(['qc-photos','size-check','returns-exchanges','parcel-consolidation'].includes(id))links.push([officialQC,'LoveGoBuy warehouse inspection guide']);
  if(['lovegobuy-spreadsheet','weidian-product-links'].includes(id))links.push(['https://www.cnfanssp.com/AllProducts/6667.html','CNFansSP Jersey-60']);
  if(id==='lovegobuy-spreadsheet')links.push(['https://rep.tools/guides/lovegobuy-spreadsheet','Independent spreadsheet guide']);
  if(id==='weidian-product-links')links.push(['https://lovegobuywithqc.com/about','LoveGoBuy link format reference']);
  write('/guides/'+id+'/',title,'<article class="editorial"><p class="eyebrow">'+link('/guides/','back','Back to guides')+'</p><div lang="en">'+head(title)+'<p>'+escape(desc)+'</p>'+sections.map(section=>{const [heading,body]=section.split('|');return '<section><h2>'+escape(heading)+'</h2><p>'+escape(body)+'</p></section>'}).join('')+'</div>'+sourceLinks(links)+'</article>',desc);
}

cpSync('public', 'dist', {recursive:true});
writeFileSync('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(path=>'<url><loc>'+origin+path+'</loc></url>').join('\n')+'\n</urlset>\n');
