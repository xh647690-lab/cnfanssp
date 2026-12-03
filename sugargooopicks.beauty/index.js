import { faq, guides } from './editorial.js';

const origin = 'https://sugargooopicks.beauty';
const main = 'https://www.cnfanssp.com';
const catalog = main + '/AllProducts/';
const languages = {
  en: ['English','Categories','Register','The Sugargoo spreadsheet','Browse the CNFansSP catalog and open the original product details.','Search products','Search','Browse categories','Latest products','Full catalog','View details','Catalog temporarily unavailable.','Independent catalog. Product data and images from CNFansSP.','Buy sample on Sugargoo'],
  zh: ['简体中文','分类','注册','Sugargoo 商品目录','浏览 CNFansSP 商品目录，并打开主站查看商品详情。','搜索商品','搜索','按分类浏览','最新商品','全部商品','查看详情','暂时无法读取商品目录。','独立商品目录。商品数据和图片来自 CNFansSP。','在 Sugargoo 查看示例商品'],
  es: ['Español','Categorías','Registrarse','Catálogo de Sugargoo','Explora el catálogo de CNFansSP y consulta las fichas originales.','Buscar productos','Buscar','Explorar categorías','Últimos productos','Catálogo completo','Ver detalles','Catálogo temporalmente no disponible.','Catálogo independiente. Datos e imágenes de CNFansSP.','Ver ejemplo en Sugargoo'],
  de: ['Deutsch','Kategorien','Registrieren','Der Sugargoo-Katalog','Durchsuche den CNFansSP-Katalog und öffne die Original-Produktseiten.','Produkte suchen','Suchen','Kategorien entdecken','Neueste Produkte','Alle Produkte','Details ansehen','Katalog vorübergehend nicht verfügbar.','Unabhängiger Katalog. Produktdaten und Bilder von CNFansSP.','Beispiel bei Sugargoo ansehen'],
  fr: ['Français','Catégories','Inscription','Le catalogue Sugargoo','Découvrez le catalogue CNFansSP et ouvrez les fiches originales.','Rechercher un produit','Rechercher','Explorer les catégories','Derniers produits','Catalogue complet','Voir la fiche','Catalogue temporairement indisponible.','Catalogue indépendant. Données et images de CNFansSP.','Voir un exemple sur Sugargoo']
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function mainUrl(path) {
  const url = new URL(path, main);
  if (url.origin !== main) throw new Error('Unexpected catalog origin');
  return escape(url.href);
}
function readCatalog(html) {
  const lists = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map(match => JSON.parse(match[1]));
  const products = lists.find(list => list['@type'] === 'ItemList').itemListElement.map(row => row.item);
  const categories = [...html.matchAll(/<a href="([^"]+)" class="category-item glass-card">[\s\S]*?<h3>([^<]+)<\/h3>/g)];
  return { products, categories };
}
const css = `
*{box-sizing:border-box}body{margin:0;background:#f5f7f2;color:#182921;font:16px system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button,select,input{font:inherit}header{background:#fff;border-bottom:1px solid #dee6da}nav,main,footer{max-width:1280px;margin:auto;padding-inline:clamp(18px,5vw,70px)}nav{min-height:74px;display:flex;align-items:center;gap:22px;flex-wrap:wrap;padding-block:12px}.brand{margin-right:auto;font-size:22px;font-weight:800;letter-spacing:-.7px}.brand span{color:#268348}.action,button{background:#c6ff76;color:#182921;border:0;padding:11px 16px;border-radius:9px;font-weight:750;cursor:pointer}select{padding:9px;border:1px solid #dce4d7;border-radius:8px;background:white}.hero{margin-top:26px;padding:clamp(22px,6vw,72px);background:linear-gradient(120deg,#102d23,#214b37);color:white;border-radius:22px}.hero h1{font-size:clamp(38px,7vw,86px);line-height:1;letter-spacing:-.055em;margin:0;max-width:13ch}.hero p{color:#dbeadc;margin:20px 0 26px}.search{display:flex;gap:8px;max-width:570px;background:white;padding:6px;border-radius:12px}.search input{flex:1;min-width:0;border:0;padding:10px;border-radius:6px}section{margin-block:32px}h2{font-size:clamp(24px,4vw,38px);letter-spacing:-.04em;margin:0 0 15px}.categories{display:flex;gap:8px;flex-wrap:wrap}.categories a{background:white;border:1px solid #dce4d7;border-radius:8px;padding:9px 13px}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px}.heading a,.sample{color:#26603b;font-weight:700}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.card{display:block;border:1px solid #dce4d7;border-radius:15px;overflow:hidden;background:white}.card img{width:100%;height:auto;aspect-ratio:1.18;display:block;object-fit:contain;background:#edf0eb}.info{display:grid;gap:7px;padding:13px}.price,.detail{color:#42634b}.detail{font-size:14px}footer{padding-block:22px;border-top:1px solid #dce4d7;color:#456052}@media(max-width:720px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}nav{gap:9px}.brand{font-size:18px}.hero{margin-top:14px}.categories a{padding:7px 9px}}
`;
const labels = {
  en: ['FAQ','Guides','Home','Official source','Read the guide','Previous','Next'],
  zh: ['常见问题','文章指南','首页','参考来源','阅读指南','上一页','下一页'],
  es: ['Preguntas frecuentes','Guías','Inicio','Fuente','Leer la guía','Anterior','Siguiente'],
  de: ['Häufige Fragen','Ratgeber','Startseite','Quelle','Ratgeber lesen','Zurück','Weiter'],
  fr: ['Questions fréquentes','Guides','Accueil','Source','Lire le guide','Précédent','Suivant']
};
const editorialCss = `
nav{gap:14px}.brand img{width:118px;height:auto;display:block}.resource{max-width:780px;margin:28px auto}.resource h1{font-size:clamp(32px,6vw,56px);line-height:1.05;letter-spacing:-.045em;margin:14px 0}.resource p{line-height:1.58}.resource h2{font-size:clamp(21px,4vw,27px);line-height:1.15;margin:0 0 7px}.resource section{margin:22px 0}.resource section p{margin:0}.resource summary{cursor:pointer;font-weight:700}.resource details,.guide-card{background:#fff;border:1px solid #dce4d7;border-radius:10px;padding:12px 15px;margin:8px 0}.guide-card{display:block}.guide-card p{margin:5px 0 0}.resource a:not(.guide-card),.editorial a{color:#26603b}.pager{display:flex;gap:18px;align-items:center;margin-top:14px}.editorial{display:grid;grid-template-columns:1fr 1fr;gap:18px}.editorial ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}.editorial li a{display:block;background:#fff;border:1px solid #dce4d7;border-radius:9px;padding:10px 13px}.editorial h2 a{color:inherit}@media(max-width:720px){nav{column-gap:10px;row-gap:8px;justify-content:space-between}nav a,nav select{font-size:14px}.brand{margin-right:0}.brand img{width:96px}.editorial{grid-template-columns:1fr}.action{padding:8px 10px}}
`;
function localizedPath(path, lang, query = {}) {
  return path + '?' + new URLSearchParams({lang, ...query});
}
function pagination(path, lang, current, count, previous, next) {
  const link = (page, label) => `<a href="${escape(localizedPath(path,lang,{page}))}">${label}</a>`;
  return `<div class="pager">${current > 1 ? link(current-1,previous) : ''}<span>${current} / ${count}</span>${current < count ? link(current+1,next) : ''}</div>`;
}
export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/,'') || '/';
    if (path === '/robots.txt') {
      return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`, {
        headers: {'Content-Type':'text/plain; charset=utf-8'}
      });
    }
    if (path === '/sitemap.xml') {
      const pages = ['/', '/faq', ...[2,3,4].map(page => '/faq?page=' + page),
        '/guides', '/guides?page=2', ...guides.map(([slug]) => '/guides/' + slug)];
      const entries = pages.map(page => `<url><loc>${origin}${page}</loc></url>`).join('');
      return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`, {
        headers: {'Content-Type':'application/xml; charset=utf-8'}
      });
    }
    const article = guides.find(([slug]) => path === '/guides/' + slug);
    const isHome = path === '/';
    const isFaq = path === '/faq';
    const isGuides = path === '/guides';
    if (!isHome && !isFaq && !isGuides && !article) return new Response('Not found', {status:404});
    const lang = Object.hasOwn(languages, url.searchParams.get('lang')) ? url.searchParams.get('lang') : 'en';
    const [, categoriesLabel, register, title, intro, placeholder, search, browse, latest, all, detail, unavailable, footer, sample] = languages[lang];
    const [faqLabel, guidesLabel, home, sourceLabel, readGuide, previous, next] = labels[lang];
    const href = (path, query) => escape(localizedPath(path, lang, query));
    const guideHref = guide => href('/guides/' + guide[0]);
    const count = isFaq ? 4 : 2;
    const inputPage = Number(url.searchParams.get('page'));
    const page = Number.isInteger(inputPage) ? Math.max(1,Math.min(count,inputPage)) : 1;
    const heading = article?.[1] ?? (isFaq ? faqLabel : isGuides ? guidesLabel : title);
    let cards = '';
    let categories = '';
    if (isHome) try {
      const response = await fetch(main + '/', {signal: AbortSignal.timeout(8000)});
      if (!response.ok) throw new Error('Catalog unavailable');
      const source = readCatalog(await response.text());
      categories = source.categories.map(([, link, label]) => `<a href="${mainUrl(link)}">${escape(label)}</a>`).join('');
      cards = source.products.slice(0, 12).map(product => {
        const price = Number(product.offers?.price);
        const currency = product.offers?.priceCurrency;
        const amount = Number.isFinite(price) && /^[A-Z]{3}$/.test(currency) ? new Intl.NumberFormat(lang,{style:'currency',currency}).format(price) : '';
        return `<a class="card" href="${mainUrl(product.url)}"><img src="${mainUrl(product.image)}" alt="${escape(product.name)}" loading="lazy"><span class="info"><strong>${escape(product.name)}</strong><span class="price">${escape(amount)}</span><span class="detail">${detail}</span></span></a>`;
      }).join('');
    } catch (error) {
      console.error(error.message);
    }
    const buy = 'https://www.sugargoo.com/#/home/productDetail?productLink=' + encodeURIComponent('https://weidian.com/item.html?itemID=7632511460');
    const newest = (items, render) => items.slice(-3).reverse().map(render).join('');
    const homeContent = `<section class="hero"><h1>${title}</h1><p>${intro}</p><form class="search" action="${main}/search.html"><input type="hidden" name="channelid" value="2"><input name="keywords" type="search" placeholder="${placeholder}" aria-label="${placeholder}" required><button>${search}</button></form></section>
    <section id="categories"><h2>${browse}</h2><div class="categories">${categories || `<a href="${catalog}">${all}</a>`}</div></section>
    <section><div class="heading"><h2>${latest}</h2><a href="${catalog}">${all}</a></div>${cards ? `<div class="grid">${cards}</div>` : `<p>${unavailable}</p>`}</section>
    <section><a class="sample" href="${buy}">${sample} · Jersey-60</a></section>
    <section class="editorial"><div><h2><a href="${href('/faq')}">${faqLabel}</a></h2><ul lang="en">${newest(faq,(entry,index) => `<li><a href="${href('/faq',{page:4})}#faq-${24-index}">${entry[0]}</a></li>`)}</ul></div>
    <div><h2><a href="${href('/guides')}">${guidesLabel}</a></h2><ul lang="en">${newest(guides, guide => `<li><a href="${guideHref(guide)}">${guide[1]}</a></li>`)}</ul></div></section>`;

    let content = homeContent;
    if (isFaq) {
      const start = (page-1)*6;
      const items = faq.slice(start,start+6).map(([question, answer, guide], index) => {
        const id = start+index+1;
        return `<details id="faq-${id}"><summary>${question}</summary><p>${answer}</p><a lang="${lang}" href="${guideHref(guides[guide])}">${readGuide}</a></details>`;
      }).join('');
      content = `<div class="resource"><h1>${faqLabel}</h1><div lang="en">${items}</div>${pagination(path,lang,page,count,previous,next)}</div><script>const question=document.getElementById(location.hash.slice(1));if(question instanceof HTMLDetailsElement){question.open=true;question.scrollIntoView()}</script>`;
    }
    if (isGuides) {
      const ordered = [...guides].reverse();
      const items = ordered.slice((page-1)*5,page*5).map(guide => `<a class="guide-card" href="${guideHref(guide)}"><strong>${guide[1]}</strong><p>${guide[2]}</p></a>`).join('');
      content = `<div class="resource"><h1>${guidesLabel}</h1><div lang="en">${items}</div>${pagination(path,lang,page,count,previous,next)}</div>`;
    }
    if (article) {
      const [, articleTitle, intro, source, sections] = article;
      const body = sections.map(([section, paragraph]) => `<section><h2>${section}</h2><p>${paragraph}</p></section>`).join('');
      content = `<article class="resource"><a href="${href('/guides')}">${guidesLabel}</a><div lang="en"><h1>${articleTitle}</h1><p>${intro}</p>${body}</div><a href="${escape(source)}">${sourceLabel}</a></article>`;
    }
    const canonical = new URL(path, origin);
    if ((isFaq || isGuides) && page > 1) canonical.searchParams.set('page',page);
    if (isHome && lang !== 'en') canonical.searchParams.set('lang',lang);
    const localized = isHome ? Object.keys(languages).map(code => `<link rel="alternate" hreflang="${code}" href="${origin}${code === 'en' ? '/' : href('/',{lang:code})}">`).join('') : '';
    const measurement = env.GA4_MEASUREMENT_ID;
    const analytics = url.hostname === 'sugargooopicks.beauty' && /^G-[A-Z0-9]+$/.test(measurement ?? '')
      ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurement}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurement}');</script>` : '';
    const languageOptions = Object.entries(languages).map(([code,[label]]) => `<option value="${code}" ${code===lang?'selected':''}>${label} ${code.toUpperCase()}</option>`).join('');
    return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${escape(canonical.href)}">${localized}${analytics}<meta name="description" content="${escape(article?.[2] ?? intro)}"><title>${heading}</title><link rel="icon" href="https://www.sugargoo.com/favicon.ico"><style>${css}${editorialCss}</style></head>
    <body><header><nav aria-label="Navigation"><a class="brand" href="${href('/')}"><img src="https://www.sugargoo.com/assets/logo-2-black-59f3c1ae.png" alt="Sugargoo"></a><a href="${href('/')}">${home}</a><a href="${href('/')}#categories">${categoriesLabel}</a><a href="${href('/faq')}">${faqLabel}</a><a href="${href('/guides')}">${guidesLabel}</a><form action="${path}">${isFaq || isGuides ? `<input type="hidden" name="page" value="${page}">` : ''}<select aria-label="Language" name="lang" onchange="this.form.submit()">${languageOptions}</select><noscript><button>OK</button></noscript></form><a class="action" href="https://www.sugargoo.com/">${register}</a></nav></header><main>${content}</main><footer>${footer}</footer></body></html>`, {headers:{'Content-Type':'text/html; charset=utf-8'}});
  }
};
