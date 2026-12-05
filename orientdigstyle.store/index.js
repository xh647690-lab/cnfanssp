import { logo, icon } from './brand.js';
import { faqs, guides } from './editorial.js';
import { more, editorialNames } from './languages.js';
import { editorialTranslations } from './editorial-translations.js';

const site = 'https://orientdigstyle.store';
const origin = 'https://www.cnfanssp.com';
const catalog = origin + '/AllProducts/';
const sample = origin + '/AllProducts/6667.html';
const signup = 'https://orientdig.com/register';
const labels = {
 ...more,
 en:['English','Catalog','Categories','Create account','Find your next pick.','Browse CNFansSP listings and open the original product details before buying through OrientDig.','Search products','Search','Browse all products','Featured listing','View details','Buy on OrientDig','Explore by category','From the catalog','Catalog temporarily unavailable.','Language','Shoes|Sweatshirts|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Short sets|Electronics|Other|Jerseys'],
 'zh-CN':['简体中文','商品目录','商品分类','注册账号','发现下一件心仪好物','浏览 CNFansSP 商品，查看原始详情，再通过 OrientDig 购买。','搜索商品','搜索','浏览全部商品','精选商品','查看详情','通过 OrientDig 购买','按分类浏览','主站商品','商品暂时无法加载。','语言','鞋履|卫衣|T 恤|外套|裤装|帽饰|配件|运动套装|电子产品|其他|球衣'],
 es:['Español','Catálogo','Categorías','Crear cuenta','Encuentra tu próxima compra.','Explora CNFansSP y consulta los detalles originales antes de comprar con OrientDig.','Buscar productos','Buscar','Ver todos los productos','Producto destacado','Ver detalles','Comprar con OrientDig','Explorar por categoría','Del catálogo','Catálogo temporalmente no disponible.','Idioma','Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones|Gorras|Accesorios|Conjuntos cortos|Electrónica|Otros|Camisetas deportivas'],
 de:['Deutsch','Katalog','Kategorien','Konto erstellen','Entdecke deinen nächsten Fund.','Stöbere bei CNFansSP und prüfe die Produktdetails vor dem Kauf über OrientDig.','Produkte suchen','Suchen','Alle Produkte ansehen','Empfohlener Artikel','Details ansehen','Über OrientDig kaufen','Nach Kategorie stöbern','Aus dem Katalog','Katalog vorübergehend nicht verfügbar.','Sprache','Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen|Kopfbedeckungen|Accessoires|Kurze Sets|Elektronik|Sonstiges|Trikots'],
 fr:['Français','Catalogue','Catégories','Créer un compte','Trouvez votre prochaine trouvaille.','Parcourez CNFansSP et consultez la fiche originale avant d’acheter via OrientDig.','Rechercher des produits','Rechercher','Voir tous les produits','Produit à la une','Voir la fiche','Acheter via OrientDig','Explorer par catégorie','Dans le catalogue','Catalogue temporairement indisponible.','Langue','Chaussures|Sweats|T-shirts|Vestes|Pantalons|Casquettes|Accessoires|Ensembles courts|Électronique|Autres|Maillots'],
 it:['Italiano','Catalogo','Categorie','Crea un account','Scopri il tuo prossimo acquisto.','Sfoglia CNFansSP e controlla la scheda originale prima di acquistare con OrientDig.','Cerca prodotti','Cerca','Vedi tutti i prodotti','Prodotto in evidenza','Vedi i dettagli','Acquista con OrientDig','Esplora per categoria','Dal catalogo','Catalogo temporaneamente non disponibile.','Lingua','Scarpe|Felpe|Magliette|Giacche|Pantaloni|Cappelli|Accessori|Completi corti|Elettronica|Altro|Maglie sportive'],
 pt:['Português','Catálogo','Categorias','Criar conta','Descubra a sua próxima escolha.','Explore o CNFansSP e consulte os detalhes originais antes de comprar com a OrientDig.','Pesquisar produtos','Pesquisar','Ver todos os produtos','Produto em destaque','Ver detalhes','Comprar na OrientDig','Explorar por categoria','Do catálogo','Catálogo indisponível no momento.','Idioma','Calçado|Camisolas|Camisetas|Casacos|Calças|Chapéus|Acessórios|Conjuntos curtos|Eletrónica|Outros|Camisetas desportivas'],
 nl:['Nederlands','Catalogus','Categorieën','Account maken','Ontdek je volgende vondst.','Bekijk CNFansSP en lees de originele productinformatie voordat je via OrientDig koopt.','Producten zoeken','Zoeken','Alle producten bekijken','Uitgelicht product','Bekijk details','Kopen via OrientDig','Verken per categorie','Uit de catalogus','Catalogus tijdelijk niet beschikbaar.','Taal','Schoenen|Sweaters|T-shirts|Jassen|Broeken|Hoofddeksels|Accessoires|Korte sets|Elektronica|Overig|Sportshirts'],
 pl:['Polski','Katalog','Kategorie','Załóż konto','Znajdź coś dla siebie.','Przeglądaj CNFansSP i sprawdź szczegóły przed zakupem przez OrientDig.','Szukaj produktów','Szukaj','Zobacz wszystkie produkty','Polecany produkt','Zobacz szczegóły','Kup przez OrientDig','Przeglądaj kategorie','Z katalogu','Katalog chwilowo niedostępny.','Język','Buty|Bluzy|Koszulki|Kurtki|Spodnie|Nakrycia głowy|Akcesoria|Krótkie zestawy|Elektronika|Inne|Koszulki sportowe']
};
const categoryPaths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'];
const languageOrder = 'en zh-CN de es fr it pl pt ro sv nl da fi el cs hu bg sk hr sl lt lv et ga mt'.split(' ');
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const plain = value => (value ?? '').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;|&apos;/g,"'").trim();
const image = path => /^\/uploads\/[\w./%-]+$/i.test(path ?? '') ? origin + path : '';
async function read(url) {
  try {
    const response = await fetch(url, {signal: AbortSignal.timeout(7000), cf:{cacheTtl:90}});
    return response.ok ? await response.text() : '';
  } catch { return ''; }
}
function products(html) {
  return [...html.matchAll(/<a href="(\/AllProducts\/\d+\.html)" class="product-image">[\s\S]*?data-src="([^"]+)"[\s\S]*?<h3 class="product-name">([^<]+)<\/h3>[\s\S]*?<div class="product-price">([^<]+)<\/div>/g)]
    .slice(0,12).map(([,href,src,name,price])=>({href:origin+href, image:image(src),name:plain(name),price:plain(price)}));
}
function featured(html) {
  const name = html.match(/<h1 class="product-title">([^<]+)/)?.[1];
  if (!name) return null;
  return {
    href:sample, name:plain(name), image:image(html.match(/property="og:image" content="([^"]+)"/)?.[1]),
    price:plain(html.match(/class="product-price">([^<]+)/)?.[1]),
    buy:plain(html.match(/href="(https:\/\/orientdig\.com\/product\/\?[^"]*\bid=7632511460[^"]*)"/)?.[1])
  };
}
const css = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f5f6ef;color:#182820;font:16px/1.55 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #71a93c;outline-offset:3px}.frame{max-width:1332px;margin:auto;padding-inline:44px}header{background:#fcfdf7;border-bottom:1px solid #e0e5d9}.top{min-height:76px;display:flex;gap:28px;align-items:center}.brand{font-weight:850;font-size:23px;letter-spacing:-.065em;display:flex;align-items:center;gap:9px;white-space:nowrap}.brand img{display:block;width:149px;height:auto}.brand small{font-size:12px;letter-spacing:.02em;margin-left:4px;color:#546557}.top nav{display:flex;gap:25px;margin-left:auto;font-size:14px;font-weight:700}.language select{font:inherit;font-size:14px;background:transparent;border:1px solid #d6dfd1;border-radius:8px;padding:8px;color:inherit;max-width:135px}.button{display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:9px;background:#dafa9a;color:#1d3425;padding:12px 17px;font:inherit;font-weight:750;cursor:pointer}.button.dark{background:#213c2a;color:#fff}.hero{margin-top:30px;border-radius:21px;min-height:395px;padding:43px 47px;background:radial-gradient(ellipse at 88% 13%,#3e6241 0,transparent 57%),#1d3628;color:#fafdf3;display:grid;grid-template-columns:1.4fr .85fr;align-items:center;gap:40px}.eyebrow{color:#dafa9a;font-size:13px;letter-spacing:.12em;text-transform:uppercase;font-weight:750}h1{font-size:clamp(42px,6vw,76px);line-height:.99;letter-spacing:-.075em;margin:12px 0 18px;max-width:650px}p{margin:0 0 21px}.hero p{color:#dde8d9;max-width:490px}.search{display:flex;gap:6px;background:#fff;border-radius:11px;padding:5px;margin:0 0 16px;max-width:520px}.search input{min-width:0;width:100%;border:0;border-radius:7px;padding:8px 12px;font:inherit}.under{font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:4px}.feature{margin:0;background:#f8faed;color:#1a2b23;border-radius:15px;padding:12px;display:grid;gap:8px;max-width:360px;width:100%;justify-self:end}.feature img{height:198px;object-fit:contain;background:#e8eddf}.feature-body{padding:3px 8px 8px}.feature-body small{color:#52714e;font-weight:750}.feature h2{margin:2px 0 9px;font-size:21px}.feature-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}.feature-actions a{font-size:13px}.photo{display:block;width:100%;border-radius:9px}section{margin-top:34px}.section-head{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:14px}.section-head h2{margin:0;font-size:30px;letter-spacing:-.045em}.section-head a{font-weight:700;text-decoration:underline;text-underline-offset:4px;font-size:14px}.chips{display:flex;gap:8px;flex-wrap:wrap}.chips a{padding:7px 13px;border:1px solid #dce3d5;border-radius:8px;background:#fcfdf8;font-size:14px;font-weight:650}.chips a:hover{background:#e5efd7}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{min-width:0;display:block;background:#fff;border:1px solid #e2e7dc;border-radius:13px;padding:9px}.card:hover{border-color:#658756}.card img{aspect-ratio:1.21;object-fit:contain;background:#eef1e7}.card h3{font-size:16px;margin:10px 4px 3px;overflow-wrap:anywhere}.card strong{margin:0 4px;color:#48614a}.card small{display:block;margin:6px 4px 3px;color:#536452}.empty{padding:20px;background:#fff;border-radius:8px} footer{margin-top:32px;border-top:1px solid #dee6d9;padding:21px 0;color:#526456;font-size:14px}footer a{text-decoration:underline}
.page h1,.body-panel,.guide-list,.editorial-grid{overflow-wrap:anywhere}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.entry{background:#fff;border:1px solid #dce3d5;border-radius:12px;padding:15px}.entry h3{margin:0 0 7px;font-size:17px;line-height:1.32}.entry p{margin:0}.entry a:hover,.source:hover{text-decoration:underline}.note{color:#526456;font-size:14px}.page{max-width:760px}.page h1{font-size:clamp(34px,7vw,62px);line-height:1.04;margin:19px 0;letter-spacing:-.055em}.page h2{font-size:20px;line-height:1.25;margin:17px 0 5px}.page p{margin:0 0 12px}.body-panel{background:#fcfdf8;border:1px solid #dce3d5;border-radius:14px;padding:16px 23px}.faq-row{border-bottom:1px solid #dce3d5;padding:10px 0}.faq-row:last-child{border:0}.faq-row summary{cursor:pointer;font-weight:700}.faq-row p{margin:8px 0 3px}.source{font-size:14px;font-weight:700;margin-right:10px;text-wrap:balance}.pagination{display:flex;gap:9px;margin:16px 0}.pagination a{border:1px solid #dce3d5;border-radius:8px;padding:6px 13px}.pagination a[aria-current=page]{background:#213c2a;color:white}.guide-list{display:grid;gap:9px}.guide-list .entry{padding:10px 14px}.guide-list a{display:block;font-weight:700}
@media(max-width:840px){.frame{padding-inline:22px}.hero{padding:28px;gap:22px}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.brand small{display:none}.top{gap:12px}.top nav{gap:12px}}
@media(max-width:620px){.frame{padding-inline:15px}.top{padding-block:10px;flex-wrap:wrap;min-height:auto}.top nav{order:4;width:100%;margin:0}.language{margin-left:auto}.top .button{font-size:13px;padding:8px 10px}.top nav{flex-wrap:wrap}.brand img{width:110px}.language select{max-width:104px}.editorial-grid{grid-template-columns:1fr}.body-panel{padding:12px 14px}.hero{margin-top:14px;grid-template-columns:1fr;padding:21px;gap:20px}.feature{max-width:none}.feature img{height:156px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.section-head h2{font-size:25px}}
`;
function href(path, lang, extra = {}) {
  const params = new URLSearchParams({...extra, ...(lang === 'en' ? {} : {lang})});
  return path + (params.size ? '?' + params.toString() : '');
}
function sourceAnchor(url, translate) {
  const titles = {
    'https://orientdig.com/help-center':'OrientDig Help Center',
    'https://orientdig.com/':'OrientDig',
    'https://orientdigwithqc.com/link-converter':'OrientDigWithQC',
    'https://orientdig.net/faq.html':'OrientDig.net',
    [catalog]:'CNFansSP',
    [sample]:'CNFansSP · Jersey-60'
  };
  return `<a class="source under" href="${escape(url)}">${translate(titles[url])}</a>`;
}
const publicPaths = ['/', '/faq/', '/guides/', ...guides.map(row => '/guides/' + row[0] + '/')];
const faqPages = Math.ceil(faqs.length / 8);
const localizedUrl = (path, lang, page = 1) => site + href(path, lang, page > 1 ? {page: String(page)} : {});
const sitemapEntries = publicPaths.flatMap(path =>
  Array.from({length: path === '/faq/' ? faqPages : 1}, (_, i) =>
    languageOrder.map(lang => localizedUrl(path, lang, i + 1))
  ).flat()
);
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  sitemapEntries.map(url => '<url><loc>' + escape(url) + '</loc></url>').join('') + '</urlset>';

function render(request, list, pick, measurementId) {
  const url = new URL(request.url);
  const lang = Object.hasOwn(labels, url.searchParams.get('lang') ?? '') ? url.searchParams.get('lang') : 'en';
  const [ ,catalogLabel,categories,register,title,intro,placeholder,search,all,highlight,details,buy,browse,from,unavailable,language,categoryNames] = labels[lang].map(escape);
  const [faqLabel,guidesLabel,readGuide,sourcesLabel,note,pageLabel] = editorialNames[lang].map(escape);
  const home = href('/',lang);
  const faqUrl = href('/faq/',lang);
  const guidesUrl = href('/guides/',lang);
  const guide = guides.find(row => url.pathname === '/guides/' + row[0] + '/');
  const isFaq = url.pathname === '/faq/';
  const isGuides = url.pathname === '/guides/';
  const pageCount = faqPages;
  const page = Math.min(pageCount,Math.max(1,Number.parseInt(url.searchParams.get('page'),10) || 1));
  const articleHref = row => href('/guides/' + row[0] + '/',lang);
  const faqHref = number => href('/faq/',lang,number === 1 ? {} : {page:String(number)});
  const dictionary = editorialTranslations[lang];
  const editorialLang = dictionary ? lang : "en";
  const languageNote = editorialLang === lang ? "" : `<p class="note">${note}</p>`;
  const translate = copy => escape(dictionary?.[copy] ?? copy);
  const titlePart = guide ? translate(guide[1]) : isFaq ? faqLabel : isGuides ? guidesLabel : catalogLabel;
  const canonical = localizedUrl(url.pathname,lang,isFaq ? page : 1);
  const alternates = ['x-default', ...languageOrder].map(key =>
    `<link rel="alternate" hreflang="${key}" href="${escape(localizedUrl(url.pathname,key === 'x-default' ? 'en' : key,isFaq ? page : 1))}">`
  ).join('');
  const analytics = url.origin === site && /^G-[A-Z0-9]+$/.test(measurementId ?? '')
    ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script>`
    : '';
  const shell = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="canonical" href="${escape(canonical)}">${alternates}${analytics}<link rel="icon" type="image/png" href="/site.ico"><title>${titlePart} · OrientDig</title><style>${css}</style></head>
<body><header><div class="frame top"><a class="brand" href="${home}"><img src="/logo.svg" alt="OrientDig"><small>${catalogLabel}</small></a><nav><a href="${home}#catalog">${catalogLabel}</a><a href="${home}#categories">${categories}</a><a href="${faqUrl}">${faqLabel}</a><a href="${guidesUrl}">${guidesLabel}</a></nav>
<form class="language" method="get" action="${url.pathname}">${isFaq && page > 1 ? `<input type="hidden" name="page" value="${page}">` : ''}<select name="lang" aria-label="${language}" onchange="this.form.submit()">${languageOrder.map(key=>`<option value="${key}" ${key === lang ? 'selected' : ''}>${escape(labels[key][0])} · ${key.toUpperCase()}</option>`).join('')}</select><noscript><button type="submit">OK</button></noscript></form>
<a class="button dark" href="${signup}">${register}</a></div></header>`;
  const footer = `<footer>OrientDig · <a href="${catalog}">CNFansSP</a></footer></main></body></html>`;
  if (isFaq) {
    const rows = faqs.slice((page - 1) * 8,page * 8).map(([question,answer,source])=>`<details class="faq-row" name="faq"><summary>${translate(question)}</summary><p>${translate(answer)}</p>${sourceAnchor(source,translate)}</details>`).join('');
    const pages = Array.from({length:pageCount},(_,i)=>`<a href="${faqHref(i+1)}" aria-label="${pageLabel} ${i+1}" ${page === i+1 ? 'aria-current="page"' : ''}>${i+1}</a>`).join('');
    return shell + `<main class="frame page"><h1>${faqLabel}</h1>${languageNote}<div class="body-panel" lang="${editorialLang}">${rows}</div><nav class="pagination" aria-label="${pageLabel}">${pages}</nav>` + footer;
  }
  if (isGuides) {
    const rows = guides.map(row=>`<div class="entry"><a href="${articleHref(row)}">${translate(row[1])}</a></div>`).join('');
    return shell + `<main class="frame page"><h1>${guidesLabel}</h1>${languageNote}<div class="guide-list" lang="${editorialLang}">${rows}</div>` + footer;
  }
  if (guide) {
    const [,headline,,sections,sources] = guide;
    const body = sections.map(([heading,copy])=>`<h2>${translate(heading)}</h2><p>${translate(copy)}</p>`).join('');
    return shell + `<main class="frame page"><section><a class="under" href="${guidesUrl}">${guidesLabel}</a><h1 lang="${editorialLang}">${translate(headline)}</h1></section>${languageNote}<article class="body-panel"><div lang="${editorialLang}">${body}</div><h2>${sourcesLabel}</h2>${sources.map(source=>sourceAnchor(source,translate)).join(' ')}</article>` + footer;
  }
  const faqCards = faqs.slice(0,3).map(([q,answer])=>`<article class="entry" lang="${editorialLang}"><h3><a href="${faqUrl}">${translate(q)}</a></h3><p>${translate(answer)}</p></article>`).join('');
  const guideCards = guides.slice(0,3).map(row=>`<article class="entry"><h3 lang="${editorialLang}"><a href="${articleHref(row)}">${translate(row[1])}</a></h3><a class="under" href="${articleHref(row)}">${readGuide}</a></article>`).join('');
  return shell + `
<main class="frame"><div class="hero"><div><div class="eyebrow">OrientDig · ${catalogLabel}</div><h1>${title}</h1><p>${intro}</p><form class="search" method="get" action="${origin}/search.html"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" required aria-label="${placeholder}" placeholder="${placeholder}"><button class="button">${search}</button></form><a class="under" href="${catalog}">${all}</a></div>
${pick ? `<article class="feature">${pick.image ? `<a href="${pick.href}"><img class="photo" src="${escape(pick.image)}" alt="${escape(pick.name)}" fetchpriority="high"></a>` : ''}<div class="feature-body"><small>${highlight} · ID 7632511460</small><h2><a href="${pick.href}" translate="no">${escape(pick.name)}</a>${pick.price ? ' · ¥' + escape(pick.price) : ''}</h2><div class="feature-actions">${pick.buy ? `<a class="button" href="${escape(pick.buy)}" rel="sponsored">${buy}</a>` : ''}<a class="under" href="${pick.href}">${details}</a></div></div></article>` : ''}</div>
<section id="categories"><div class="section-head"><h2>${browse}</h2></div><div class="chips">${categoryPaths.map((path,i)=>`<a href="${origin}/${path}/">${categoryNames.split('|')[i]}</a>`).join('')}</div></section>
<section id="catalog"><div class="section-head"><h2>${from}</h2><a href="${catalog}">${all}</a></div>${list.length ? `<div class="grid">${list.map(item=>`<a class="card" href="${item.href}">${item.image ? `<img class="photo" src="${escape(item.image)}" alt="" loading="lazy">` : ''}<h3 translate="no">${escape(item.name)}</h3><strong>¥${escape(item.price)}</strong><small>${details}</small></a>`).join('')}</div>` : `<p class="empty">${unavailable} <a class="under" href="${catalog}">CNFansSP</a></p>`}</section>
<section><div class="section-head"><h2>${faqLabel}</h2><a href="${faqUrl}">${faqLabel}</a></div>${languageNote}<div class="editorial-grid">${faqCards}</div></section>
<section><div class="section-head"><h2>${guidesLabel}</h2><a href="${guidesUrl}">${guidesLabel}</a></div><div class="editorial-grid">${guideCards}</div></section>` + footer;
}
export default {
  async fetch(request, env = {}) {
    const {pathname, origin: requestOrigin} = new URL(request.url);
    if (pathname === '/robots.txt') return new Response(
      requestOrigin === site ? `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n',
      {headers:{'content-type':'text/plain; charset=utf-8'}}
    );
    if (pathname === '/sitemap.xml') return new Response(sitemap,{headers:{'content-type':'application/xml; charset=utf-8'}});

    if (pathname === '/site.ico') return new Response(Uint8Array.from(atob(icon), char => char.charCodeAt(0)),{headers:{'content-type':'image/png'}});
    if (pathname === '/logo.svg') return new Response(logo,{headers:{'content-type':'image/svg+xml'}});
    if (!publicPaths.includes(pathname)) {
      if (!pathname.endsWith('/') && ['/faq','/guides',...guides.map(row=>'/guides/'+row[0])].includes(pathname)) {
        const target = new URL(request.url); target.pathname += '/'; return Response.redirect(target,308);
      }
      return new Response('Not found', {status:404});
    }
    const [list,item] = pathname === '/' ? await Promise.all([read(catalog),read(sample)]) : ['',''];
    return new Response(render(request, products(list), featured(item), env.GA_MEASUREMENT_ID), {headers:{'content-type':'text/html; charset=utf-8',...(requestOrigin === site ? {} : {'x-robots-tag':'noindex, nofollow'})}});
  }
};
