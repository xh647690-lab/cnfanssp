import { translations } from './translations.js';
import { additionalTranslations } from './additional-translations.js';
import { existingBrandLabel, extraShell, localeNames, localizedNav, officialLabels, languageLabels } from './locales.js';
import { logo, icon } from './brand.js';
import { faq as sourceFaq, guides as sourceGuides, guideSources } from './editorial.js';
const source = 'https://www.cnfanssp.com';
const register = 'https://joyagoo.com/register';
const catalog = source + '/AllProducts/';
const languages = {
 en:['English','Home','Categories','Register','Find your next pick','Browse live finds from CNFansSP and open the matching listing to see photos, prices and buying options.','Search products','Try jerseys, sneakers or an item ID','Search','Browse by category','Latest finds','View all products','View details','The live catalog is temporarily unavailable.','Buy on JoyaGoo','Independent product directory · Product data from CNFansSP','Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Jerseys|Electronics|Other'],
 de:['Deutsch','Startseite','Kategorien','Registrieren','Entdecke neue Produkte','Entdecke aktuelle Produkte von CNFansSP. Auf der Produktseite findest du Fotos, Preise und Kaufoptionen.','Produkte suchen','Trikots, Sneaker oder Artikelnummer','Suchen','Nach Kategorie stöbern','Neueste Produkte','Alle Produkte','Details ansehen','Der Katalog ist vorübergehend nicht verfügbar.','Bei JoyaGoo kaufen','Unabhängiges Produktverzeichnis · Produktdaten von CNFansSP','Schuhe|Hoodies & Pullover|T-Shirts|Jacken|Hosen & Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges'],
 es:['Español','Inicio','Categorías','Registrarse','Encuentra tu próximo favorito','Explora artículos de CNFansSP y abre la ficha para ver fotos, precios y opciones de compra.','Buscar productos','Camisetas, zapatillas o ID del artículo','Buscar','Explorar por categoría','Últimos productos','Ver todos los productos','Ver detalles','El catálogo no está disponible temporalmente.','Comprar en JoyaGoo','Directorio independiente · Datos de productos de CNFansSP','Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros'],
 fr:['Français','Accueil','Catégories','S’inscrire','Trouvez votre prochain coup de cœur','Parcourez les produits de CNFansSP et ouvrez la fiche pour voir les photos, les prix et les options d’achat.','Rechercher des produits','Maillots, baskets ou identifiant','Rechercher','Parcourir par catégorie','Derniers produits','Voir tous les produits','Voir la fiche','Le catalogue est temporairement indisponible.','Acheter sur JoyaGoo','Catalogue indépendant · Données produit de CNFansSP','Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Électronique|Autres'],
 zh:['简体中文','首页','分类','注册','找到你喜欢的商品','浏览 CNFansSP 的最新商品，打开对应详情查看图片、价格和购买选项。','搜索商品','试试球衣、运动鞋或商品 ID','搜索','按分类浏览','最新商品','查看全部商品','查看详情','主站商品暂时无法加载。','在 JoyaGoo 购买','独立商品目录 · 商品资料来自 CNFansSP','鞋履|连帽衫与毛衣|T 恤|夹克|长裤与短裤|帽饰|配饰|球衣|电子产品|其他']
};
const editorialLabels = {
 en:['FAQ','Buying guides','View all','Articles and answers are in English.','Reference sources','Categories','Previous guide','Next guide'],
 de:['Häufige Fragen','Kaufratgeber','Alle ansehen','Artikel und Antworten sind auf Englisch.','Quellen','Kategorien','Vorheriger Ratgeber','Nächster Ratgeber'],
 es:['Preguntas frecuentes','Guías de compra','Ver todo','Los artículos y las respuestas están en inglés.','Fuentes','Categorías','Guía anterior','Guía siguiente'],
 fr:['Questions fréquentes','Guides d’achat','Tout voir','Les articles et les réponses sont en anglais.','Sources','Catégories','Guide précédent','Guide suivant'],
 zh:['常见问题','购物指南','查看全部','指南和问答正文为英文。','参考来源','商品分类','上一篇','下一篇']
};
const guideLink = (base, index) => base + 'guides/' + sourceGuides[index][0] + '/';
const sourceLinks = '<a href="https://joyagoo.com/page?slug=shopping-assistant-guidance">JoyaGoo Shopping Guidance</a> · <a href="https://joyagoowithqc.com/">JoyaGoo with QC</a> · <a href="https://joyagooshop.net/faq/">Joyagoo Shop FAQ</a> · <a href="https://joyagoolinks.com/guides/what-is-joyagoo-spreadsheet/">Joyagoo Links</a>';
const categoryPaths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
const escape = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function sourceUrl(path) {
 const url = new URL(path, source);
 return url.protocol === 'https:' && ['cnfanssp.com', 'www.cnfanssp.com'].includes(url.hostname) ? escape(url.href) : '';
}
async function loadCatalog() {
 const response = await fetch(source + '/', {signal: AbortSignal.timeout(7000)});
 if (!response.ok) throw new Error('Catalog unavailable');
 const html = await response.text();
 const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g)];
 const products = [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]+data-src="([^"]+)"[^>]+alt="([^"]+)"[^>]*>[\s\S]*?<div class="product-price">\s*(\d+(?:\.\d+)?)\s*<\/div>/g)].slice(0,12);
 return {categories, products};
}
const css = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f7f8f5;color:#212823;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}button,select,input{font:inherit}header{background:#fff;border-bottom:1px solid #dee4dc}.bar,main,footer{max-width:1200px;margin:auto;padding-inline:clamp(16px,4vw,48px)}.bar{min-height:76px;display:flex;flex-wrap:wrap;gap:24px;align-items:center}.brand{font-size:22px;font-weight:850;letter-spacing:-.05em;display:flex;align-items:center;gap:9px}.brand img{width:122px;height:38px;object-fit:contain;background:#202420;border-radius:8px;padding:5px 7px}.brand span{font-size:15px;letter-spacing:0;font-weight:650}.bar nav{display:flex;gap:20px;flex:1}.controls select{max-width:9.5rem}.controls{display:flex;align-items:center;gap:10px}select,input,button,.button{border:1px solid #d9e2d6;border-radius:8px;padding:10px 14px;background:#fff;color:#212823}.button,button{display:inline-block;font-weight:750;cursor:pointer}.primary{background:#d3f682;border-color:#d3f682;color:#23361f}.hero{background:#213b30;color:#fff;border-radius:22px;padding:clamp(24px,6vw,68px);margin-top:26px}.hero h1{font-size:clamp(36px,6vw,72px);line-height:1.04;letter-spacing:-.055em;margin:0 0 16px;max-width:780px}.hero p{color:#e0ebde;max-width:570px;margin:0 0 24px}.search{display:flex;gap:8px;max-width:630px}.search input{flex:1;min-width:0}.inner{max-width:820px;margin:30px auto 42px}.inner h1{font-size:clamp(30px,5vw,52px);line-height:1.1;letter-spacing:-.04em;margin:0 0 18px}.reading h1{margin-top:10px}.reading section{margin:20px 0}.reading h2{font-size:21px}.reading p{margin:6px 0 0}.intro,.language-note,.source-note{color:#475a4b}.article-nav,.compact-cards{display:flex;gap:8px 14px;flex-wrap:wrap}.compact-cards{display:grid}.compact-cards a,.category-page a{display:block;background:#fff;border:1px solid #dce4da;border-radius:8px;padding:8px 12px}.editorial-home{display:grid;grid-template-columns:1fr 1fr;gap:16px}.editorial-home section{margin:0 0 24px}.category-page{display:grid;gap:8px;grid-template-columns:repeat(2,minmax(0,1fr))}.guide-list{padding:0;list-style:none}.guide-list li,.faq-list details{border-bottom:1px solid #dee4dc}.guide-list a{display:block;padding:9px 0}.guide-list span{display:block;color:#475a4b;font-size:14px}.faq-list summary{cursor:pointer;padding:8px 4px;font-size:15px;line-height:1.35}.faq-list p{padding:0 4px 6px;margin:0}.source-note{font-size:14px;margin-top:16px}.source-note a{text-decoration:underline}.sr{position:absolute;width:1px;height:1px;clip-path:inset(50%);overflow:hidden}section{margin:35px 0}.sectionhead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}h2{font-size:28px;letter-spacing:-.035em;margin:0}.categories{display:flex;flex-wrap:wrap;gap:8px}.pill{background:#fff;border:1px solid #dde4db;border-radius:999px;padding:7px 13px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:#fff;border:1px solid #dce4da;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:1.2;object-fit:contain;background:#eef1ec}.card-body{padding:12px;display:grid;gap:6px}.card h3{font-size:16px;margin:0}.price{color:#215335;font-weight:800}.secondary{color:#215335;text-decoration:underline;text-underline-offset:3px;font-size:14px}.actions{display:flex;flex-wrap:wrap;gap:8px 12px}footer{padding-block:18px 32px;color:#475a4b;border-top:1px solid #dee4dc}a:hover{text-decoration:underline}:focus-visible{outline:3px solid #631eba;outline-offset:3px}@media(max-width:750px){.bar{gap:10px;padding-block:12px}.bar nav{order:3;flex-basis:100%;gap:12px;flex-wrap:wrap;font-size:14px}.editorial-home{grid-template-columns:1fr}.editorial-home section{margin:0}.grid .card:nth-child(n+5){display:none}.inner{margin-top:22px}.sectionhead h2{font-size:23px}.controls{margin-left:auto}.controls select{max-width:7rem}.brand img{width:86px;height:28px}.brand span{display:none}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:375px){.brand{font-size:18px}.controls{gap:4px}select,.controls .button{padding:7px}.grid{gap:8px}}
body{background:#f7f8f4;color:#202b25}
.bar{min-height:72px}
main{padding-top:24px}
.hero{background:#16392f;color:#fff;border-radius:22px;padding:clamp(28px,6vw,72px);border:0;position:relative}
.hero h1{color:#fff;font-weight:820;letter-spacing:-.06em;max-width:19ch}
.hero p{color:#e1eee6}
.hero .search input{color:#18382e;background:#fff}
.hero .search button,.bar .primary{background:#d6f4a9;color:#1c3527;border-color:transparent}
.sample{display:flex;flex-wrap:wrap;gap:8px 20px;margin-top:16px;font-size:14px}
.sample a{color:#e3f2d8;text-decoration:underline;text-underline-offset:3px}
.card,.compact-cards a,.category-page a{border-color:#dce5dc}
.card img{background:#edf0e9;object-fit:contain}
.pill,.secondary{color:#214837}
.pill:hover,.secondary:hover{outline:1px solid #56816d}
.sectionhead h2{letter-spacing:-.04em}
@media(max-width:540px){
 .hero{border-radius:16px;padding:26px 16px}
 .brand img{width:104px;height:auto}
 .inner{margin:12px auto 24px}
 .inner h1{font-size:clamp(26px,8vw,34px);margin-bottom:14px}
 .reading section{margin:15px 0}
 .reading h2{font-size:18px}
 .reading,.faq-list,.guide-list{overflow-wrap:anywhere}
 .faq-list summary{min-height:44px;display:list-item;align-content:center}
 .guide-list a{padding:7px 0}
 .source-note{line-height:1.45}
 .article-nav{display:flex;flex-wrap:wrap;gap:8px}
}
`;
export default {
 async fetch(request) {
  const url = new URL(request.url);
  const origin = 'https://joyagoolist.mom';
  const headers = {};
  if (url.pathname === '/robots.txt') {
   return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  }
  if (url.pathname === '/sitemap.xml') {
   const sections = ['', 'categories/', 'faq/', 'guides/', ...sourceGuides.map(([slug]) => `guides/${slug}/`)];
   const entries = Object.keys(localeNames).flatMap(code => {
    const prefix = code === 'en' ? '/' : `/${code}/`;
    return sections.map(section => `<url><loc>${origin}${prefix}${section}</loc></url>`);
   });
   return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
   });
  }
  if (url.pathname === '/brand-logo.svg') return new Response(logo,{headers:{'Content-Type':'image/svg+xml; charset=utf-8','Cache-Control':'public, max-age=86400'}});
  if (url.pathname === '/site.ico') return new Response(Uint8Array.from(atob(icon), char => char.charCodeAt(0)),{headers:{'Content-Type':'image/png','Cache-Control':'public, max-age=86400'}});
  const match = url.pathname.match(/^\/(?:(\w{2})(?:\/|$))?(?:(categories|faq|guides)(?:\/([a-z0-9-]+))?\/?)?$/);
  if (!match) return new Response('Not found',{status:404,headers});
  const lang = match[1] || 'en';
  if (!Object.hasOwn(localeNames,lang)) return new Response('Not found',{status:404,headers});
  const { faq, guides } = lang === 'en'
   ? { faq: sourceFaq, guides: sourceGuides }
   : translations[lang] ?? additionalTranslations[lang];
  const section = match[2] || '';
  const slug = match[3];
  const guideIndex = guides.findIndex(guide => guide[0] === slug);
  if (slug && (section !== 'guides' || guideIndex === -1)) {
   return new Response('Not found',{status:404,headers});
  }
  const nav = localizedNav[lang];
  const shell = extraShell[lang];
  const labels = languages[lang] ?? [
   localeNames[lang],nav[0],nav[1],nav[2],shell[0],shell[1],shell[2],shell[3],
   nav[3],...shell.slice(4,12)
  ];
  const [,baseHome,baseCategory,baseSignup,title,summary,label,placeholder,baseSearch,categoryTitle,latest,all,detail,error,buy,footer,categoryNames] = labels;
  const [home,category,signup,search] = nav ?? [baseHome,baseCategory,baseSignup,baseSearch];
  const brandLabel = existingBrandLabel[lang] ?? nav[10];
  const localizedCategory = categoryNames.split('|');
  const pathFor = code => code === 'en' ? '/' : '/' + code + '/';
  const base = pathFor(lang);
  const sectionPath = section ? section + '/' + (slug ? slug + '/' : '') : '';
  const legacy = editorialLabels[lang];
  const [faqLabel,guideLabel,viewAll,references,browse,previous,next] = nav
   ? [nav[4],nav[5],nav[6],nav[7],nav[1],nav[8],nav[9]]
   : [legacy[0],legacy[1],legacy[2],legacy[4],legacy[5],legacy[6],legacy[7]];
  const officialLabel = officialLabels[lang] ?? shell[12];
  const options = Object.entries(localeNames).map(([code, name]) => '<option value="'+pathFor(code)+sectionPath+'" lang="'+(code === 'zh' ? 'zh-Hans' : code)+'"'+(code === lang ? ' selected' : '')+'>'+name+' · '+code.toUpperCase()+'</option>').join('');
  const live = !section || section === 'categories' ? await loadCatalog().catch(() => ({categories:[],products:[]})) : {categories:[],products:[]};
  const categories = live.categories.map(([, path, name]) => {
   const href = sourceUrl(path);
   const slug = new URL(path,source).pathname.split('/')[1].toLowerCase();
   return href ? `<a class="pill" href="${href}">${escape(localizedCategory[categoryPaths.indexOf(slug)] || name)}</a>` : '';
  }).join('');
  const cards = live.products.map(([, path, image, name, price], index) => {
   const href = sourceUrl(path);
   const imageUrl = sourceUrl(image);
   if (!href || !imageUrl) return '';
   const purchase = path === '/AllProducts/6667.html' ? `<a class="secondary" href="https://joyagoo.com/product?id=7632511460&amp;platform=WEIDIAN">${escape(buy)}</a>` : '';
   return `<article class="card"><a href="${href}"><img loading="${index < 4 ? 'eager' : 'lazy'}" referrerpolicy="no-referrer" decoding="async" src="${imageUrl}" alt="${escape(name)}"></a><div class="card-body"><h3><a href="${href}">${escape(name)}</a></h3><span class="price">${price}</span><div class="actions"><a class="secondary" href="${href}">${escape(detail)}</a>${purchase}</div></div></article>`;
  }).join('');
  const alternate = Object.keys(localeNames).map(code => `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-Hans' : code}" href="${origin}${pathFor(code) + sectionPath}">`).join('');
  const faqCards = faq.slice(0,3).map(([question],index) => `<a href="${base}faq/#question-${index+1}">${escape(question)}</a>`).join('');
  const guideCards = guides.slice(0,3).map(([, heading],index) => `<a href="${guideLink(base,index)}">${escape(heading)}</a>`).join('');
  let heading = title;
  let description = summary;
  let content = `<div class="hero"><h1>${escape(brandLabel)}</h1><p>${escape(summary)}</p><form class="search" action="${source}/search.html" method="get"><input type="hidden" name="channelid" value="2"><label class="sr" for="keywords">${escape(label)}</label><input required type="search" id="keywords" name="keywords" placeholder="${escape(placeholder)}"><button class="primary" type="submit">${search}</button></form><div class="sample"><a href="${source}/AllProducts/6667.html">ID7632511460 · ${escape(detail)}</a><a href="https://joyagoo.com/product?id=7632511460&amp;platform=WEIDIAN">${escape(buy)}</a></div></div>
<section><div class="sectionhead"><h2>${escape(categoryTitle)}</h2><a class="secondary" href="${base}categories/">${viewAll}</a></div><div class="categories">${categories || `<a class="pill" href="${catalog}">${escape(all)}</a>`}</div></section>
<section><div class="sectionhead"><h2>${escape(latest)}</h2><a class="secondary" href="${catalog}">${escape(all)}</a></div>${cards ? `<div class="grid">${cards}</div>` : `<p>${escape(error)}</p>`}</section>
<div class="editorial-home"><section><div class="sectionhead"><h2>${faqLabel}</h2><a class="secondary" href="${base}faq/">${viewAll}</a></div><div class="compact-cards">${faqCards}</div></section>
<section><div class="sectionhead"><h2>${guideLabel}</h2><a class="secondary" href="${base}guides/">${viewAll}</a></div><div class="compact-cards">${guideCards}</div></section></div>`;
  if (section === 'categories') {
   heading = browse;
   content = `<div class="inner"><h1>${escape(heading)}</h1><div class="category-page">${categories || `<a class="pill" href="${catalog}">${escape(all)}</a>`}</div><p><a class="secondary" href="${catalog}">${escape(all)}</a></p></div>`;
  }
  if (section === 'faq') {
   heading = faqLabel;
   const rows = faq.map(([question,answer,related],index) => `<details id="question-${index+1}"><summary>${escape(question)}</summary><p>${escape(answer)}${related == null ? '' : ` <a class="secondary" href="${guideLink(base,related)}">${escape(guides[related][1])}</a>`}</p></details>`).join('');
   content = `<div class="inner"><h1>${escape(heading)}</h1><div class="faq-list">${rows}</div><p class="source-note">${references} · ${sourceLinks.replace('JoyaGoo Shopping Guidance', 'JoyaGoo · ' + escape(officialLabel))}</p></div>`;
  }
  if (section === 'guides' && !slug) {
   heading = guideLabel;
   const rows = guides.map(([, articleTitle, intro],index) => `<li><a href="${guideLink(base,index)}"><strong>${escape(articleTitle)}</strong><span>${escape(intro)}</span></a></li>`).join('');
   content = `<div class="inner"><h1>${escape(heading)}</h1><ul class="guide-list">${rows}</ul><p class="source-note">${references} · ${sourceLinks.replace('JoyaGoo Shopping Guidance', 'JoyaGoo · ' + escape(officialLabel))}</p></div>`;
  }
  if (guideIndex >= 0) {
   const [articleSlug, articleTitle, intro, paragraphs, reference] = guides[guideIndex];
   const articleSources = [reference, ...guideSources[articleSlug]];
   const citations = [...new Set(articleSources)].map(link => `<a href="${escape(link)}">${escape(new URL(link).hostname)}</a>`).join(' · ');
   heading = articleTitle;
   description = intro;
   const body = paragraphs.map(([subheading, paragraph]) => `<section><h2>${escape(subheading)}</h2><p>${escape(paragraph)}</p></section>`).join('');
   const previousLink = guideIndex > 0 ? `<a class="secondary" href="${guideLink(base,guideIndex-1)}">${previous}</a>` : '';
   const nextLink = guideIndex < guides.length-1 ? `<a class="secondary" href="${guideLink(base,guideIndex+1)}">${next}</a>` : '';
   content = `<div class="inner reading"><a class="secondary" href="${base}guides/">${guideLabel}</a><article><h1>${escape(heading)}</h1><p class="intro">${escape(intro)}</p>${body}</article><p class="source-note">${references} · ${citations}</p><nav class="article-nav">${previousLink}${nextLink}</nav></div>`;
  }
  return new Response(`<!doctype html><html lang="${lang === 'zh' ? 'zh-Hans' : lang}"><head><script async src="https://www.googletagmanager.com/gtag/js?id=G-86HCSML74Y"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-86HCSML74Y');</script><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="${origin}${base}${sectionPath}"><title>${escape(heading)} · JoyaGoo</title><meta name="description" content="${escape(description)}"><link rel="icon" href="/site.ico" type="image/png" sizes="64x64">${alternate}<style>${css}</style></head><body>
<header><div class="bar"><a class="brand" href="${base}"><img src="/brand-logo.svg" alt="JoyaGoo" width="125" height="37"><span>${brandLabel}</span></a><nav><a href="${base}">${home}</a><a href="${base}categories/">${category}</a><a href="${base}faq/">${faqLabel}</a><a href="${base}guides/">${guideLabel}</a></nav><div class="controls"><label class="sr" for="language">${languageLabels[lang]}</label><select id="language">${options}</select><a class="button primary" href="${register}">${signup}</a></div></div></header>
<main>${content}</main><footer>${escape(footer)}</footer><script>document.querySelector('.search')?.addEventListener('formdata',event=>{const query=event.formData.get('keywords').trim();event.formData.set('keywords',/^(?:ID[:\\s-]*)?7632511460$/i.test(query)?'Jersey-60':query)});document.getElementById('language').addEventListener('change',event=>location.assign(event.target.value+location.hash));function openQuestion(){const id=location.hash.slice(1);if(id.startsWith('question-')){const target=document.getElementById(id);if(target)target.open=true}}window.addEventListener('hashchange',openQuestion);openQuestion()</script></body></html>`, {headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
 }
};
