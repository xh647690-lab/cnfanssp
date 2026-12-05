import {editorialLabels} from './labels.mjs';
import {editorialStrings, editorialTranslations} from './translations.mjs';
import {categoryPaths, categoryLabels} from './categories.mjs';
import {sources, guides, faq} from './editorial.mjs';
import {logo, favicon} from './brand.mjs';
const main = 'https://www.cnfanssp.com';
const agent = 'https://orientdig.com';
const editorialKeys = new Map(editorialStrings.map((text, index) => [text, index]));
const copy = {
  en:'Product catalog|Search products|Search|Categories|Latest products|View all|Register|Buy on OrientDig|Catalog temporarily unavailable',
  zh:'商品目录|搜索商品|搜索|商品分类|最新商品|查看全部|注册|前往 OrientDig 购买|商品目录暂时无法加载',
  de:'Produktkatalog|Produkte suchen|Suchen|Kategorien|Neueste Produkte|Alle ansehen|Registrieren|Bei OrientDig kaufen|Katalog vorübergehend nicht verfügbar',
  es:'Catálogo de productos|Buscar productos|Buscar|Categorías|Últimos productos|Ver todo|Registrarse|Comprar en OrientDig|Catálogo temporalmente no disponible',
  fr:'Catalogue de produits|Rechercher des produits|Rechercher|Catégories|Derniers produits|Tout voir|S’inscrire|Acheter sur OrientDig|Catalogue temporairement indisponible',
  it:'Catalogo prodotti|Cerca prodotti|Cerca|Categorie|Ultimi prodotti|Vedi tutto|Registrati|Acquista su OrientDig|Catalogo temporaneamente non disponibile',
  pl:'Katalog produktów|Szukaj produktów|Szukaj|Kategorie|Najnowsze produkty|Zobacz wszystko|Zarejestruj się|Kup w OrientDig|Katalog chwilowo niedostępny',
  pt:'Catálogo de produtos|Pesquisar produtos|Pesquisar|Categorias|Produtos recentes|Ver todos|Criar conta|Comprar na OrientDig|Catálogo temporariamente indisponível',
  ro:'Catalog de produse|Caută produse|Caută|Categorii|Produse noi|Vezi toate|Înregistrare|Cumpără prin OrientDig|Catalog temporar indisponibil',
  sv:'Produktkatalog|Sök produkter|Sök|Kategorier|Senaste produkterna|Visa alla|Registrera dig|Köp via OrientDig|Katalogen är tillfälligt otillgänglig',
  nl:'Productcatalogus|Zoek producten|Zoeken|Categorieën|Nieuwste producten|Alles bekijken|Registreren|Koop via OrientDig|Catalogus tijdelijk niet beschikbaar',
  da:'Produktkatalog|Søg efter produkter|Søg|Kategorier|Nyeste produkter|Se alle|Opret konto|Køb via OrientDig|Kataloget er midlertidigt utilgængeligt',
  fi:'Tuoteluettelo|Hae tuotteita|Hae|Kategoriat|Uusimmat tuotteet|Näytä kaikki|Rekisteröidy|Osta OrientDigistä|Luettelo ei ole tilapäisesti käytettävissä',
  el:'Κατάλογος προϊόντων|Αναζήτηση προϊόντων|Αναζήτηση|Κατηγορίες|Νεότερα προϊόντα|Προβολή όλων|Εγγραφή|Αγορά μέσω OrientDig|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος',
  cs:'Katalog produktů|Hledat produkty|Hledat|Kategorie|Nejnovější produkty|Zobrazit vše|Registrace|Koupit přes OrientDig|Katalog je dočasně nedostupný',
  hu:'Termékkatalógus|Termékek keresése|Keresés|Kategóriák|Legújabb termékek|Összes megtekintése|Regisztráció|Vásárlás az OrientDig oldalán|A katalógus átmenetileg nem elérhető',
  bg:'Продуктов каталог|Търси продукти|Търси|Категории|Най-нови продукти|Виж всички|Регистрация|Купи чрез OrientDig|Каталогът временно е недостъпен',
  sk:'Katalóg produktov|Hľadať produkty|Hľadať|Kategórie|Najnovšie produkty|Zobraziť všetky|Registrácia|Kúpiť cez OrientDig|Katalóg je dočasne nedostupný',
  hr:'Katalog proizvoda|Pretraži proizvode|Traži|Kategorije|Najnoviji proizvodi|Prikaži sve|Registracija|Kupi putem OrientDiga|Katalog je privremeno nedostupan',
  sl:'Katalog izdelkov|Poišči izdelke|Išči|Kategorije|Najnovejši izdelki|Prikaži vse|Registracija|Kupi prek OrientDiga|Katalog začasno ni na voljo',
  lt:'Prekių katalogas|Ieškoti prekių|Ieškoti|Kategorijos|Naujausios prekės|Rodyti visas|Registruotis|Pirkti per OrientDig|Katalogas laikinai nepasiekiamas',
  lv:'Preču katalogs|Meklēt preces|Meklēt|Kategorijas|Jaunākās preces|Skatīt visas|Reģistrēties|Pirkt ar OrientDig|Katalogs īslaicīgi nav pieejams',
  et:'Tootekataloog|Otsi tooteid|Otsi|Kategooriad|Uusimad tooted|Kuva kõik|Registreeru|Osta OrientDigi kaudu|Kataloog pole ajutiselt saadaval',
  ga:'Catalóg táirgí|Cuardaigh táirgí|Cuardaigh|Catagóirí|Táirgí is déanaí|Féach ar gach ceann|Cláraigh|Ceannaigh ar OrientDig|Níl an chatalóg ar fáil faoi láthair',
  mt:'Katalgu tal-prodotti|Fittex prodotti|Fittex|Kategoriji|L-aħħar prodotti|Ara kollox|Irreġistra|Ixtri minn OrientDig|Il-katalgu temporanjament mhux disponibbli',
  uk:'Каталог товарів|Шукати товари|Пошук|Категорії|Найновіші товари|Переглянути всі|Зареєструватися|Купити через OrientDig|Каталог тимчасово недоступний'
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function catalogURL(value) {
  const url = new URL(value, main);
  return ['www.cnfanssp.com','cnfanssp.com'].includes(url.hostname) && url.protocol === 'https:' ? url.href : '';
}
async function readCatalog() {
  const categories = [];
  const products = [];
  let category;
  let product;
  const response = await fetch(main + '/', {signal: AbortSignal.timeout(8500)});
  if (!response.ok) throw new Error('Catalog unavailable');
  await new HTMLRewriter()
    .on('a.category-item', {element(el) {
      category = {url:catalogURL(el.getAttribute('href')), name:''};
      categories.push(category);
    }})
    .on('a.category-item h3', {text(chunk) { if (category) category.name += chunk.text; }})
    .on('.product-card a.product-image', {element(el) {
      product = {url:catalogURL(el.getAttribute('href')), name:'', image:'', price:''};
      products.push(product);
    }})
    .on('.product-card a.product-image img', {element(el) {
      if (!product) return;
      product.image = catalogURL(el.getAttribute('data-src') || el.getAttribute('src'));
      product.name = el.getAttribute('alt');
    }})
    .on('.product-card .product-price', {text(chunk) { if (product) product.price += chunk.text; }})
    .transform(response).text();
  return {
    categories:categories.filter(item => item.url && item.name.trim()),
    products:products.filter(item => item.url && item.name && item.image).slice(0, 12)
  };
}
async function buyLink() {
  const response = await fetch(main + '/AllProducts/6667.html', {signal: AbortSignal.timeout(8500)});
  if (!response.ok) return '';
  let purchase = '';
  await new HTMLRewriter().on('a.platform-option[href]', {element(el) {
    const href = el.getAttribute('href');
    if (!href.startsWith(agent + '/product/')) return;
    const url = new URL(href);
    if (url.searchParams.get('id') === '7632511460') purchase = url.href;
  }}).transform(response).text();
  return purchase;
}
const css = `
:root{color-scheme:light;--ink:#221a35;--muted:#5f5871;--line:#e7e1ef;--purple:#542bb5;--paper:#f9f7fc}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:1rem/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #a16dff;outline-offset:3px}.wrap{width:min(1120px,calc(100% - 40px));margin:auto}.top{background:#fff;border-bottom:1px solid var(--line)}nav{display:flex;align-items:center;justify-content:space-between;min-height:70px;gap:14px}.brand{font-size:1.38rem;font-weight:850;letter-spacing:-.045em}.brand span{color:var(--purple)}.actions{display:flex;gap:10px;align-items:center;flex-wrap:wrap}.button,select{font:inherit;font-weight:650;border-radius:9px;padding:9px 14px}.button{border:1px solid transparent;display:inline-block;background:var(--purple);color:white;cursor:pointer}.plain,select{border:1px solid var(--line);background:white;color:var(--ink)}.hero{margin-top:26px;background:linear-gradient(118deg,#22163d,#3a1b69);color:white;border-radius:20px;padding:clamp(25px,6vw,65px);display:grid;gap:20px}.hero h1{font-size:clamp(2.25rem,6vw,4.2rem);line-height:1.04;letter-spacing:-.055em;margin:0;max-width:820px}.hero p{margin:0;color:#ddd1f7}.search{display:flex;gap:7px;background:white;border-radius:11px;padding:5px;max-width:610px}.search input{flex:1;min-width:0;font:inherit;border:0;padding:8px 10px;border-radius:7px}.heading{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-top:30px}.heading a{color:var(--purple);font-weight:650}.heading h2{letter-spacing:-.035em;margin:0 0 13px;font-size:1.55rem}.chips{display:flex;gap:8px;flex-wrap:wrap}.chip{background:white;border:1px solid var(--line);padding:8px 12px;border-radius:8px}.chip:hover,.card:hover{border-color:#9e80d4}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{border:1px solid var(--line);background:white;border-radius:12px;overflow:hidden}.card img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;background:#f0edf3}.card div{padding:10px 12px}.card strong{display:block;overflow-wrap:anywhere}.price{color:var(--muted)}.purchase{display:inline-block;margin:0 12px 12px;color:var(--purple);font-weight:650}.note{color:var(--muted)}footer{border-top:1px solid var(--line);margin-top:35px;padding:20px 0;color:var(--muted)}@media(max-width:740px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:500px){.wrap{width:calc(100% - 24px)}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}nav{flex-wrap:wrap;padding:10px 0}.hero{margin-top:12px}.button,select{padding:7px 10px}}
`;
const navigation = {
  en:'Home|Guides|Language|Sources|English content', zh:'首页|购物指南|语言|资料来源|英文内容',
  de:'Startseite|Ratgeber|Sprache|Quellen|Englische Inhalte', es:'Inicio|Guías|Idioma|Fuentes|Contenido en inglés',
  fr:'Accueil|Guides|Langue|Sources|Contenu en anglais', it:'Home|Guide|Lingua|Fonti|Contenuto in inglese',
  pl:'Strona główna|Poradniki|Język|Źródła|Treść po angielsku', pt:'Início|Guias|Idioma|Fontes|Conteúdo em inglês',
  ro:'Acasă|Ghiduri|Limbă|Surse|Conținut în engleză', sv:'Startsida|Guider|Språk|Källor|Innehåll på engelska',
  nl:'Startpagina|Gidsen|Taal|Bronnen|Engelstalige inhoud', da:'Forside|Vejledninger|Sprog|Kilder|Indhold på engelsk',
  fi:'Etusivu|Oppaat|Kieli|Lähteet|Englanninkielinen sisältö', el:'Αρχική|Οδηγοί|Γλώσσα|Πηγές|Περιεχόμενο στα αγγλικά',
  cs:'Úvod|Průvodci|Jazyk|Zdroje|Obsah v angličtině', hu:'Kezdőlap|Útmutatók|Nyelv|Források|Angol nyelvű tartalom',
  bg:'Начало|Ръководства|Език|Източници|Съдържание на английски', sk:'Domov|Príručky|Jazyk|Zdroje|Obsah v angličtine',
  hr:'Početna|Vodiči|Jezik|Izvori|Sadržaj na engleskom', sl:'Domov|Vodniki|Jezik|Viri|Vsebina v angleščini',
  lt:'Pradžia|Vadovai|Kalba|Šaltiniai|Turinys anglų kalba', lv:'Sākums|Ceļveži|Valoda|Avoti|Saturs angļu valodā',
  et:'Avaleht|Juhendid|Keel|Allikad|Ingliskeelne sisu', ga:'Baile|Treoracha|Teanga|Foinsí|Ábhar i mBéarla',
  mt:'Paġna ewlenija|Gwidi|Lingwa|Sorsi|Kontenut bl-Ingliż', uk:'Головна|Посібники|Мова|Джерела|Вміст англійською'
};
const editorialCSS = `
.locale{margin:0}.catalog-categories{display:flex;flex-wrap:wrap;gap:8px}.hero{grid-template-columns:minmax(0,1.35fr) minmax(0,.65fr);align-items:center;gap:36px;background:#21133d}
.hero-copy{display:grid;gap:22px}.hero-copy p{font-weight:650;letter-spacing:.04em;color:#e5d9ff}
.hero-feature{background:white;border-radius:16px;overflow:hidden;color:var(--ink)}
.hero-feature img{display:block;width:100%;height:235px;object-fit:contain;background:#f2edf9}
.hero-feature div{padding:10px 14px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}
.hero-feature .purchase{margin:0}.hero-feature small{color:var(--muted)}
@media(max-width:740px){.hero{grid-template-columns:1fr;gap:24px}.hero-feature img{height:180px}}

.brand img{display:block;width:154px;height:auto}.top nav{padding:10px 0}.navlinks{display:flex;gap:13px;flex-wrap:wrap;align-items:center}.navlinks a[aria-current]{color:var(--purple);font-weight:750}.subpage{padding-top:25px}.subpage h1{font-size:clamp(1.85rem,5vw,3rem);line-height:1.16;letter-spacing:-.045em;margin:10px 0 17px}.compact{max-width:710px}.editorial{display:grid;gap:10px}.previews{grid-template-columns:repeat(3,minmax(0,1fr))}.editorial a,.editorial details,.faq-answer{padding:12px 15px;border:1px solid var(--line);border-radius:10px;background:#fff;display:block}.editorial a:hover{border-color:#9e80d4}.editorial a span{display:block;color:var(--muted);margin-top:4px}.editorial summary{font-weight:650;cursor:pointer}.editorial details p{margin:.5rem 0}.editorial details a{padding:0;border:0;color:var(--purple);font-weight:650}.pager{display:flex;justify-content:flex-start;min-height:0;gap:7px;margin-top:16px}.pager a[aria-current]{background:var(--purple);color:white}.article-body{max-width:680px}.article-body h2{font-size:1.19rem;margin:19px 0 3px}.article-body p{margin:0}.references{margin-top:16px;color:var(--muted)}.references a{text-decoration:underline}.back{color:var(--purple);font-weight:650}.catalog-categories .chip{display:block}.locale{margin:0}.catalog-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.catalog-layout .grid{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:740px){.top nav{justify-content:space-between;flex-wrap:wrap}.navlinks{order:3;width:100%;gap:8px 14px}.navlinks a{min-height:36px;display:inline-flex;align-items:center}.catalog-layout .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:500px){.brand img{width:112px}.top .actions{gap:5px}.top select{max-width:110px}.previews{grid-template-columns:1fr}.subpage{padding-top:16px}.catalog-layout .card img{max-height:142px}.catalog-layout .card div{padding:8px 9px}.article-body{font-size:1rem}.editorial a,.editorial details{padding:9px 11px}}
`;

export default {async fetch(request, env = {}) {
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/$/, '') || '/';
  const site = 'https://orientdigqcphotos.site';
  const production = url.origin === site;
  if (pathname === '/robots.txt') {
    const body = production ? `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n';
    return new Response(body, {headers:{'content-type':'text/plain; charset=utf-8'}});
  }
  if (pathname === '/sitemap.xml') {
    const paths = ['/', '/catalog', '/categories', '/faq', '/guides',
                   ...guides.map(([slug]) => '/guides/' + slug),
                   ...faq.map(([slug]) => '/faq/' + slug)];
    const entries = paths.map(path => `<url><loc>${site}${path}</loc></url>`).join('');
    return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`,
      {headers:{'content-type':'application/xml; charset=utf-8'}});
  }
  if (pathname === '/favicon.png') {
    return new Response(Uint8Array.from(atob(favicon), character => character.charCodeAt(0)), {
      headers:{'content-type':'image/png','cache-control':'public, max-age=86400'}
    });
  }
  if (pathname === '/logo.svg') return new Response(logo, {headers:{'content-type':'image/svg+xml','cache-control':'public, max-age=86400'}});

  const guide = guides.find(item => pathname === '/guides/' + item[0]);
  const question = faq.find(item => pathname === '/faq/' + item[0]);
  if (!['/','/catalog','/categories','/guides','/faq'].includes(pathname) && !guide && !question) {
    return new Response('Not found', {status:404});
  }
  const selected = url.searchParams.get('lang');
  const lang = Object.hasOwn(copy, selected) ? selected : 'en';
  const [title,query,search,sections,latest,all,register,buy,unavailable] = copy[lang].split('|').map(escape);
  const [home,,language,sourceLabel,english] = navigation[lang].split('|').map(escape);
  const translate = value => escape(editorialTranslations[lang]?.[editorialKeys.get(value)] ?? value);
  const contentLanguage = editorialTranslations[lang] ? lang : 'en';
  const editorialNote = contentLanguage === lang ? '' : `<p class="note">${english}</p>`;
  const [faqLabel, seoLabel] = editorialLabels[lang].map(escape);
  const local = (path, page) => `${path}${page ? '?page='+page+'&amp;lang=' : '?lang='}${lang}`;
  const nav = (path, label) => `<a href="${local(path)}" ${pathname === path || (path !== '/' && pathname.startsWith(path+'/')) ? 'aria-current="page"' : ''}>${label}</a>`;
  const searchBox = `<form class="search" role="search" action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input name="keywords" type="search" aria-label="${query}" placeholder="${query}" required><button class="button">${search}</button></form>`;
  const options = Object.keys(copy).map(code => {
    const label = ({zh:'简体中文',ga:'Gaeilge',mt:'Malti'})[code] ?? new Intl.DisplayNames([code], {type:'language'}).of(code);
    return `<option value="${code}" ${code === lang ? 'selected' : ''}>${escape(label)} · ${code.toUpperCase()}</option>`;
  }).join('');
  const guideCard = item => `<a href="${local('/guides/'+item[0])}" lang="${contentLanguage}"><strong>${translate(item[1])}</strong></a>`;
  const faqCard = item => `<a href="${local('/faq/'+item[0])}" lang="${contentLanguage}"><strong>${translate(item[1])}</strong></a>`;
  const heading = (label, link, linkLabel = all) => `<div class="heading"><h2>${label}</h2>${link ? `<a href="${link}">${linkLabel}</a>` : ''}</div>`;
  const pager = (count, size) => {
    const pages = Math.ceil(count/size);
    const page = Math.max(1,Math.min(pages,Number.parseInt(url.searchParams.get('page'),10)||1));
    const controls = Array.from({length:pages}, (_,i) => `<a class="chip" href="${local(pathname,i+1)}" ${i+1 === page ? 'aria-current="page"' : ''}>${i+1}</a>`).join('');
    return {offset:(page-1)*size, html:`<nav class="pager">${controls}</nav>`};
  };
  let pageTitle = title;
  let description = '';
  let body;
  if (guide) {
    pageTitle = translate(guide[1]);
    description = translate(guide[4][1]);
    const refs = new Set([guide[3], 'help']);
    if (guide[0] === 'product-link') refs.add('listing');
    body = `<div class="subpage compact"><a class="back" href="${local('/guides')}">${seoLabel}</a>${editorialNote}<article class="article-body" lang="${contentLanguage}"><h1>${pageTitle}</h1>${guide.slice(4).map(([name,text]) => `<section><h2>${translate(name)}</h2><p>${translate(text)}</p></section>`).join('')}</article><div class="references">${sourceLabel} · ${[...refs].map(key => `<a href="${sources[key]}">${key === 'listing' ? translate('Original CNFansSP listing') : key === 'help' ? translate('Official help') : key === 'calculator' ? translate('Open OrientDig') : new URL(sources[key]).hostname}</a>`).join(' · ')}</div></div>`;
  } else if (question) {
    pageTitle = translate(question[1]);
    description = translate(question[2]);
    body = `<div class="subpage compact"><a class="back" href="${local('/faq')}">${faqLabel}</a>${editorialNote}<article class="article-body" lang="${contentLanguage}"><h1>${pageTitle}</h1><p class="faq-answer">${translate(question[2])}</p></article><div class="editorial">${guideCard(guides.find(item => item[0] === question[3]))}</div></div>`;
  } else if (pathname === '/faq' || pathname === '/guides') {
    const isFaq = pathname === '/faq';
    const entries = isFaq ? faq : guides;
    const size = isFaq ? 8 : 5;
    const paging = pager(entries.length,size);
    pageTitle = isFaq ? faqLabel : seoLabel;
    body = `<div class="subpage compact"><h1>${pageTitle}</h1>${editorialNote}<div class="editorial">${entries.slice(paging.offset,paging.offset+size).map(isFaq ? item => `<details name="faq-list" lang="${contentLanguage}"><summary>${translate(item[1])}</summary><p>${translate(item[2])}</p>${guideCard(guides.find(guide => guide[0] === item[3]))}</details>` : guideCard).join('')}</div>${paging.html}</div>`;
  } else {
    const [catalog,purchase] = await Promise.all([
      readCatalog().catch(() => ({categories:[],products:[]})),
      pathname === '/categories' ? '' : buyLink().catch(() => '')
    ]);
    const names = categoryLabels[lang]?.split('|');
    const categoryLinks = catalog.categories.map(item => {
      const path = new URL(item.url).pathname.replace(/^\/|\/$/g, '').toLowerCase();
      const label = names?.[categoryPaths.indexOf(path)] ?? item.name.trim();
      return `<a class="chip" href="${escape(item.url)}">${escape(label)}</a>`;
    }).join('') || `<a class="chip" href="${main}/AllProducts/">${all}</a>`;
    const cards = catalog.products.filter(item => pathname !== '/' || new URL(item.url).pathname !== '/AllProducts/6667.html').slice(0, 8).map((item,i) => `<article class="card"><a href="${escape(item.url)}"><img ${i > 3 ? 'loading="lazy"' : ''} src="${escape(item.image)}" alt="${escape(item.name)}" width="280" height="280"><div><strong>${escape(item.name)}</strong>${item.price.trim() ? `<span class="price">¥${escape(item.price.trim())}</span>` : ''}</div></a>${purchase && new URL(item.url).pathname === '/AllProducts/6667.html' ? `<a class="purchase" rel="nofollow" href="${escape(purchase)}">${buy}</a>` : ''}</article>`).join('') || `<p class="note">${unavailable}</p>`;
    if (pathname === '/categories') {
      pageTitle = sections;
      body = `<div class="subpage compact"><h1>${sections}</h1><div class="catalog-categories">${categoryLinks}</div></div>`;
    } else if (pathname === '/catalog') {
      body = `<div class="subpage catalog-layout"><h1>${title}</h1>${searchBox}${heading(latest,main+'/AllProducts/')}<div class="grid">${cards}</div></div>`;
    } else {
      const feature = catalog.products.find(item => new URL(item.url).pathname === '/AllProducts/6667.html');
      const featured = feature ? `<article class="hero-feature">
        <a href="${escape(feature.url)}"><img src="${escape(feature.image)}" alt="${escape(feature.name)}" width="360" height="235"></a>
        <div><a href="${escape(feature.url)}"><strong>${escape(feature.name)}</strong><br><small>ID7632511460</small></a>
        ${purchase ? `<a class="purchase" rel="nofollow" href="${escape(purchase)}">${buy}</a>` : ''}</div>
      </article>` : '';
      body = `<section class="hero"><div class="hero-copy"><p>CNFansSP</p><h1>OrientDig<br>${title}</h1>${searchBox}</div>${featured}</section>
<section>${heading(sections,local('/categories'))}<div class="chips">${categoryLinks}</div></section>
<section>${heading(latest,main+'/AllProducts/')}<div class="grid">${cards}</div></section>
<section>${heading(faqLabel,local('/faq'))}<div class="editorial previews">${faq.slice(0,3).map(faqCard).join('')}</div></section>
<section>${heading(seoLabel,local('/guides'))}<div class="editorial previews">${guides.slice(0,3).map(guideCard).join('')}</div></section>`;
    }
  }
  const ga = production && /^G-[A-Z0-9]+$/.test(env.GA4_MEASUREMENT_ID || '') ? env.GA4_MEASUREMENT_ID : '';
  const analytics = ga ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');</script>` : '';
  const canonical = new URL(pathname, site);
  if (lang !== 'en') canonical.searchParams.set('lang', lang);
  if (['/faq','/guides'].includes(pathname) && /^[2-3]$/.test(url.searchParams.get('page') || '')) canonical.searchParams.set('page', url.searchParams.get('page'));
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${escape(canonical.href)}">${analytics}<title>OrientDig · ${pageTitle}</title>${description ? `<meta name="description" content="${description}">` : ''}<link rel="icon" href="/favicon.png" type="image/png"><style>${css}${editorialCSS}</style></head><body>
<header class="top"><nav class="wrap"><a class="brand" href="${local('/')}"><img src="/logo.svg" width="154" height="33" alt="OrientDig"></a><div class="navlinks">${nav('/',home)}${nav('/catalog',title)}${nav('/categories',sections)}${nav('/faq',faqLabel)}${nav('/guides',seoLabel)}</div><div class="actions"><form class="locale" action="${pathname}" method="get">${url.searchParams.has('page') ? `<input type="hidden" name="page" value="${escape(url.searchParams.get('page'))}">` : ''}<select name="lang" aria-label="${language}" onchange="this.form.submit()">${options}</select><noscript><button type="submit" class="button">${language}</button></noscript></form><a class="button" href="${agent}/register">${register}</a></div></nav></header>
<main class="wrap">${body}</main><footer><div class="wrap">OrientDig · <a href="${main}/">${translate('Independent CNFansSP catalog')}</a></div></footer></body></html>`,{headers:{'content-type':'text/html; charset=utf-8',...(!production && {'x-robots-tag':'noindex, nofollow'})}});
}};
