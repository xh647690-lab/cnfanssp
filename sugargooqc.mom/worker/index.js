const origin = 'https://sugargooqc.mom';
const main = 'https://cnfanssp.com';
const sugargoo = 'https://www.sugargoo.com/';
const logo = sugargoo + 'assets/logo-2-black-59f3c1ae.png';
const registration = sugargoo + '#/login/login';
const editorialLabels = {
  en: ['FAQ','Guides','Latest questions','Latest guides','All questions','All guides','Sources','Page',''],
  zh: ['常见问题','购买指南','最新常见问题','最新购买指南','全部问题','全部指南','资料来源','第','FAQ 和指南正文为英文。'],
  de: ['Häufige Fragen','Ratgeber','Neue Fragen','Neue Ratgeber','Alle Fragen','Alle Ratgeber','Quellen','Seite','Fragen und Ratgeber sind auf Englisch.'],
  es: ['Preguntas frecuentes','Guías','Últimas preguntas','Últimas guías','Todas las preguntas','Todas las guías','Fuentes','Página','Las preguntas y las guías están en inglés.'],
  fr: ['Questions fréquentes','Guides','Questions récentes','Derniers guides','Toutes les questions','Tous les guides','Sources','Page','Les questions et les guides sont en anglais.']
};
const route = (lang, page = '') => '/' + [lang === 'en' ? '' : lang, page].filter(Boolean).join('/') + (lang === 'en' && !page ? '' : '/');
const escape = (value = '') => value.replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
const decode = value => value.replace(/&(?:amp|quot|#39|lt|gt);/g, entity => ({
  '&amp;':'&','&quot;':'"','&#39;':"'",'&lt;':'<','&gt;':'>'
})[entity]);
const sourceUrl = value => {
  try {
    const url = new URL(decode(value), main);
    return url.protocol === 'https:' && ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname) ? url.href : '';
  } catch { return ''; }
};

const languages = {
  en: ['English','Home','Categories','Catalog','Register on Sugargoo','Product directory','Sugargoo Spreadsheet','Browse products from CNFansSP and open the original listing or buy through Sugargoo.','Search products on CNFansSP','Search','Browse catalog','Shop by category','Latest products','View details','Buy on Sugargoo','Source unavailable. Open CNFansSP to browse.','Independent directory · Product data from CNFansSP'],
  zh: ['简体中文','首页','分类','目录','注册 Sugargoo','商品目录','Sugargoo 商品清单','浏览 CNFansSP 商品，查看原商品详情或通过 Sugargoo 购买。','在 CNFansSP 搜索商品','搜索','浏览商品目录','按分类浏览','最新商品','查看详情','通过 Sugargoo 购买','主站暂未返回数据，可以打开 CNFansSP 浏览。','独立商品目录 · 商品数据来自 CNFansSP'],
  de: ['Deutsch','Start','Kategorien','Katalog','Bei Sugargoo registrieren','Produktverzeichnis','Sugargoo-Katalog','Entdecke Produkte von CNFansSP und öffne das Originalangebot oder kaufe über Sugargoo.','Auf CNFansSP suchen','Suchen','Katalog öffnen','Nach Kategorie stöbern','Neueste Produkte','Details ansehen','Über Sugargoo kaufen','Daten vorübergehend nicht verfügbar. Öffne CNFansSP.','Unabhängiges Verzeichnis · Produktdaten von CNFansSP'],
  es: ['Español','Inicio','Categorías','Catálogo','Registrarse en Sugargoo','Directorio de productos','Catálogo Sugargoo','Explora productos de CNFansSP, consulta el anuncio original o compra a través de Sugargoo.','Buscar productos en CNFansSP','Buscar','Abrir catálogo','Explorar por categoría','Últimos productos','Ver detalles','Comprar en Sugargoo','Datos no disponibles. Abre CNFansSP para explorar.','Directorio independiente · Datos de CNFansSP'],
  fr: ['Français','Accueil','Catégories','Catalogue','Créer un compte Sugargoo','Annuaire de produits','Catalogue Sugargoo','Parcourez les produits de CNFansSP, ouvrez la fiche d’origine ou achetez via Sugargoo.','Rechercher sur CNFansSP','Rechercher','Ouvrir le catalogue','Explorer par catégorie','Derniers produits','Voir la fiche','Acheter via Sugargoo','Données indisponibles. Ouvrez CNFansSP pour parcourir le catalogue.','Annuaire indépendant · Données de CNFansSP']
};

async function readSource(path) {
  const response = await fetch(main + path, { signal: AbortSignal.timeout(8000) });
  if (!response.ok) throw new Error('CNFansSP unavailable');
  return response.text();
}

function extract(home, detail) {
  const products = Array.from(home.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">\s*<img[^>]*data-src="([^"]+)"[^>]*alt="([^"]+)"/g),
    ([,path,image,title]) => ({ path, url:sourceUrl(path), image:sourceUrl(image), title:decode(title) }))
    .filter(product => product.url && product.image).slice(0, 12);
  const categories = Array.from(home.matchAll(/<a href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g),
    ([,url,title]) => ({ url:sourceUrl(url), title:decode(title) })).filter(category => category.url);
  const purchase = decode(detail.match(/href="(https:\/\/www\.sugargoo\.com\/#\/home\/productDetail\?[^"]+)"/)?.[1] ?? '');
  return { products, categories, purchase };
}

const css = `
*{box-sizing:border-box}body{margin:0;background:#f5f6f2;color:#172620;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,input:focus-visible,button:focus-visible{outline:3px solid #b95113;outline-offset:3px}
.wrap{width:min(1180px,calc(100% - 48px));margin:auto}header{background:#fff;border-bottom:1px solid #dce4db}.bar{display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:72px;flex-wrap:wrap;padding:12px 0}.brand{font-size:1.13rem;font-weight:800;display:flex;align-items:center;gap:9px}.brand img{display:block;width:143px;height:40px;object-fit:contain;object-position:left center}.nav,.actions{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.nav{font-weight:600}.button,button{display:inline-flex;align-items:center;justify-content:center;background:#225a43;color:white;border:0;border-radius:10px;padding:12px 17px;font:inherit;font-weight:700;cursor:pointer}.language{position:relative}.language summary{cursor:pointer;font-weight:650}.language div{position:absolute;right:0;top:32px;z-index:2;background:#fff;padding:10px 14px;border:1px solid #dce4db;border-radius:10px;min-width:145px}.language a{display:block;padding:6px}
.hero{margin:30px 0 36px;display:grid;grid-template-columns:1.7fr 1fr;align-items:stretch;background:#193c31;color:#fff;border-radius:22px;overflow:hidden}.intro{padding:clamp(24px,5vw,62px)}.eyebrow{color:#cde7a7;font-weight:650;margin:0 0 10px}h1{font-size:clamp(2.3rem,5.1vw,4.35rem);line-height:1.03;letter-spacing:-.055em;margin:0 0 16px}p{margin:0 0 14px}.intro>p:not(.eyebrow){color:#e1eee8;max-width:42ch}.hero-photo{display:flex;background:#dce3da;min-height:290px}.hero-photo img{width:100%;height:100%;object-fit:cover;max-height:440px}.search{display:flex;background:white;border-radius:11px;padding:5px;margin:24px 0 14px;max-width:550px}.search input{border:0;width:100%;min-width:0;padding:9px;font:inherit;border-radius:8px}.search button{flex-shrink:0}.empty-hero{grid-template-columns:1fr}
section{margin:34px 0 42px;scroll-margin:20px}.section-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;margin-bottom:16px}h2{font-size:clamp(1.5rem,3.2vw,2.15rem);margin:0;letter-spacing:-.035em}.categories{display:flex;flex-wrap:wrap;gap:9px}.categories a{background:#fff;border:1px solid #d6e0d7;border-radius:10px;font-weight:650;padding:10px 14px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.card{background:white;border:1px solid #dae3db;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:1.17;object-fit:cover;background:#edf0eb}.card-body{padding:14px}.card h3{margin:0 0 5px;font-size:1.04rem}.card-actions{display:flex;gap:5px 14px;flex-wrap:wrap;color:#225a43;font-weight:650;font-size:.91rem}.compact{max-width:760px;padding:30px 0 48px}.compact h1{font-size:clamp(2rem,5vw,3rem);line-height:1.13}.compact h2{font-size:1.2rem;margin:20px 0 4px}.compact>section{margin:18px 0}.compact p{max-width:70ch}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.editorial-card,.question,.guide-row{background:white;border:1px solid #dce4db;border-radius:10px;padding:12px 14px}.editorial-card,.guide-row{display:block;font-weight:650}.guide-row,.question{margin:7px 0}.question summary{font-weight:650;cursor:pointer}.question p{margin:8px 0 0}.pager{display:flex;gap:10px;margin:14px 0;align-items:center}.pager a{padding:5px 12px;border:1px solid #d6e0d7;border-radius:8px}.pager [aria-current]{background:#225a43;color:white}.sources{font-size:.9rem;margin-top:20px}.sources a{display:inline-block;margin:3px 13px 3px 0;text-decoration:underline}.language div{max-height:45vh;overflow:auto}.language a{white-space:nowrap}.site-link{color:#225a43;font-weight:650}.category-page .categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))}.category-page .categories a{padding:13px}.article p{margin-bottom:13px}footer{border-top:1px solid #d6e0d7;padding:24px 0 32px;color:#41574b}
@media(max-width:850px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.hero{grid-template-columns:1.55fr 1fr}}@media(max-width:620px){.wrap{width:calc(100% - 28px)}.bar,.nav,.actions{gap:10px}.bar{align-items:flex-start}.nav{order:3;width:100%}.bar .button{padding:7px 9px;font-size:.87rem}.hero{display:block;margin-top:18px}.hero-photo{display:none}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.card-body{padding:10px}.section-head{flex-wrap:wrap}.hero{margin-bottom:22px}.home-products .card:nth-child(n+3),.catalog-products .card:nth-child(n+9){display:none}.editorial-grid{grid-template-columns:1fr;gap:6px}.editorial-card{padding:8px 12px}.compact{padding:20px 0 30px}.bar .nav{font-size:.9rem}.brand img{width:112px;height:32px}.category-page .categories{gap:8px}.category-page .categories a{padding:11px}}
`;

const pages = ['', 'catalog', 'categories', 'faq', 'faq/2', 'faq/3', 'guides', 'guides/2',
  ...articles.map(([slug]) => 'guides/' + slug)];
const sitemap = () => '<?xml version="1.0" encoding="UTF-8"?>' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  Object.keys(languages).flatMap(lang => pages.map(page => '<url><loc>' + origin + route(lang,page) + '</loc></url>')).join('') +
  '</urlset>';

function render(lang, page, {products, categories, purchase}, env) {
  const [language,home,category,catalog,register,kicker,title,description,placeholder,search,browse,categoryTitle,latest,details,buy,unavailable,footer] = languages[lang];
  const [faq,guides,recentQuestions,recentGuides,allQuestions,allGuides,references,pageLabel,englishNotice] = editorialLabels[lang];
  const local = (path = '') => route(lang, path);
  const alternate = Object.entries(languages).map(([code, copy]) => `<a hreflang="${code}" lang="${code}" href="${route(code,page)}"${code === lang ? ' aria-current="page"' : ''}>${copy[0]} ${code.toUpperCase()}</a>`).join('');
  const menu = [[home,''],[category,'categories'],[catalog,'catalog'],[faq,'faq'],[guides,'guides']]
    .map(([label,path]) => `<a href="${local(path)}"${path === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const searchForm = `<form class="search" action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" required aria-label="${placeholder}" placeholder="${placeholder}"><button>${search}</button></form>`;
  const browseLink = `<a href="${main}/AllProducts/">${browse}</a>`;
  const categoryLinks = `<div class="categories">${categories.map(item => `<a href="${escape(item.url)}">${escape(item.title)}</a>`).join('') || browseLink}</div>`;
  const productCards = list => list.length ? `<div class="grid">${list.map(product => `<article class="card"><a href="${escape(product.url)}"><img loading="lazy" src="${escape(product.image)}" alt="${escape(product.title)}"></a><div class="card-body"><h3><a href="${escape(product.url)}">${escape(product.title)}</a></h3><div class="card-actions"><a href="${escape(product.url)}">${details}</a>${product.path === '/AllProducts/6667.html' && purchase ? `<a href="${escape(purchase)}">${buy}</a>` : ''}</div></div></article>`).join('')}</div>` : `<p>${unavailable}</p>`;
  const first = products[0];
  const alternateTags = Object.keys(languages).map(code => `<link rel="alternate" hreflang="${code}" href="${origin + route(code,page)}">`).join('');
  const verification = [['google-site-verification',env.GOOGLE_SITE_VERIFICATION],['msvalidate.01',env.BING_SITE_VERIFICATION]]
    .filter(([,token]) => token).map(([name,token]) => `<meta name="${name}" content="${escape(token)}">`).join('');
  const gaId = env.GA4_MEASUREMENT_ID;
  const analytics = /^G-[A-Z0-9]+$/.test(gaId ?? '') ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');</script>` : '';
  const notice = englishNotice ? `<p>${englishNotice}</p>` : '';
  const sourceLinks = urls => `<section class="sources"><h2>${references}</h2>${urls.map(([label,url]) => `<a href="${escape(url)}">${escape(label)}</a>`).join('')}</section>`;
  const numbered = (base,count,current) => `<nav class="pager" aria-label="${pageLabel}">${Array.from({length:count},(_,i) => `<a href="${local(i ? base + '/' + (i+1) : base)}" aria-label="${pageLabel} ${i+1}"${i === current ? ' aria-current="page"' : ''}>${i+1}</a>`).join('')}</nav>`;
  const article = articles.find(([slug]) => page === 'guides/' + slug);
  let pageTitle = title;
  let body;
  if (!page) {
    body = `<div class="hero ${first ? '' : 'empty-hero'}"><div class="intro"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p>${description}</p>${searchForm}<a href="${local('catalog')}">${browse}</a></div>${first ? `<a class="hero-photo" href="${escape(first.url)}"><img src="${escape(first.image)}" alt="${escape(first.title)}"></a>` : ''}</div>
    <section><div class="section-head"><h2>${categoryTitle}</h2><a class="site-link" href="${local('categories')}">${category}</a></div>${categoryLinks}</section>
    <section class="home-products"><div class="section-head"><h2>${latest}</h2><a class="site-link" href="${local('catalog')}">${browse}</a></div>${productCards(products.slice(0,4))}</section>
    <section><div class="section-head"><h2>${recentQuestions}</h2><a class="site-link" href="${local('faq')}">${allQuestions}</a></div><div class="editorial-grid" lang="en">${questions.slice(0,3).map(([question],i) => `<a class="editorial-card" href="${local('faq')}#question-${i+1}">${escape(question)}</a>`).join('')}</div></section>
    <section><div class="section-head"><h2>${recentGuides}</h2><a class="site-link" href="${local('guides')}">${allGuides}</a></div><div class="editorial-grid" lang="en">${articles.slice(0,3).map(([slug,name]) => `<a class="editorial-card" href="${local('guides/'+slug)}">${escape(name)}</a>`).join('')}</div></section>`;
  } else if (page === 'categories') {
    pageTitle = categoryTitle;
    body = `<div class="compact category-page"><h1>${categoryTitle}</h1>${categoryLinks}<p style="margin-top:16px">${browseLink}</p></div>`;
  } else if (page === 'catalog') {
    pageTitle = catalog;
    body = `<section class="catalog-products"><h1>${catalog}</h1>${searchForm}<div class="section-head"><h2>${latest}</h2>${browseLink}</div>${productCards(products)}</section>`;
  } else if (/^faq(?:\/[23])?$/.test(page)) {
    pageTitle = faq;
    const current = Number(page.split('/')[1] || 1)-1;
    const entries = questions.slice(current*8,current*8+8).map(([question,answer],i) => `<details class="question" name="faq" id="question-${current*8+i+1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p></details>`).join('');
    body = `<div class="compact"><h1>${faq}</h1>${notice}<div lang="en">${entries}</div>${numbered('faq',3,current)}${sourceLinks(Object.entries(faqSources))}</div><script>function openQuestion(){const id=location.hash.slice(1);if(/^question-[0-9]+$/.test(id)){const el=document.getElementById(id);if(el){el.open=true;el.scrollIntoView({block:'nearest'})}}}addEventListener('hashchange',openQuestion);openQuestion()</script>`;
  } else if (article) {
    const [,name,url,sections] = article;
    pageTitle = name;
    body = `<div class="compact article"><a class="site-link" href="${local('guides')}">${allGuides}</a><article lang="en"><h1>${escape(name)}</h1>${sections.map(([heading,paragraph]) => `<section><h2>${escape(heading)}</h2><p>${escape(paragraph)}</p></section>`).join('')}</article>${sourceLinks([[new URL(url).hostname,url]])}</div>`;
  } else {
    pageTitle = guides;
    const current = page === 'guides/2' ? 1 : 0;
    body = `<div class="compact"><h1>${guides}</h1>${notice}<div lang="en">${articles.slice(current*5,current*5+5).map(([slug,name,,sections]) => `<a class="guide-row" href="${local('guides/'+slug)}">${escape(name)}<span style="display:block;font-weight:400">${escape(sections[0][0])}</span></a>`).join('')}</div>${numbered('guides',2,current)}</div>`;
  }
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${origin+local(page)}">${alternateTags}<link rel="alternate" hreflang="x-default" href="${origin+route('en',page)}">${verification}${analytics}<meta name="description" content="${escape(pageTitle === title ? description : pageTitle + ' · ' + title)}"><link rel="icon" href="${sugargoo}favicon.ico" type="image/png"><title>${escape(pageTitle)}</title><style>${css}</style></head><body>
<header><div class="wrap bar"><a class="brand" href="${local()}" aria-label="${home}"><img src="${logo}" width="143" height="40" alt="Sugargoo"></a><nav class="nav">${menu}</nav><div class="actions"><details class="language"><summary>${language} ${lang.toUpperCase()}</summary><div>${alternate}</div></details><a class="button" href="${registration}">${register}</a></div></div></header>
<main class="wrap">${body}</main><footer><div class="wrap">${footer}</div></footer></body></html>`;
}

export default {
  async fetch(request, env = {}) {
    const { pathname } = new URL(request.url);
    if (pathname === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    if (pathname === '/sitemap.xml') return new Response(sitemap(), {headers:{'content-type':'application/xml; charset=utf-8'}});
    const parts = pathname.split('/').filter(Boolean);
    const lang = Object.hasOwn(languages, parts[0]) ? parts.shift() : 'en';
    const page = parts.join('/');
    if (!pages.includes(page)) {
      return new Response('Not found', {status:404});
    }
    const needsCatalog = !page || page === 'catalog' || page === 'categories';
    const [home, detail] = await Promise.all([
      needsCatalog ? readSource('/').catch(() => '') : '',
      needsCatalog && page !== 'categories' ? readSource('/AllProducts/6667.html').catch(() => '') : ''
    ]);
    return new Response(render(lang, page, extract(home, detail), env), {headers:{
      'content-type':'text/html; charset=utf-8'
    }});
  }
};
