const productionOrigin = 'https://kakobuyfindsguide.mom';
const source = 'https://www.cnfanssp.com';
const featuredPath = '/AllProducts/6667.html';
const text = {
  en: ['Catalog','Categories','Sign up','Kakobuy\\nSpreadsheet','Browse products from CNFansSP and open listings in Kakobuy.','Search products','Search','Browse catalog','Featured listing','View details','Buy on Kakobuy','Browse by category','Recently added','All products','The catalog is temporarily unavailable.','Open CNFansSP'],
  zh: ['商品目录','分类','注册','Kakobuy\\n选品表','浏览 CNFansSP 商品，在 Kakobuy 打开购买链接。','搜索商品','搜索','浏览商品','精选商品','查看详情','在 Kakobuy 购买','按分类浏览','最新上架','全部商品','暂时无法加载商品目录。','打开 CNFansSP'],
  es: ['Catálogo','Categorías','Registrarse','Catálogo de\\nKakobuy','Explora productos de CNFansSP y abre las fichas en Kakobuy.','Buscar productos','Buscar','Explorar catálogo','Producto destacado','Ver detalles','Comprar en Kakobuy','Explorar por categoría','Añadidos recientemente','Todos los productos','El catálogo no está disponible temporalmente.','Abrir CNFansSP'],
  fr: ['Catalogue','Catégories','Inscription','Catalogue\\nKakobuy','Parcourez les produits de CNFansSP et ouvrez les fiches dans Kakobuy.','Rechercher des produits','Rechercher','Voir le catalogue','Produit en vedette','Voir la fiche','Acheter sur Kakobuy','Parcourir par catégorie','Ajouts récents','Tous les produits','Le catalogue est temporairement indisponible.','Ouvrir CNFansSP']
};
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

async function upstream(path) {
  const result = await fetch(source + path, {headers: {accept: 'text/html'}, signal: AbortSignal.timeout(9500)});
  if (!result.ok) throw new Error('Catalog HTTP ' + result.status);
  return result.text();
}

function readCatalog(html) {
  const lists = html.matchAll(/<script\s+type="application\/ld\+json"\s*>([\s\S]*?)<\/script>/gi);
  let products = [];
  for (const [, block] of lists) {
    let data;
    try { data = JSON.parse(block); } catch { continue; }
    if (data['@type'] !== 'ItemList') continue;
    products = (data.itemListElement ?? []).map(entry => ({...entry.item, url: entry.item?.url || entry.url || entry.item?.offers?.url})).filter(item =>
      typeof item?.name === 'string' && /^\/AllProducts\/\d+\.html$/.test(item.url) &&
      /^\/uploads\/[\w./-]+$/.test(item.image) && /^\d+(\.\d+)?$/.test(item.offers?.price));
    if (products.length) break;
  }
  const categories = [...html.matchAll(/href="https:\/\/www\.cnfanssp\.com(\/[\w/-]+\/)"\s+class="category-item[^"]*"[^>]*>[\s\S]*?<h3>([^<]+)<\/h3>/gi)];
  const catalogueCategories = [...html.matchAll(/onclick="window.location.href='(\/[\w/-]+\/)'"[^>]*>\s*<span class="btn-text">([^<]+)/gi)]
    .map(([, path, name]) => ['', path, name]);
  return {products, categories: catalogueCategories.length ? catalogueCategories.filter(([, path]) => path !== '/AllProducts/') : categories};
}

function readFeatured(html) {
  const name = html.match(/<h1 class="product-title">([^<]+)<\/h1>/i)?.[1];
  const image = html.match(/property="og:image" content="(\/uploads\/[\w./-]+)"/i)?.[1];
  const price = html.match(/class="product-price">(\d+(?:\.\d+)?)</i)?.[1];
  if (!name || !image || !price) return null;
  return {name, image, url: featuredPath, offers: {price}};
}

function readPurchase(html) {
  const original = html.match(/href="(https:\/\/weidian\.com\/item\.html\?itemID=7632511460)(?:&[^"]*)?"/i)?.[1];
  const href = html.match(/href="(https:\/\/(?:www\.)?kakobuy\.com\/item\/details\?[^"]+)"/i)?.[1];
  if (!href) {
    if (!original) return null;
    const url = new URL('https://www.kakobuy.com/item/details');
    url.searchParams.set('url', original);
    return url;
  }
  const url = new URL(href.replaceAll('&amp;', '&'));
  return url.searchParams.get('url')?.match(/^https:\/\/weidian\.com\/item\.html\?itemID=7632511460$/) ? url : null;
}

const css = `
:root{color:#172218;background:#f5f7f4;font:16px/1.5 system-ui,sans-serif;--line:#dce4db;--green:#17612b}
*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline;text-underline-offset:.2em}a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #12822b;outline-offset:3px}button,input{font:inherit}
.wrap{width:min(1190px,calc(100% - 56px));margin:auto}header,footer{background:white;border-block-end:1px solid var(--line)}.nav{height:70px;display:flex;gap:20px;align-items:center}.brand{margin-right:auto}.brand img{width:148px;height:auto;display:block}
.page-nav{display:flex;flex-wrap:wrap;gap:5px 24px;padding:0 0 13px;font-size:.91rem;font-weight:650}.page-nav a[aria-current]{color:var(--green);text-decoration:underline;text-underline-offset:4px}
.button,button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:8px 16px;border:1px solid transparent;border-radius:9px;background:var(--green);color:white;font-weight:700;cursor:pointer}.outline{background:white;color:var(--green);border-color:var(--line)}
.language{position:relative}.language summary{font-weight:650;cursor:pointer;white-space:nowrap}.languages{position:absolute;z-index:3;right:0;top:calc(100% + 10px);display:grid;grid-template-columns:repeat(2,minmax(115px,1fr));max-height:min(55vh,420px);overflow:auto;padding:8px;background:white;border:1px solid var(--line);border-radius:9px;box-shadow:0 12px 25px #1b301822}.languages a{padding:7px 9px}.languages [aria-current]{font-weight:bold;background:#eef7ea;border-radius:6px}.languages small{color:#4a6250}
.hero{margin-top:24px;display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,1fr);background:linear-gradient(110deg,#e1f3db,#f2f8e9);border:1px solid #d2e6cb;border-radius:20px;overflow:hidden}.lead-only{grid-template-columns:1fr}.lead{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:clamp(22px,5vw,66px)}
h1,h2{margin:0;letter-spacing:-.045em;line-height:1.08}h1{font-size:clamp(2.6rem,5.3vw,5rem)}h2{font-size:clamp(1.5rem,3vw,2.35rem)}p{color:#435447}.lead p{margin:12px 0 18px;max-width:46ch}.catalog{margin-top:13px;color:var(--green);font-weight:700;text-decoration:underline;text-underline-offset:3px}
.search{display:flex;gap:5px;padding:5px;width:min(100%,530px);border:1px solid #a3caa1;border-radius:12px;background:white}.search input{width:100%;min-width:0;border:0;padding:0 9px;background:transparent}.search button{flex:none;max-width:49%;font-size:.88rem}
.feature{display:flex;align-items:center;justify-content:center;padding:22px}.feature article{width:min(100%,365px);background:white;border:1px solid var(--line);border-radius:13px;overflow:hidden}.feature img{display:block;width:100%;height:195px;object-fit:contain;background:#f0f4ef}.feature .info{padding:11px 14px}.feature small,.price,.head>a,.source-link{color:var(--green)}.line,.links{display:flex;align-items:center;gap:7px}.line{justify-content:space-between}.line h3{margin:4px 0 8px}.links{flex-wrap:wrap}.links a{font-size:.82rem}
section{margin:35px 0}.head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin-bottom:12px}.head>a{font-size:.86rem;font-weight:700;text-align:right}.chips{display:flex;flex-wrap:wrap;gap:7px}.chips a,.editorial-list>a,.editorial-list>details{background:white;border:1px solid var(--line);border-radius:9px;padding:9px 13px}.chips a{font-size:.9rem}.category-page{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:11px}.card{background:white;border:1px solid var(--line);border-radius:10px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:1.55;object-fit:contain;background:#edf2ec}.card .info{padding:8px 10px}.card h3{font-size:.91rem;margin:0;overflow-wrap:anywhere}.card small{color:#4b5d4d}
.inner{margin:25px auto 34px}.inner h1{font-size:clamp(2rem,4vw,3.5rem)}.inner .search{margin-bottom:12px}.editorial-home{display:grid;grid-template-columns:1fr 1fr;gap:14px}.editorial-home h2{font-size:1.45rem}.editorial-list{display:grid;gap:6px}.editorial-list>a{display:grid;gap:2px}.editorial-list span{font-size:.86rem;color:#435447}.editorial-list summary{cursor:pointer;font-weight:650}.editorial-list details p{margin:7px 0 4px}.article{max-width:760px}.article h1{margin:8px 0}.article h2{font-size:1.35rem}.article section{margin:17px 0}.article p{margin:7px 0 12px}.source-link{text-decoration:underline;text-underline-offset:3px}.sources{display:flex;flex-wrap:wrap;gap:8px 13px;font-size:.88rem}
footer{padding:16px 0;border-block-start:1px solid var(--line);font-size:.88rem}
@media(max-width:760px){
.wrap{width:calc(100% - 24px)}.nav{height:60px;gap:10px}.brand img{width:117px}.nav .button{padding:6px 10px;font-size:.86rem}.page-nav{gap:5px 12px;padding-bottom:9px}.languages{position:fixed;top:59px;right:12px;left:12px;grid-template-columns:repeat(2,minmax(0,1fr))}
.hero{grid-template-columns:1fr;margin-top:13px;border-radius:14px}.lead{padding:19px 15px}.lead h1{font-size:clamp(1.95rem,9vw,3rem)}.lead p{margin:8px 0 12px}.feature{padding:0 12px 12px}.feature article{width:100%;display:grid;grid-template-columns:minmax(84px,32%) 1fr}.feature img{height:100%;min-height:121px}.feature .info{padding:7px 8px}.links a{padding:5px 7px;min-height:36px}.feature h3{font-size:1rem}.line{flex-wrap:wrap}.catalog{margin-top:8px}
section{margin:20px 0}.grid,.category-page{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.editorial-home{grid-template-columns:1fr}.editorial-home .editorial-list span{display:none}.editorial-list>a,.editorial-list>details{padding:8px 10px}.article section{margin:14px 0}
}
`;

const routes = ['', 'spreadsheet/', 'categories/', 'faq/', 'guides/'];
const contentLocale = lang => lang === 'zh' ? 'zh' : 'en';
const local = (lang, path = '') => '/' + (lang === 'en' ? '' : lang + '/') + path;

function linkToSource(key) {
  const [name, href] = editorialSources[key];
  return '<a class="source-link" href="' + esc(href) + '">' + esc(name) + '</a>';
}

function faqCards(lang, limit, answers = false) {
  const contentLang = contentLocale(lang);
  const index = contentLang === 'zh' ? 3 : 1;
  return '<div class="editorial-list" lang="' + contentLang + '">' + faqs.slice(0, limit).map(faq =>
    answers
      ? `<details id="${faq[0]}"><summary>${esc(faq[index])}</summary><p>${esc(faq[index + 1])}</p>${linkToSource(faq[5])}</details>`
      : `<a href="${local(lang, 'faq/')}#${faq[0]}">${esc(faq[index])}</a>`
  ).join('') + '</div>';
}

function guideCards(lang, limit) {
  const contentLang = contentLocale(lang);
  return '<div class="editorial-list" lang="' + contentLang + '">' + guides.slice(0, limit).map(guide => {
    const [title, intro] = guide[contentLang];
    return `<a href="${local(lang, 'guides/' + guide.slug + '/')}"><strong>${esc(title)}</strong><span>${esc(intro)}</span></a>`;
  }).join('') + '</div>';
}

function render(url, lang, path, products, categories, purchase, measurementId) {
  const words = localeRows[lang];
  const [, home, catalog, category, faq, defaultGuideLabel, signup, language, , intro, search, submit, , browse, , , latestFaq, latestGuide] = words;
  const fallback = text[lang] || text.en;
  const guideLabel = lang === 'en' ? 'SEO Articles' : lang === 'zh' ? 'SEO 文章' : defaultGuideLabel;
  const title = lang === 'en' ? 'KakoBuy Spreadsheet' : lang === 'zh' ? 'KakoBuy 选品表' : 'KakoBuy · ' + catalog;
  const contentLang = contentLocale(lang);
  const guide = guides.find(entry => path === 'guides/' + entry.slug + '/');
  const details = words[12] || fallback[9];
  const head = (heading, link, label, level = 'h2') =>
    `<div class="head"><${level}>${esc(heading)}</${level}>${link ? `<a href="${esc(link)}">${esc(label)}</a>` : ''}</div>`;
  const item = products.find(product => product.url === featuredPath);
  const itemHref = product => esc(source + product.url);
  const image = (product, eager = false) => `<img src="${esc(source + product.image)}" alt="${esc(product.name)}" loading="${eager ? 'eager' : 'lazy'}" referrerpolicy="no-referrer">`;
  const price = product => {
    const currency = product.offers.priceCurrency;
    return esc(/^[A-Z]{3}$/.test(currency) ? currency + ' ' + product.offers.price : product.offers.price);
  };
  const searchForm = `<form class="search" action="${source}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" aria-label="${esc(search)}" placeholder="${esc(search)}" required><button>${esc(submit)}</button></form>`;
  const categoryEntries = categories.map(([, href, name]) => {
    const labels = categoryLabels[lang] || categoryLabels.en;
    const label = labels[categoryOrder.indexOf(href.toLowerCase())] || name;
    return `<a href="${esc(source + href)}">${esc(label)}</a>`;
  }).join('');
  const items = count => products.slice(0, count).map(product =>
    `<a class="card" href="${itemHref(product)}">${image(product)}<div class="info"><h3>${esc(product.name)}</h3><small>${price(product)}</small></div></a>`
  ).join('');
  const showItems = count => products.length ? `<div class="grid">${items(count)}</div>`
    : `<p role="status">${esc(fallback[14])} <a class="source-link" href="${source}/AllProducts/">${esc(browse || fallback[15])}</a></p>`;
  const allProducts = source + '/AllProducts/';
  let pageTitle = title;
  let pageDescription = intro;
  let main;
  if (!path) {
    const featured = item ? `<article><a href="${itemHref(item)}">${image(item, true)}</a><div class="info">
      <small>${esc(words[14] || fallback[8])}</small><div class="line"><h3>${esc(item.name)}</h3><span class="price">${price(item)}</span></div>
      <div class="links"><a class="button outline" href="${itemHref(item)}">${esc(details)}</a>
      ${purchase ? `<a class="button" href="${esc(purchase)}" rel="sponsored">${esc(({ en: "Buy on KakoBuy", zh: "在 KakoBuy 购买", de: "Bei KakoBuy kaufen", es: "Comprar en KakoBuy", fr: "Acheter sur KakoBuy" })[lang] || "KakoBuy")}</a>` : ''}</div></div></article>` : '';
    main = `<div class="hero${featured ? '' : ' lead-only'}"><div class="lead"><h1>${esc(title)}</h1><p>${esc(intro)}</p>${searchForm}<a class="catalog" href="${local(lang, 'spreadsheet/')}">${esc(catalog)}</a></div>
      ${featured ? '<div class="feature">' + featured + '</div>' : ''}</div>
      ${categoryEntries ? `<section>${head(category, local(lang, 'categories/'), category)}<div class="chips">${categoryEntries}</div></section>` : ''}
      <section>${head(catalog, allProducts, browse || fallback[13])}${showItems(4)}</section>
      <section class="editorial-home"><div>${head(latestFaq || faq, local(lang, 'faq/'), faq)}${faqCards(lang, 3)}</div>
      <div>${head(latestGuide || guideLabel, local(lang, 'guides/'), guideLabel)}${guideCards(lang, 3)}</div></section>`;
  } else if (path === 'spreadsheet/') {
    pageTitle = catalog;
    main = `<section class="inner">${head(catalog, allProducts, browse || fallback[13], 'h1')}${searchForm}${showItems(10)}</section>`;
  } else if (path === 'categories/') {
    pageTitle = category;
    main = `<section class="inner">${head(category, allProducts, browse || fallback[13], 'h1')}${categoryEntries ? '<div class="chips category-page">' + categoryEntries + '</div>' : showItems(0)}</section>`;
  } else if (path === 'faq/') {
    pageTitle = faq;
    main = `<section class="inner article">${head(faq, '', '', 'h1')}${faqCards(lang, faqs.length, true)}</section>`;
  } else if (path === 'guides/') {
    pageTitle = guideLabel;
    main = `<section class="inner article">${head(guideLabel, '', '', 'h1')}${guideCards(lang, guides.length)}</section>`;
  } else if (guide) {
    const [heading, description, ...sections] = guide[contentLang];
    pageTitle = heading;
    pageDescription = description;
    main = `<article class="inner article" lang="${contentLang}"><a class="source-link" href="${local(lang, 'guides/')}">${esc(guideLabel)}</a>
      <h1>${esc(heading)}</h1><p>${esc(description)}</p>${sections.map(([subheading, paragraph]) =>
        `<section><h2>${esc(subheading)}</h2><p>${esc(paragraph)}</p></section>`).join('')}
      <div class="sources">${guide.sources.map(linkToSource).join('')}</div></article>`;
  } else {
    return new Response('Not found', {status:404});
  }
  const nav = [home, catalog, category, faq, guideLabel].map((label, index) =>
    `<a href="${local(lang, routes[index])}"${path === routes[index] ? ' aria-current="page"' : ''}>${esc(label)}</a>`
  ).join('');
  const languages = Object.entries(localeRows).map(([code, row]) =>
    `<a href="${local(code, path)}${esc(url.hash)}" lang="${code}"${code === lang ? ' aria-current="page"' : ''}>${esc(row[0])} <small>${code.toUpperCase()}</small></a>`
  ).join('');
  const alternates = Object.keys(localeRows).map(code =>
    `<link rel="alternate" hreflang="${code === 'zh' ? 'zh-Hans' : code}" href="${esc(new URL(local(code, path), url))}">`
  ).join('');
  const production = url.origin === productionOrigin;
  const analytics = production && /^G-[A-Z0-9]+$/.test(measurementId || '')
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script>`
    : '';
  return new Response(`<!doctype html><html lang="${lang === 'zh' ? 'zh-Hans' : lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  ${production ? '<meta name="msvalidate.01" content="A966D427AFCEEEC4068828D9F541400A">' : ''}
  <meta name="robots" content="${production ? 'index,follow' : 'noindex'}"><link rel="canonical" href="${esc(productionOrigin + local(lang, path))}">${analytics}<meta name="description" content="${esc(pageDescription)}"><title>${esc(pageTitle)} | Kakobuy Catalogue</title>
  <link rel="icon" href="/favicon.ico"><link rel="alternate" hreflang="x-default" href="${esc(new URL(local('en', path), url))}">${alternates}<style>${css}</style></head>
  <body><header><nav class="wrap nav"><a class="brand" href="${local(lang)}"><img src="/kakobuy-logo.png" width="642" height="162" alt="Kakobuy"></a>
  <details class="language"><summary aria-label="${esc(language)}">${esc(words[0])}</summary><div class="languages">${languages}</div></details>
  <a class="button" href="https://www.kakobuy.com/register">${esc(signup)}</a></nav><nav class="wrap page-nav" aria-label="${esc(home)}">${nav}</nav></header>
  <main class="wrap">${main}</main><footer><div class="wrap"><a href="${source}/">CNFansSP</a></div></footer>
  <script>function openQuestion(){const question=document.getElementById(location.hash.slice(1));if(question?.matches('details'))question.open=true}openQuestion();addEventListener('hashchange',openQuestion);</script></body></html>`, {
    headers: {'Content-Type':'text/html; charset=utf-8', ...(!production ? {'X-Robots-Tag': 'noindex'} : {}), 'Cache-Control': products.length ? 'public, max-age=60' : 'no-store'}
  });
}

const categoryOrder = ['/shoes/', '/hoodies-sweaters/', '/t-shirts/', '/jackets/', '/pants-shorts/', '/headwear/', '/accessories/', '/short-sets/', '/electronics/', '/other-stuff/', '/jersey/'];

function asset(encoded, type) {
  return new Response(Uint8Array.from(atob(encoded), letter => letter.charCodeAt(0)), {
    headers: {'Content-Type': type, 'Cache-Control': 'public, max-age=86400'}
  });
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      const body = url.origin === productionOrigin
        ? 'User-agent: *\nAllow: /\nSitemap: ' + productionOrigin + '/sitemap.xml\n'
        : 'User-agent: *\nDisallow: /\n';
      return new Response(body, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      const pages = [...routes, ...guides.map(guide => 'guides/' + guide.slug + '/')];
      const urls = Object.keys(localeRows).flatMap(lang => pages.map(path =>
        '<url><loc>' + esc(productionOrigin + local(lang, path)) + '</loc></url>'
      ));
      return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
        headers: {'Content-Type': 'application/xml; charset=utf-8'}
      });
    }
    if (url.pathname === '/favicon.ico') return asset(favicon, 'image/x-icon');
    if (url.pathname === '/kakobuy-logo.png') return asset(logo, 'image/png');
    const parts = url.pathname.split('/').filter(Boolean);
    const lang = Object.hasOwn(localeRows, parts[0]) ? parts.shift() : 'en';
    const path = parts.length ? parts.join('/') + '/' : '';
    if (url.pathname !== local(lang, path)) return Response.redirect(new URL(local(lang, path), url), 302);

    let products = [];
    let categories = [];
    let purchase = null;
    if (['', 'spreadsheet/', 'categories/'].includes(path)) {
      const [home, catalog, detail] = await Promise.allSettled([
        upstream('/'), upstream('/AllProducts/'), !path ? upstream(featuredPath) : Promise.resolve(null)
      ]);
      const homepage = home.status === 'fulfilled' ? readCatalog(home.value) : {products: [], categories: []};
      const listing = catalog.status === 'fulfilled' ? readCatalog(catalog.value) : {products: [], categories: []};
      products = path === '' && homepage.products.length ? homepage.products : listing.products;
      if (!products.length) products = homepage.products;
      categories = listing.categories.length ? listing.categories : homepage.categories;
      if (detail.status === 'fulfilled' && detail.value) {
        purchase = readPurchase(detail.value);
        const featured = readFeatured(detail.value);
        if (featured && !products.some(item => item.url === featuredPath)) products = [featured, ...products];
      }
    }
    return render(url, lang, path, products, categories, purchase, env.GA4_MEASUREMENT_ID ?? 'G-R1D29ZT9CR');
  }
};
