import { articles, faqs, researchLinks } from './editorial.js';
import { navigation, categoryName } from './labels.js';
import { wordmark, favicon } from './brand.js';
import { translations } from './translations.js';

const origin = 'https://joyagoopicks.beauty';
const source = 'https://www.cnfanssp.com';
const catalog = source + '/AllProducts/';
const featured = catalog + '6667.html';
const register = 'https://joyagoo.com/register/';
const wording = {
  en: 'Catalog|Categories|Register|Search|Search products|Explore the catalog|Find products from CNFansSP and open the original listings.|Featured product|Buy on JoyaGoo|Browse all products|View details|Catalog temporarily unavailable.|Language',
  'zh-CN': '商品目录|分类|注册|搜索|搜索商品|浏览商品目录|查找 CNFansSP 商品并查看原始商品详情。|精选商品|在 JoyaGoo 购买|浏览全部商品|查看详情|暂时无法加载商品目录。|语言',
  de: 'Katalog|Kategorien|Registrieren|Suchen|Produkte suchen|Katalog entdecken|Entdecke Produkte von CNFansSP und öffne die Originalangebote.|Ausgewähltes Produkt|Bei JoyaGoo kaufen|Alle Produkte ansehen|Details ansehen|Katalog vorübergehend nicht verfügbar.|Sprache',
  es: 'Catálogo|Categorías|Registrarse|Buscar|Buscar productos|Explora el catálogo|Encuentra productos de CNFansSP y abre los anuncios originales.|Producto destacado|Comprar en JoyaGoo|Ver todos los productos|Ver detalles|Catálogo temporalmente no disponible.|Idioma',
  fr: 'Catalogue|Catégories|S’inscrire|Rechercher|Rechercher des produits|Explorer le catalogue|Trouvez des produits CNFansSP et ouvrez les annonces originales.|Produit à la une|Acheter sur JoyaGoo|Voir tous les produits|Voir les détails|Catalogue temporairement indisponible.|Langue',
  it: 'Catalogo|Categorie|Registrati|Cerca|Cerca prodotti|Esplora il catalogo|Trova prodotti su CNFansSP e apri gli annunci originali.|Prodotto in evidenza|Compra su JoyaGoo|Vedi tutti i prodotti|Vedi dettagli|Catalogo temporaneamente non disponibile.|Lingua',
  pt: 'Catálogo|Categorias|Registar|Pesquisar|Pesquisar produtos|Explorar o catálogo|Encontre produtos da CNFansSP e abra os anúncios originais.|Produto em destaque|Comprar na JoyaGoo|Ver todos os produtos|Ver detalhes|Catálogo temporariamente indisponível.|Idioma',
  nl: 'Catalogus|Categorieën|Registreren|Zoeken|Producten zoeken|Verken de catalogus|Vind producten van CNFansSP en open de originele aanbiedingen.|Uitgelicht product|Kopen bij JoyaGoo|Alle producten bekijken|Details bekijken|Catalogus tijdelijk niet beschikbaar.|Taal',
  pl: 'Katalog|Kategorie|Zarejestruj się|Szukaj|Szukaj produktów|Przeglądaj katalog|Znajdź produkty z CNFansSP i otwórz oryginalne oferty.|Wyróżniony produkt|Kup w JoyaGoo|Zobacz wszystkie produkty|Zobacz szczegóły|Katalog chwilowo niedostępny.|Język',
  ro: 'Catalog|Categorii|Înregistrare|Caută|Caută produse|Explorează catalogul|Găsește produse CNFansSP și deschide anunțurile originale.|Produs recomandat|Cumpără pe JoyaGoo|Vezi toate produsele|Vezi detalii|Catalogul este temporar indisponibil.|Limbă',
  sv: 'Katalog|Kategorier|Registrera dig|Sök|Sök produkter|Utforska katalogen|Hitta produkter från CNFansSP och öppna originalannonserna.|Utvald produkt|Köp på JoyaGoo|Se alla produkter|Visa detaljer|Katalogen är tillfälligt otillgänglig.|Språk',
  da: 'Katalog|Kategorier|Tilmeld dig|Søg|Søg efter produkter|Udforsk kataloget|Find produkter fra CNFansSP og åbn de oprindelige opslag.|Udvalgt produkt|Køb på JoyaGoo|Se alle produkter|Se detaljer|Kataloget er midlertidigt utilgængeligt.|Sprog',
  fi: 'Kuvasto|Kategoriat|Rekisteröidy|Hae|Hae tuotteita|Tutustu kuvastoon|Löydä tuotteita CNFansSP:stä ja avaa alkuperäiset ilmoitukset.|Esittelyssä|Osta JoyaGoosta|Katso kaikki tuotteet|Katso tiedot|Kuvasto ei ole tilapäisesti saatavilla.|Kieli',
  el: 'Κατάλογος|Κατηγορίες|Εγγραφή|Αναζήτηση|Αναζήτηση προϊόντων|Εξερευνήστε τον κατάλογο|Βρείτε προϊόντα από το CNFansSP και ανοίξτε τις αρχικές καταχωρίσεις.|Επιλεγμένο προϊόν|Αγορά στο JoyaGoo|Όλα τα προϊόντα|Λεπτομέρειες|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος.|Γλώσσα',
  cs: 'Katalog|Kategorie|Registrovat se|Hledat|Hledat produkty|Prozkoumejte katalog|Najděte produkty z CNFansSP a otevřete původní nabídky.|Vybraný produkt|Koupit na JoyaGoo|Zobrazit všechny produkty|Zobrazit podrobnosti|Katalog je dočasně nedostupný.|Jazyk',
  hu: 'Katalógus|Kategóriák|Regisztráció|Keresés|Termékek keresése|Fedezd fel a katalógust|Keress termékeket a CNFansSP kínálatában, és nyisd meg az eredeti hirdetéseket.|Kiemelt termék|Vásárlás a JoyaGoo-n|Összes termék|Részletek|A katalógus átmenetileg nem érhető el.|Nyelv',
  bg: 'Каталог|Категории|Регистрация|Търсене|Търсене на продукти|Разгледайте каталога|Намерете продукти от CNFansSP и отворете оригиналните обяви.|Избран продукт|Купете в JoyaGoo|Всички продукти|Вижте подробности|Каталогът временно не е достъпен.|Език',
  sk: 'Katalóg|Kategórie|Registrovať sa|Hľadať|Hľadať produkty|Preskúmajte katalóg|Nájdite produkty z CNFansSP a otvorte pôvodné ponuky.|Vybraný produkt|Kúpiť na JoyaGoo|Zobraziť všetky produkty|Zobraziť podrobnosti|Katalóg je dočasne nedostupný.|Jazyk',
  hr: 'Katalog|Kategorije|Registracija|Traži|Traži proizvode|Istražite katalog|Pronađite proizvode s CNFansSP-a i otvorite izvorne oglase.|Izdvojeni proizvod|Kupi na JoyaGoo|Svi proizvodi|Prikaži detalje|Katalog je privremeno nedostupan.|Jezik',
  sl: 'Katalog|Kategorije|Registracija|Išči|Išči izdelke|Raziščite katalog|Poiščite izdelke s CNFansSP in odprite izvirne oglase.|Izpostavljeni izdelek|Kupi na JoyaGoo|Vsi izdelki|Poglej podrobnosti|Katalog je začasno nedostopen.|Jezik',
  lt: 'Katalogas|Kategorijos|Registruotis|Ieškoti|Ieškoti prekių|Naršykite katalogą|Raskite CNFansSP prekes ir atverkite originalius skelbimus.|Siūloma prekė|Pirkti „JoyaGoo“|Visos prekės|Išsamiau|Katalogas laikinai nepasiekiamas.|Kalba',
  lv: 'Katalogs|Kategorijas|Reģistrēties|Meklēt|Meklēt preces|Izpētiet katalogu|Atrodiet CNFansSP preces un atveriet sākotnējos sludinājumus.|Izcelta prece|Pirkt JoyaGoo|Visas preces|Skatīt detaļas|Katalogs īslaicīgi nav pieejams.|Valoda',
  et: 'Kataloog|Kategooriad|Registreeru|Otsi|Otsi tooteid|Sirvi kataloogi|Leia CNFansSP tooteid ja ava algsed kuulutused.|Esiletõstetud toode|Osta JoyaGoost|Kõik tooted|Vaata üksikasju|Kataloog pole ajutiselt saadaval.|Keel',
  ga: 'Catalóg|Catagóirí|Cláraigh|Cuardaigh|Cuardaigh táirgí|Brabhsáil an chatalóg|Aimsigh táirgí ar CNFansSP agus oscail na liostaí bunaidh.|Táirge faoi thrácht|Ceannaigh ar JoyaGoo|Féach ar gach táirge|Féach sonraí|Níl an chatalóg ar fáil faoi láthair.|Teanga',
  mt: 'Katalgu|Kategoriji|Irreġistra|Fittex|Fittex prodotti|Esplora l-katalgu|Sib prodotti minn CNFansSP u iftaħ il-listi oriġinali.|Prodott magħżul|Ixtri fuq JoyaGoo|Ara l-prodotti kollha|Ara d-dettalji|Il-katalgu mhux disponibbli bħalissa.|Lingwa'
};

const escape = (text = '') => String(text).replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const decode = (text = '') => text.replace(/&(amp|quot|lt|gt|nbsp|#39);/g, (_, code) => ({
  amp: '&', quot: '"', lt: '<', gt: '>', nbsp: ' ', '#39': "'"
}[code])).trim();
const capture = (html, pattern) => decode(html.match(pattern)?.[1]);
const productImage = html => capture(html, /data-src="(\/uploads\/[^"]+)"/i);

function readCatalog(html) {
  const products = [...html.matchAll(/<div class="product-card glass-card"([\s\S]*?)<div class="product-actions">/g)]
    .slice(0, 15).flatMap(([, card]) => {
      const href = capture(card, /href="(\/AllProducts\/\d+\.html)"/);
      const image = productImage(card);
      const name = capture(card, /class="product-name">([^<]+)</);
      const price = capture(card, /class="product-price">([\d.]+)</);
      return href && image && name ? [{ href: source + href, image: source + image, name, price }] : [];
    });
  const categories = [...html.matchAll(/<button class="filter-btn[^"]*" onclick="window.location.href='(\/[a-zA-Z-]+\/)'">\s*<span class="btn-text">([^<]+)</g)]
    .filter(([, path]) => path !== '/AllProducts/')
    .map(([, path, label]) => ({ href: source + path, label: decode(label) }));
  return { products, categories };
}

function readFeatured(html) {
  const name = capture(html, /class="product-title">([^<]+)</);
  const image = productImage(html);
  const buy = capture(html, /href="(https:\/\/joyagoo\.com\/product\?id=7632511460(?:&amp;|&)platform=WEIDIAN)"/);
  return name && image && buy ? {name, image: source + image, buy} : null;
}

async function upstream(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(6500), headers: { accept: 'text/html' } });
    return response.ok ? await response.text() : '';
  } catch {
    return '';
  }
}

const stylesheet = `
:root{color-scheme:light;--ink:#202537;--muted:#595b70;--paper:#f7f7fc;--violet:#4c31b1;--line:#e3e1ec}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #785af4;outline-offset:3px}.shell{max-width:1264px;margin:auto;padding:0 32px}.top{background:#fff;border-bottom:1px solid var(--line)}.bar{min-height:74px;display:flex;align-items:center;justify-content:space-between;gap:22px}.brand{font-weight:850;letter-spacing:-.055em;font-size:1.65rem;color:#2a1b63}.brand span{color:#6240d7}.nav,.actions,.metadata{display:flex;align-items:center;justify-content:space-between;gap:18px}select,input,button{font:inherit}select{padding:8px;border:1px solid var(--line);border-radius:9px;background:#fff;max-width:150px}.button,button{display:inline-flex;align-items:center;justify-content:center;padding:10px 16px;background:var(--violet);color:#fff;border:0;border-radius:9px;font-weight:700;cursor:pointer}.hero{margin-top:30px;border-radius:24px;padding:clamp(22px,4vw,54px);background:#eae4ff;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(240px,1fr);gap:clamp(20px,5vw,68px);align-items:center}.hero h1{margin:0;max-width:12ch;font-size:clamp(2.35rem,5vw,4.7rem);line-height:1.02;letter-spacing:-.06em}.hero p{color:var(--muted);margin:16px 0 24px;max-width:37ch}form.search{display:flex;gap:8px;max-width:490px}input{border:1px solid #b5a8e4;border-radius:9px;padding:10px 13px;min-width:0;flex:1;background:white}.feature{padding:14px;background:#fff;border:1px solid #dcd4f0;border-radius:18px;display:grid;grid-template-columns:minmax(100px,1fr) minmax(105px,1fr);gap:14px;align-items:center}.feature img{width:100%;aspect-ratio:1/1;object-fit:contain;background:#f6f5f9;border-radius:10px}.feature h2{font-size:1.25rem;margin:4px 0 10px;line-height:1.15}.feature small{color:var(--muted)}.feature .button{font-size:.875rem}.feature .detail{display:block;margin-top:8px;font-size:.875rem;color:var(--violet)}section{margin:30px 0}.section-head{display:flex;align-items:baseline;justify-content:space-between;gap:14px;margin-bottom:12px}h2{font-size:1.35rem;margin:0}.section-head a,.metadata a{color:var(--violet);font-size:.875rem;font-weight:650}.categories{display:flex;gap:8px;flex-wrap:wrap}.categories a{background:#fff;border:1px solid var(--line);border-radius:30px;padding:7px 13px;font-size:.9rem}.grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}.tile{background:#fff;border:1px solid var(--line);border-radius:15px;overflow:hidden}.tile img{display:block;width:100%;aspect-ratio:1/1;object-fit:contain;background:#f1eff6}.cardbody{padding:11px}.tile h3{margin:0 0 10px;font-size:.95rem;line-height:1.3;overflow-wrap:anywhere}.metadata{gap:7px;flex-wrap:wrap}.metadata strong{white-space:nowrap}footer{border-top:1px solid var(--line);padding:20px 0;color:var(--muted)}@media(max-width:920px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.nav{display:none}}@media(max-width:630px){.shell{padding:0 16px}.hero{grid-template-columns:1fr;margin-top:16px;gap:18px}.bar{min-height:64px;gap:8px}.actions{gap:6px}.actions .button{padding:8px 9px}.actions select{max-width:105px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.feature img{max-height:132px}.section-head{align-items:center}.brand{font-size:1.3rem}}@media(max-width:350px){.actions select{max-width:75px}}

.top{background:#070708;color:#fff}.top .button{background:#e4ff00;color:#171900}.brand{display:block;flex:none;background:#000;width:140px;height:44px;overflow:hidden;position:relative;border-radius:5px}.brand img{width:170px;height:170px;max-width:none;position:absolute;left:-15px;top:-62px}.nav{flex-wrap:wrap;justify-content:center;line-height:1.2}.nav a{font-size:.9rem}.language{position:relative}.language summary{background:#fff;color:#232035;border-radius:8px;padding:7px 9px;cursor:pointer;list-style-position:inside;white-space:nowrap}.languages{position:absolute;right:0;top:calc(100% + 8px);z-index:2;background:#fff;color:var(--ink);border:1px solid var(--line);box-shadow:0 8px 22px #1c123228;border-radius:12px;padding:10px;display:grid;grid-template-columns:repeat(3,1fr);width:min(448px,calc(100vw - 32px));max-height:65dvh;overflow:auto;gap:4px}.language summary small{color:#595b70;font-size:.75em}.languages a{padding:6px 8px;border-radius:6px;font-size:.875rem}.languages [aria-current]{background:#eae4ff;color:#362269;font-weight:700}.locale-tools{font-size:.9rem;color:var(--muted);margin:0 0 18px}.locale-tools a{color:var(--violet);margin-left:.65rem}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.note{border:1px solid var(--line);background:#fff;border-radius:12px;padding:13px 16px;display:block;line-height:1.35}.note strong{display:block}.note p{margin:7px 0 0;color:var(--muted);font-size:.94rem}.editorial{max-width:840px;padding-top:27px;padding-bottom:28px;overflow-wrap:anywhere}.editorial h1{font-size:clamp(1.8rem,4vw,3.2rem);line-height:1.13;margin:0 0 10px;letter-spacing:-.032em}.editorial h2{font-size:1.14rem}.editorial p{margin:6px 0 13px}.editorial .lede{color:var(--muted);margin-top:0}.editorial article section{margin:18px 0}.faq-list{display:grid;gap:8px}.faq-list details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px}.faq-list summary{font-weight:650;cursor:pointer}.faq-list a,.editorial .sources a{color:var(--violet);text-decoration:underline}.guide-list{display:grid;gap:8px}.page-nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.page-nav a{border:1px solid var(--line);border-radius:8px;min-width:40px;text-align:center;padding:7px}.page-nav [aria-current]{background:var(--violet);color:#fff}.sources ul{padding-left:20px}.sources a{font-size:.9rem}.research{margin-top:12px}.research summary{cursor:pointer;font-size:.9rem}
@media(max-width:920px){.bar{flex-wrap:wrap;gap:0}.nav{order:3;display:flex;width:100%;justify-content:flex-start;flex-wrap:nowrap;overflow:auto;padding:8px 0 12px;gap:18px;scrollbar-width:thin}.nav a{white-space:nowrap}.actions{margin-left:auto}}
@media(max-width:630px){.bar{padding-top:6px}.brand{width:105px;height:39px}.brand img{width:128px;height:128px;left:-11px;top:-44px}.languages{right:-54px;grid-template-columns:repeat(2,1fr)}.language summary{max-width:104px;overflow:hidden;text-overflow:ellipsis}.editorial{padding-top:20px;padding-bottom:16px}.editorial-grid{grid-template-columns:1fr;gap:5px}.editorial-grid .note{padding:9px 12px}.editorial-grid .note p{display:none}.tile:nth-child(n+7){display:none}.categories{display:flex;flex-wrap:nowrap;overflow:auto;padding-bottom:7px}.categories a{white-space:nowrap}.section-head h2{min-width:0}.note p{font-size:.91rem}}
.category-directory{display:grid;grid-template-columns:repeat(auto-fit,minmax(152px,1fr));gap:10px;margin:18px 0 32px}.category-directory a{border:1px solid var(--line);background:#fff;border-radius:12px;padding:14px;font-weight:650}.category-directory a:hover{border-color:var(--violet)}.category-directory a:last-child{color:var(--violet)}
`;

function link(path, lang, extra = {}) {
  const query = new URLSearchParams(lang === 'en' ? extra : {lang, ...extra});
  return path + (query.size ? '?' + query : '');
}

function layout(lang, pathname, query, title, body, measurementId) {
  const page = Number.parseInt(query.get('page'), 10);
  const maxPage = pathname === '/faq/' ? Math.ceil(faqs.length / 6) : pathname === '/guides/' ? Math.ceil(articles.length / 5) : 1;
  const params = page > 1 ? {page: Math.min(page, maxPage)} : {};
  if (params.page === 1) delete params.page;
  const canonical = origin + link(pathname, lang, params);
  const alternates = [...Object.keys(wording), 'x-default'].map(code => {
    const href = origin + link(pathname, code === 'x-default' ? 'en' : code, params);
    return '<link rel="alternate" hreflang="' + code + '" href="' + escape(href) + '">';
  }).join('');
  const analytics = /^G-[A-Z0-9]+$/.test(measurementId ?? '') ?
    '<script async src="https://www.googletagmanager.com/gtag/js?id=' + measurementId + '"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","' + measurementId + '");</script>' : '';

  const [catalogLabel, groups, signUp,,,,,,,,,, language] = wording[lang].split('|');
  const [home, faq, guides] = navigation[lang].split('|');
  const options = Object.keys(wording).map(code => {
    const label = new Intl.DisplayNames([code], { type: 'language' }).of(code);
    const extra = query.has('page') ? {page:query.get('page')} : {};
    return `<a href="${escape(link(pathname, code, extra))}" lang="${code}" ${lang === code ? 'aria-current="true"' : ''}>${escape(label)} <small>${code.toUpperCase()}</small></a>`;
  }).join('');
  const selected = new Intl.DisplayNames([lang], {type:'language'}).of(lang);
  const count = Object.keys(wording).length;
  const navLinks = [['/',home],['/catalog/',catalogLabel],['/categories/',groups],['/faq/',faq],['/guides/',guides]]
    .map(([path, label]) => `<a href="${link(path,lang)}"${path === pathname ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="canonical" href="${escape(canonical)}">${alternates}${analytics}<link rel="icon" type="image/png" href="/favicon.png"><title>${escape(title)} · JoyaGoo</title><style>${stylesheet}</style></head><body>
<header class="top"><div class="shell bar"><a class="brand" href="${link('/',lang)}"><img src="/joyagoo-wordmark.png" alt="JoyaGoo"></a>
<nav class="nav">${navLinks}</nav>
<div class="actions"><details class="language"><summary aria-label="${language} · ${escape(selected)} · ${count}">${escape(selected)} <small>${count}</small></summary><div class="languages">${options}</div></details><a class="button" href="${register}">${signUp}</a></div></div></header>
${body}<footer><div class="shell">JoyaGoo · <a href="${source}">CNFansSP</a></div></footer></body></html>`;
}

function renderCatalog(lang, path, {products, categories}, item) {
  const [title, groups,, search, input, heading, intro, highlight, buy, all, details, error] = wording[lang].split('|');
  const categoryLinks = categories.map(c => `<a href="${escape(c.href)}">${escape(categoryName(lang,c))}</a>`).join('');
  const priceFormat = new Intl.NumberFormat(lang, {style:'currency', currency:'CNY'});
  const cards = products.map(p => `
    <article class="tile"><a href="${escape(p.href)}"><img loading="lazy" src="${escape(p.image)}" alt="${escape(p.name)}"></a>
    <div class="cardbody"><h3><a translate="no" href="${escape(p.href)}">${escape(p.name)}</a></h3><div class="metadata">${p.price ? '<strong>' + escape(priceFormat.format(Number(p.price))) + '</strong>' : '<span></span>'}<a href="${escape(p.href)}">${details}</a></div></div></article>`).join('');
  const searchForm = `<form class="search" action="${source}/search.html"><input name="keywords" required aria-label="${input}" placeholder="${input}"><button>${search}</button></form>`;
  const feature = item ? `<article class="feature"><a href="${featured}"><img src="${escape(item.image)}" alt="${escape(item.name)}" fetchpriority="high"></a><div><small>${highlight}</small><h2 translate="no">${escape(item.name)}</h2><a class="button" href="${escape(item.buy)}">${buy}</a><a class="detail" href="${featured}">${details}</a></div></article>` : '';
  const categoryBlock = `<section id="categories"><h2 class="section-head">${groups}</h2><div class="categories">${categoryLinks || '<a href="' + catalog + '">' + all + '</a>'}</div></section>`;
  const productBlock = `<section id="catalog"><div class="section-head"><h2>${title}</h2><a href="${catalog}">${all}</a></div>${cards ? '<div class="grid">' + cards + '</div>' : '<p>' + error + '</p>'}</section>`;
  if (path === '/categories/') {
    return [groups, `<main class="shell"><section class="hero"><div><h1>${groups}</h1><p>${intro}</p>${searchForm}</div>${feature}</section><div class="category-directory">${categoryLinks}<a href="${catalog}">${all}</a></div></main>`];
  }
  if (path === '/catalog/') {
    return [title, `<main class="shell"><section class="hero"><div><h1>${title}</h1><p>${intro}</p>${searchForm}</div>${feature}</section>${categoryBlock}${productBlock}</main>`];
  }
  return [title, `<main class="shell"><div class="hero"><div><h1>${heading}</h1><p>${intro}</p>${searchForm}</div>${feature}</div>
  ${categoryBlock}${productBlock}${recentContent(lang)}</main>`];
}

function localText(lang, key, en, zh) {
  if (lang === 'zh-CN') return zh;
  return lang === 'en' ? en : translations[lang][key];
}

function articleCard(article, lang) {
  const [slug, en, zh, description, descriptionZh] = article;
  const title = localText(lang, slug + '.title', en, zh);
  const intro = localText(lang, slug + '.intro', description, descriptionZh);
  return `<a class="note" href="${link('/guides/' + slug + '/',lang)}"><strong>${escape(title)}</strong><p>${escape(intro)}</p></a>`;
}

function faqCopy(entry, index, lang) {
  const [question, answer, questionZh, answerZh] = entry;
  return [
    localText(lang, 'faq.' + index + '.q', question, questionZh),
    localText(lang, 'faq.' + index + '.a', answer, answerZh)
  ];
}

function recentContent(lang) {
  const [, faq, guides,,, allFaq, allGuides] = navigation[lang].split('|');
  const questions = faqs.slice(0,3).map((entry, index) => {
    const [question, answer] = faqCopy(entry, index, lang);
    return `<a class="note" href="${link('/faq/',lang)}#q-${index + 1}"><strong>${escape(question)}</strong><p>${escape(answer)}</p></a>`;
  }).join('');
  return `<section><div class="section-head"><h2>${faq}</h2><a href="${link('/faq/',lang)}">${allFaq}</a></div><div class="editorial-grid">${questions}</div></section>
    <section><div class="section-head"><h2>${guides}</h2><a href="${link('/guides/',lang)}">${allGuides}</a></div><div class="editorial-grid">${articles.slice(0,3).map(entry => articleCard(entry,lang)).join('')}</div></section>`;
}

function pagination(path, lang, page, count) {
  return `<nav class="page-nav">${Array.from({length:count}, (_, index) => {
    const number = index + 1;
    return `<a href="${escape(link(path,lang,{page:number}))}" ${page === number ? 'aria-current="page"' : ''}>${number}</a>`;
  }).join('')}</nav>`;
}

function renderEditorial(lang, path, query) {
  const [, faq, guides, sources, read,, allGuides] = navigation[lang].split('|');
  const size = path === '/faq/' ? 6 : 5;
  const count = Math.ceil((path === '/faq/' ? faqs.length : articles.length) / size);
  const page = Math.min(count, Math.max(1, Number.parseInt(query.get('page'),10) || 1));
  const start = (page - 1) * size;
  const number = new Intl.NumberFormat(lang);
  const refs = urls => `<ul>${urls.map((url,index) => `<li><a href="${escape(url)}">${escape(new URL(url).hostname.replace(/^www\./,''))} · ${number.format(index + 1)}</a></li>`).join('')}</ul>`;
  const research = `<details class="sources research"><summary>${sources}</summary>${refs(researchLinks)}</details>`;

  if (path === '/faq/') {
    const entries = faqs.slice(start,start + size).map((entry,index) => {
      const [question,answer] = faqCopy(entry, start + index, lang);
      return `<details id="q-${start + index + 1}"><summary>${escape(question)}</summary><p>${escape(answer)}</p><a href="${link('/guides/' + entry[4] + '/',lang)}">${read}</a></details>`;
    }).join('');
    return [faq,`<main class="shell editorial"><h1>${faq}</h1><div class="faq-list">${entries}</div>${pagination(path,lang,page,count)}${research}
      <script>function openQuestion(){const question = document.getElementById(location.hash.slice(1));if(question instanceof HTMLDetailsElement){question.open = true;question.scrollIntoView({block:'nearest'});}}addEventListener('hashchange',openQuestion);openQuestion();</script></main>`];
  }
  if (path === '/guides/') {
    return [guides,`<main class="shell editorial"><h1>${guides}</h1><div class="guide-list">${articles.slice(start,start + size).map(entry => articleCard(entry,lang)).join('')}</div>${pagination(path,lang,page,count)}${research}</main>`];
  }
  const item = articles.find(([slug]) => path === '/guides/' + slug + '/');
  if (!item) return null;
  const [slug,en,titleZh,intro,introZh,links,sections] = item;
  const title = localText(lang, slug + '.title', en, titleZh);
  const lede = localText(lang, slug + '.intro', intro, introZh);
  const copy = sections.map(([english, chinese], index) => {
    const [enHeading, enText] = english.split('|', 2);
    const [zhHeading, zhText] = chinese.split('|', 2);
    const heading = localText(lang, slug + '.' + index + '.h', enHeading, zhHeading);
    const text = localText(lang, slug + '.' + index + '.p', enText, zhText);
    return `<section><h2>${escape(heading)}</h2><p>${escape(text)}</p></section>`;
  }).join('');
  return [title,`<main class="shell editorial"><a href="${link('/guides/',lang)}">${allGuides}</a>
    <article><h1>${escape(title)}</h1><p class="lede">${escape(lede)}</p>${copy}</article>
    <section class="sources"><h2>${sources}</h2>${refs(links)}</section></main>`];
}

function png(encoded) {
  const bytes = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
  return new Response(bytes, {headers:{'content-type':'image/png','cache-control':'public, max-age=86400'}});
}

function sitemap() {
  const routes = [
    ['/', 1], ['/catalog/', 1], ['/categories/', 1],
    ['/faq/', Math.ceil(faqs.length / 6)], ['/guides/', Math.ceil(articles.length / 5)],
    ...articles.map(([slug]) => ['/guides/' + slug + '/', 1])
  ];
  const urls = [];
  for (const lang of Object.keys(wording)) {
    for (const [path, count] of routes) {
      for (let page = 1; page <= count; page++) {
        const url = origin + link(path, lang, page === 1 ? {} : {page});
        urls.push('<url><loc>' + escape(url) + '</loc></url>');
      }
    }
  }
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.join('\n') + '\n</urlset>\n', {headers:{'content-type':'application/xml; charset=utf-8','cache-control':'public, max-age=300'}});
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === '/favicon.png' || path === '/favicon.ico') return png(favicon);
    if (path === '/joyagoo-wordmark.png') return png(wordmark);
    if (path === '/robots.txt') return new Response('User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n', {headers:{'content-type':'text/plain; charset=utf-8'}});
    if (path === '/sitemap.xml') return sitemap();
    if (path !== '/' && !path.endsWith('/')) {
      url.pathname += '/';
      return Response.redirect(url,308);
    }

    const preferred = url.searchParams.get('lang');
    const lang = Object.hasOwn(wording, preferred) ? preferred : 'en';
    let page;
    if (['/','/catalog/','/categories/'].includes(path)) {
      const [listing, sample] = await Promise.all([upstream(catalog), upstream(featured)]);
      page = renderCatalog(lang, path, readCatalog(listing), readFeatured(sample));
    } else {
      page = renderEditorial(lang, path, url.searchParams);
    }
    if (!page) return new Response(null,{status:404});
    return new Response(layout(lang,path,url.searchParams,...page,env.GA4_MEASUREMENT_ID), {
      headers: {'content-type':'text/html; charset=utf-8'}
    });
  }
};
