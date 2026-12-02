import {faq, guides} from "./editorial.js";
const main = 'https://www.cnfanssp.com';
const official = 'https://www.sugargoo.com/';
const productPath = '/AllProducts/6667.html';
const seller = 'https://weidian.com/item.html?itemID=7632511460';
const buy = official + '#/home/productDetail?productLink=' + encodeURIComponent(seller);
function imageSource(tag) {
  return tag?.match(/\sdata-src=["']([^"']+)["']/i)?.[1]
    || tag?.match(/\ssrc=["']([^"']+)["']/i)?.[1];
}
const featuredImage = main + '/uploads/allimg/20260430/1-26043021142K50.jpg';
const languages = {
  en: ['English','Home','Catalog','Categories','Register','Find your next pick.','Search the CNFansSP catalog and open listings to check the original seller and purchase options.','Try jerseys, sneakers, hoodies…','Search','Browse the catalog','Latest products','View details','Buy with Sugargoo','Shoes','Sweatshirts','T-shirts','Jackets','Jerseys','Independent catalog for Sugargoo shoppers.','View all products'],
  zh: ['简体中文','首页','商品目录','分类','注册','找到你的下一件好物','搜索 CNFansSP 商品目录，打开详情核对原始卖家和购买方式。','试试球衣、运动鞋、卫衣…','搜索','浏览商品目录','最新商品','查看详情','通过 Sugargoo 购买','鞋子','卫衣','T 恤','夹克','球衣','面向 Sugargoo 用户的独立商品目录。','查看所有商品'],
  de: ['Deutsch','Start','Katalog','Kategorien','Registrieren','Finde dein nächstes Lieblingsstück.','Durchsuche CNFansSP und prüfe Verkäufer und Kaufoptionen auf der Produktseite.','Trikots, Sneaker, Hoodies…','Suchen','Katalog ansehen','Neue Produkte','Details ansehen','Mit Sugargoo kaufen','Schuhe','Sweatshirts','T-Shirts','Jacken','Trikots','Unabhängiger Katalog für Sugargoo-Käufer.','Alle Produkte'],
  es: ['Español','Inicio','Catálogo','Categorías','Registrarse','Encuentra tu próxima compra.','Busca en CNFansSP y abre la ficha para comprobar el vendedor y las opciones de compra.','Camisetas, zapatillas, sudaderas…','Buscar','Explorar catálogo','Últimos productos','Ver detalles','Comprar con Sugargoo','Calzado','Sudaderas','Camisetas','Chaquetas','Camisetas deportivas','Catálogo independiente para compradores de Sugargoo.','Ver todos los productos'],
  fr: ['Français','Accueil','Catalogue','Catégories','Inscription','Trouvez votre prochain article.','Parcourez CNFansSP et consultez la fiche pour vérifier le vendeur et les options d’achat.','Maillots, baskets, sweats…','Rechercher','Parcourir le catalogue','Nouveaux produits','Voir le détail','Acheter avec Sugargoo','Chaussures','Sweats','T-shirts','Vestes','Maillots','Catalogue indépendant pour les acheteurs Sugargoo.','Voir tous les produits']
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const clean = value => value.replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();
function upstreamUrl(value) {
  try {
    const url = new URL(value, main);
    if (['www.cnfanssp.com','cnfanssp.com'].includes(url.hostname) && url.protocol === 'https:') return url.href;
  } catch {}
}
async function upstream(path) {
  try {
    const response = await fetch(main + path, {signal:AbortSignal.timeout(4500)});
    if (response.ok) return await response.text();
  } catch {}
  return '';
}
function parseAnchors(html) {
  return [...html.matchAll(/<a\b[^>]*\bhref=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
}
async function catalog() {
  const html = await upstream('/');
  const anchors = parseAnchors(html);
  const products = new Map();
  for (const [, href, contents] of anchors) {
    const link = upstreamUrl(href);
    if (!link || !/\/AllProducts\/\d+\.html$/i.test(new URL(link).pathname)) continue;
    const img = imageSource(contents.match(/<img\b[^>]*>/i)?.[0]);
    const alt = contents.match(/<img\b[^>]*\balt=["']([^"']+)["']/i)?.[1];
    const title = clean(contents) || (alt && clean(alt));
    const previous = products.get(link) || {};
    products.set(link, {link,title: previous.title || (title && !/check the details/i.test(title) ? title : ''),image: previous.image || (img && upstreamUrl(img))});
    if (products.size >= 12) break;
  }
  const selected = [...products.values()].filter(item => item.title).slice(0,6);
  const cards = await Promise.all(selected.map(async item => {
    if (item.image) return item;
    const detail = await upstream(new URL(item.link).pathname);
    const images = [...detail.matchAll(/<img\b[^>]*>/gi)].map(match => imageSource(match[0])).filter(Boolean).map(upstreamUrl);
    return {...item,image:images.find(url => url?.includes('/uploads/'))};
  }));
  return {anchors,cards};
}
const styles = `
:root{color-scheme:dark;--bg:#12100f;--panel:#201b19;--cream:#fcf5ee;--muted:#c5b6ad;--accent:#ff7857;--line:#3b302c}*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--cream);font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}button,select,input{font:inherit}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--accent);outline-offset:3px}header{border-bottom:1px solid var(--line)}.wrap{max-width:1200px;margin:auto;padding-inline:32px}.bar{display:flex;align-items:center;gap:30px;min-height:76px}.wordmark{font-size:20px;font-weight:850;white-space:nowrap}.wordmark b{color:var(--accent)}nav{display:flex;gap:22px;color:var(--muted);flex:1}nav a:hover,.textlink:hover{color:var(--accent)}select,.outline{background:var(--bg);color:var(--cream);border:1px solid var(--line);border-radius:10px;padding:9px 13px}.hero{display:grid;grid-template-columns:1.3fr .8fr;align-items:center;gap:66px;padding-block:64px 48px}.eyebrow{font-size:14px;letter-spacing:.09em;font-weight:750;text-transform:uppercase;color:var(--accent);margin:0}h1{font-size:clamp(42px,6.4vw,83px);letter-spacing:-.07em;line-height:.98;margin:16px 0 20px;max-width:9em}h2{font-size:30px;letter-spacing:-.035em;margin:0}.lede{max-width:470px;color:var(--muted);margin-bottom:24px}.search{display:flex;gap:8px;border:1px solid var(--line);background:var(--panel);padding:7px;border-radius:13px;max-width:530px}.search input{min-width:0;width:100%;background:none;border:0;color:var(--cream);padding-left:10px}.button{display:inline-block;background:var(--accent);color:#21120e;border:0;border-radius:8px;padding:10px 15px;font-weight:750;cursor:pointer}.feature{border:1px solid var(--line);border-radius:20px;overflow:hidden;background:var(--panel)}.feature img{display:block;width:100%;height:285px;object-fit:cover;background:#2c2420}.feature-info{padding:16px 18px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}.feature-info small{display:block;color:var(--muted)}.chips{display:flex;gap:10px;flex-wrap:wrap;margin:14px 0 32px}.chips a{padding:9px 15px;background:var(--panel);border:1px solid var(--line);border-radius:999px}.chips a:hover{border-color:var(--accent)}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:12px;margin:0 0 14px}.textlink{color:var(--muted);text-decoration:underline;text-underline-offset:4px}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card{background:var(--panel);border:1px solid var(--line);border-radius:13px;overflow:hidden;display:flex;flex-direction:column}.card:hover{border-color:var(--accent)}.card img{width:100%;aspect-ratio:4/3;object-fit:cover}.card span{display:block;padding:12px 14px;font-weight:700}footer{margin-top:50px;border-top:1px solid var(--line);color:var(--muted);padding:20px 0} @media(max-width:740px){.wrap{padding-inline:18px}.bar{gap:10px;flex-wrap:wrap;padding-block:12px}.wordmark{flex:1}nav{order:2;min-width:100%;padding-top:5px}.hero{grid-template-columns:1fr;gap:22px;padding-block:36px 26px}.feature img{height:180px}.grid{grid-template-columns:repeat(2,1fr)}h2{font-size:24px}}
`;
const contentLabels = {
  en: ['FAQ','Guides','Sources','Read all',''],
  zh: ['常见问题','购物指南','资料来源','查看全部',''],
  de: ['FAQ','Ratgeber','Quellen','Alle ansehen','Die Beiträge sind auf Englisch verfügbar.'],
  es: ['Preguntas frecuentes','Guías','Fuentes','Ver todo','Los artículos están disponibles en inglés.'],
  fr: ['FAQ','Guides','Sources','Tout voir','Les articles sont disponibles en anglais.']
};
const extraStyles = `
.wordmark{display:flex;align-items:center;gap:8px}.brand-image{display:block;width:116px;height:38px;object-fit:contain}.wordmark img{max-width:30vw}nav{gap:16px;flex-wrap:wrap}nav a[aria-current]{color:var(--cream);text-decoration:underline;text-underline-offset:5px}.reading{padding-block:36px 0;max-width:920px}.reading h1{font-size:clamp(34px,6vw,56px);line-height:1.05;letter-spacing:-.045em;max-width:18em}.reading h2{font-size:22px}.reading p{max-width:68ch;margin:6px 0 18px}.reading section+section{margin-top:18px}.taggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.taggrid a{border:1px solid var(--line);background:var(--panel);border-radius:9px;padding:12px}.taggrid a:hover{border-color:var(--accent)}.taggrid a span{display:block;color:var(--muted);margin-top:4px;font-size:14px;line-height:1.4}.editorial-section{margin-top:27px}.faq-list{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;align-items:start}details{border:1px solid var(--line);border-radius:8px;padding:8px 10px;background:var(--panel)}summary{cursor:pointer;font-size:14px;line-height:1.35}details p{font-size:15px;color:var(--muted);margin:7px 0 0!important}.categories-page .chips{margin-top:18px}.sourcelist{padding-left:21px}.sourcelist a{text-decoration:underline;overflow-wrap:anywhere}.muted{color:var(--muted)}.category-preview{max-width:900px;margin-top:20px}
@media(max-width:740px){.reading{padding-top:24px}.reading h1{margin:10px 0 14px}.faq-list{grid-template-columns:1fr}.taggrid{grid-template-columns:1fr 1fr}.taggrid a{padding:9px;font-size:14px;line-height:1.35}.taggrid a span{font-size:13px}nav{gap:9px 13px;font-size:14px}.bar select,.bar .outline{padding:6px 8px;max-width:35vw;font-size:14px}.card img{aspect-ratio:4/3}.hero .lede{margin-bottom:15px}.hero{padding-block:24px}.feature-info{padding:8px 10px}.feature img{height:150px}footer{margin-top:24px}.editorial-section{margin-top:18px}}
`;
const sourceLabels = ['Shoes','Hoodies/Sweaters','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Jersey','Electronics','Other Stuff'];
const verifiedPaths = {'Shoes':'/shoes/','Hoodies/Sweaters':'/hoodies-sweaters/','Jersey':'/Jersey/'};
const translations = {
  en:['Shoes','Sweatshirts','T-shirts','Jackets','Pants & shorts','Headwear','Accessories','Jerseys','Electronics','Other'],
  zh:['鞋子','卫衣','T 恤','夹克','裤装','帽子','配饰','球衣','电子产品','其他'],
  de:['Schuhe','Sweatshirts','T-Shirts','Jacken','Hosen','Kopfbedeckungen','Accessoires','Trikots','Elektronik','Sonstiges'],
  es:['Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones','Gorras','Accesorios','Camisetas deportivas','Electrónica','Otros'],
  fr:['Chaussures','Sweats','T-shirts','Vestes','Pantalons','Chapeaux','Accessoires','Maillots','Électronique','Autres']
};
const logo = official + 'assets/logo-2-white-7e34e5ad.png';
const favicon = official + 'favicon.ico';
const recentFaq = faq.slice(-3).reverse();
const recentGuides = guides.slice(-3).reverse();
const routeFor = (code, route = '') => '/' + (code === 'en' ? '' : code + '/') + (route ? route + '/' : '');
const origin = 'https://sugargooqcphotos.store';
const responseHeaders = {'content-type':'text/html;charset=UTF-8'};
const publicRoutes = Object.keys(languages).flatMap(code => {
  const base = ['', 'catalog', 'categories'];
  if (code === 'en' || code === 'zh') base.push('faq','guides',...guides.map(([slug]) => 'guides/'+slug));
  return base.map(route => routeFor(code,route));
});
function sitemap() {
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
    publicRoutes.map(path => '<url><loc>'+origin+path+'</loc></url>').join('')+'</urlset>';
}
function analytics(id, hostname) {
  if (hostname !== new URL(origin).hostname || !/^G-[A-Z0-9]+$/.test(id || '')) return '';
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`;
}

function categoryLinks(anchors, lang) {
  return sourceLabels.flatMap((name, index) => {
    const link = upstreamUrl(anchors.find(([, ,content]) => clean(content) === name)?.[1] || verifiedPaths[name] || '');
    if (!link || new URL(link).pathname === '/') return [];
    return [`<a href="${escape(link)}">${translations[lang][index]}</a>`];
  }).join('');
}

function productCards(cards) {
  return cards.map(({link,title,image}) => `<a class="card" href="${escape(link)}">${image ? `<img src="${escape(image)}" alt="" loading="lazy">` : ''}<span>${escape(title)}</span></a>`).join('');
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n',{headers:{'content-type':'text/plain;charset=UTF-8'}});
    if (url.pathname === '/sitemap.xml') return new Response(sitemap(),{headers:{'content-type':'application/xml;charset=UTF-8'}});
    const parts = url.pathname.split('/').filter(Boolean);
    const lang = Object.hasOwn(languages,parts[0]) ? parts.shift() : 'en';
    const [page = '', slug, extra] = parts;
    const guide = page === 'guides' && slug ? guides.find(entry => entry[0] === slug) : null;
    if (extra || (slug && !guide) || !['','catalog','categories','faq','guides'].includes(page)) return new Response('Not found',{status:404});
    const [language,home,catalogName,categories,register,title,lede,hint,search,browse,latest,details,purchase] = languages[lang];
    const footer = languages[lang][18];
    const all = languages[lang][19];
    const [faqTitle,guidesTitle,sourcesTitle,readAll,note] = contentLabels[lang];
    const zh = lang === 'zh';
    const link = (route = '') => routeFor(lang, route);
    const articleCard = entry => `<a href="${link('guides/'+entry[0])}"><strong>${entry[zh?3:1]}</strong><span>${entry[zh?4:2]}</span></a>`;
    const searchBox = `<form class="search" action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input name="keywords" type="search" aria-label="${search}" placeholder="${hint}" required><button class="button">${search}</button></form>`;
    const feature = `<article class="feature"><a href="${main+productPath}"><img src="${featuredImage}" alt="Jersey-60" fetchpriority="high"></a><div class="feature-info"><a href="${main+productPath}"><strong>Jersey-60</strong><small>${details} · 7632511460</small></a><a class="button" href="${buy}">${purchase}</a></div></article>`;
    const nav = [['',home],['catalog',catalogName],['categories',categories],['faq',faqTitle],['guides',guidesTitle]].map(([route,label]) => `<a href="${link(route)}"${page===route?' aria-current="page"':''}>${label}</a>`).join('');
    const options = Object.entries(languages).map(([code,labels]) => `<option value="${routeFor(code, parts.join('/'))}" ${code===lang?'selected':''}>${labels[0]} · ${code.toUpperCase()}</option>`).join('');
    let heading = title;
    let description = lede;
    let body;
    if (page === 'faq') {
      heading = faqTitle;
      body = `<div class="reading"><h1>${heading}</h1>${note?`<p class="muted">${note}</p>`:''}<div class="faq-list" lang="${zh?'zh':'en'}">${faq.map((item,index)=>`<details id="q-${index+1}"><summary>${item[zh?2:0]}</summary><p>${item[zh?3:1]}</p></details>`).join('')}</div></div><script>const target=document.getElementById(location.hash.slice(1));if(target?.tagName==='DETAILS'){target.open=true;target.scrollIntoView()}</script>`;
    } else if (guide) {
      const [,englishTitle,englishDescription,chineseTitle,chineseDescription,sections,refs] = guide;
      heading = zh ? chineseTitle : englishTitle;
      description = zh ? chineseDescription : englishDescription;
      body = `<article class="reading" lang="${zh?'zh':'en'}"><a class="textlink" href="${link('guides')}">${guidesTitle}</a><h1>${heading}</h1><p class="muted">${description}</p>${sections.map(section=>`<section><h2>${section[zh?2:0]}</h2><p>${section[zh?3:1]}</p></section>`).join('')}<h2>${sourcesTitle}</h2><ul class="sourcelist">${refs.map(ref=>`<li><a href="${escape(ref)}">${escape(new URL(ref).hostname)} · ${escape(new URL(ref).pathname.split('/').filter(Boolean).at(-1)?.replaceAll('-',' ') || (zh?'首页':'Home'))}</a></li>`).join('')}</ul></article>`;
    } else if (page === 'guides') {
      heading = guidesTitle;
      body = `<div class="reading"><h1>${heading}</h1>${note?`<p class="muted">${note}</p>`:''}<div class="taggrid" lang="${zh?'zh':'en'}">${guides.map(articleCard).join('')}</div></div>`;
    } else {
      const {anchors,cards} = await catalog();
      const chips = `<div class="chips">${categoryLinks(anchors,lang)}<a href="${main}/AllProducts/">${browse}</a></div>`;
      const products = productCards(cards);
      const liveGrid = `<div class="grid">${products}</div>`;
      if (page === 'categories') {
        heading = categories;
        body = `<div class="reading categories-page"><h1>${heading}</h1>${chips}${searchBox}</div><div class="category-preview">${feature}</div>`;
      } else if (page === 'catalog') {
        heading = catalogName;
        body = `<div class="reading"><h1>${heading}</h1>${searchBox}</div><section class="editorial-section"><div class="section-head"><h2>${latest}</h2><a class="textlink" href="${main}/AllProducts/">${all}</a></div>${products?liveGrid:feature}</section>`;
      } else {
        body = `<section class="hero"><div><p class="eyebrow">CNFansSP Catalog</p><h1>${title}</h1><p class="lede">${lede}</p>${searchBox}</div>${feature}</section><section id="categories"><div class="section-head"><h2>${categories}</h2><a class="textlink" href="${link('categories')}">${readAll}</a></div>${chips}</section>${products?`<section><div class="section-head"><h2>${latest}</h2><a class="textlink" href="${main}/AllProducts/">${all}</a></div>${liveGrid}</section>`:''}<section class="editorial-section"><div class="section-head"><h2>${faqTitle}</h2><a class="textlink" href="${link('faq')}">${readAll}</a></div><div class="taggrid" lang="${zh?'zh':'en'}">${recentFaq.map((item,index)=>`<a href="${link('faq')}#q-${faq.length-index}"><strong>${item[zh?2:0]}</strong></a>`).join('')}</div></section><section class="editorial-section"><div class="section-head"><h2>${guidesTitle}</h2><a class="textlink" href="${link('guides')}">${readAll}</a></div><div class="taggrid" lang="${zh?'zh':'en'}">${recentGuides.map(articleCard).join('')}</div></section>`;
      }
    }
    const canonicalLanguage = ['faq','guides'].includes(page) && lang !== 'zh' ? 'en' : lang;
    const canonical = origin + routeFor(canonicalLanguage,parts.join('/'));
    const googleVerification = env.GOOGLE_SITE_VERIFICATION ? `<meta name="google-site-verification" content="${escape(env.GOOGLE_SITE_VERIFICATION)}">` : '';
    const bingVerification = env.BING_SITE_VERIFICATION ? `<meta name="msvalidate.01" content="${escape(env.BING_SITE_VERIFICATION)}">` : '';
    const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}">${googleVerification}${bingVerification}${analytics(env.GA4_MEASUREMENT_ID,url.hostname)}<meta name="description" content="${escape(description)}"><title>${escape((page?heading+' | ':'')+'Sugargoo Spreadsheet')}</title><link rel="icon" href="${favicon}"><style>${styles}${extraStyles}</style></head><body><header><div class="wrap bar"><a class="wordmark" href="${link()}" aria-label="Sugargoo Spreadsheet"><img class="brand-image" src="${logo}" alt="Sugargoo"> Spreadsheet</a><nav>${nav}</nav><select aria-label="${language}" onchange="location.href=this.value">${options}</select><a class="outline" href="${official}">${register}</a></div></header><main class="wrap">${body}</main><footer><div class="wrap">${footer} · <a class="textlink" href="${main}">CNFansSP</a></div></footer></body></html>`;
    return new Response(html,{headers:responseHeaders});
  }
};
