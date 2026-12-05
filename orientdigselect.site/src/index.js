import {articles, faq, sources} from './editorial.js';
import {logo, favicon} from './branding.js';
import {categoryName, productName} from './category-labels.js';
import {translations} from './translations.js';
const main = 'https://cnfanssp.com';
const agent = 'https://orientdig.com';
const origin = 'https://orientdigselect.site';
const languages = {
en:'English|Product catalog|Search CNFansSP for products or browse the latest listings.|Search products|Search|Categories|Latest products|All products|Sign up|Buy on OrientDig|CNFansSP is temporarily unavailable.',
zh:'简体中文|商品目录|在 CNFansSP 搜索商品，或浏览最新上架的商品。|搜索商品|搜索|商品分类|最新商品|全部商品|注册|去 OrientDig 购买|暂时无法连接 CNFansSP。',
de:'Deutsch|Produktkatalog|Suche auf CNFansSP oder entdecke neue Angebote.|Produkte suchen|Suchen|Kategorien|Neue Produkte|Alle Produkte|Registrieren|Bei OrientDig kaufen|CNFansSP ist vorübergehend nicht erreichbar.',
es:'Español|Catálogo de productos|Busca en CNFansSP o consulta los últimos productos.|Buscar productos|Buscar|Categorías|Últimos productos|Todos los productos|Registrarse|Comprar en OrientDig|CNFansSP no está disponible temporalmente.',
fr:'Français|Catalogue de produits|Recherchez sur CNFansSP ou découvrez les dernières annonces.|Rechercher des produits|Rechercher|Catégories|Derniers produits|Tous les produits|Créer un compte|Acheter sur OrientDig|CNFansSP est temporairement indisponible.',
it:'Italiano|Catalogo prodotti|Cerca su CNFansSP o sfoglia le ultime inserzioni.|Cerca prodotti|Cerca|Categorie|Ultimi prodotti|Tutti i prodotti|Registrati|Acquista su OrientDig|CNFansSP non è disponibile al momento.',
pl:'Polski|Katalog produktów|Szukaj w CNFansSP lub przeglądaj najnowsze oferty.|Szukaj produktów|Szukaj|Kategorie|Najnowsze produkty|Wszystkie produkty|Zarejestruj się|Kup na OrientDig|CNFansSP jest chwilowo niedostępny.',
pt:'Português|Catálogo de produtos|Pesquise na CNFansSP ou veja os artigos mais recentes.|Pesquisar produtos|Pesquisar|Categorias|Últimos produtos|Todos os produtos|Criar conta|Comprar na OrientDig|A CNFansSP está temporariamente indisponível.',
ro:'Română|Catalog de produse|Caută pe CNFansSP sau vezi cele mai noi produse.|Caută produse|Caută|Categorii|Produse noi|Toate produsele|Înregistrare|Cumpără pe OrientDig|CNFansSP este temporar indisponibil.',
sv:'Svenska|Produktkatalog|Sök på CNFansSP eller bläddra bland nya produkter.|Sök produkter|Sök|Kategorier|Nya produkter|Alla produkter|Skapa konto|Köp på OrientDig|CNFansSP är tillfälligt otillgängligt.',
nl:'Nederlands|Productcatalogus|Zoek op CNFansSP of bekijk het nieuwste aanbod.|Producten zoeken|Zoeken|Categorieën|Nieuwe producten|Alle producten|Registreren|Kopen op OrientDig|CNFansSP is tijdelijk niet beschikbaar.',
da:'Dansk|Produktkatalog|Søg på CNFansSP, eller se de nyeste produkter.|Søg efter produkter|Søg|Kategorier|Nyeste produkter|Alle produkter|Opret konto|Køb på OrientDig|CNFansSP er midlertidigt utilgængelig.',
fi:'Suomi|Tuoteluettelo|Hae CNFansSP:stä tai selaa uusimpia tuotteita.|Hae tuotteita|Hae|Kategoriat|Uusimmat tuotteet|Kaikki tuotteet|Rekisteröidy|Osta OrientDigissä|CNFansSP ei ole tilapäisesti käytettävissä.',
el:'Ελληνικά|Κατάλογος προϊόντων|Αναζητήστε στο CNFansSP ή δείτε τις νέες καταχωρίσεις.|Αναζήτηση προϊόντων|Αναζήτηση|Κατηγορίες|Νέα προϊόντα|Όλα τα προϊόντα|Εγγραφή|Αγορά στο OrientDig|Το CNFansSP δεν είναι προσωρινά διαθέσιμο.',
cs:'Čeština|Katalog produktů|Hledejte na CNFansSP nebo si prohlédněte novinky.|Vyhledat produkty|Hledat|Kategorie|Nejnovější produkty|Všechny produkty|Registrace|Koupit na OrientDig|CNFansSP je dočasně nedostupný.',
hu:'Magyar|Termékkatalógus|Keress a CNFansSP-n, vagy böngéssz a legújabb termékek között.|Termékek keresése|Keresés|Kategóriák|Legújabb termékek|Összes termék|Regisztráció|Vásárlás az OrientDigen|A CNFansSP átmenetileg nem érhető el.',
bg:'Български|Каталог на продукти|Търсете в CNFansSP или разгледайте най-новите продукти.|Търсене на продукти|Търсене|Категории|Най-нови продукти|Всички продукти|Регистрация|Купете в OrientDig|CNFansSP временно не е достъпен.',
sk:'Slovenčina|Katalóg produktov|Vyhľadajte na CNFansSP alebo si pozrite novinky.|Vyhľadať produkty|Hľadať|Kategórie|Najnovšie produkty|Všetky produkty|Registrácia|Kúpiť na OrientDig|CNFansSP je dočasne nedostupný.',
hr:'Hrvatski|Katalog proizvoda|Pretražite CNFansSP ili pregledajte najnovije proizvode.|Pretraži proizvode|Pretraži|Kategorije|Najnoviji proizvodi|Svi proizvodi|Registracija|Kupi na OrientDigu|CNFansSP je privremeno nedostupan.',
sl:'Slovenščina|Katalog izdelkov|Iščite na CNFansSP ali si oglejte najnovejše izdelke.|Iskanje izdelkov|Išči|Kategorije|Najnovejši izdelki|Vsi izdelki|Registracija|Kupi na OrientDigu|CNFansSP začasno ni na voljo.',
lt:'Lietuvių|Produktų katalogas|Ieškokite CNFansSP arba peržiūrėkite naujausius produktus.|Ieškoti produktų|Ieškoti|Kategorijos|Naujausi produktai|Visi produktai|Registruotis|Pirkti per OrientDig|CNFansSP laikinai nepasiekiamas.',
lv:'Latviešu|Preču katalogs|Meklējiet CNFansSP vai aplūkojiet jaunākās preces.|Meklēt preces|Meklēt|Kategorijas|Jaunākās preces|Visas preces|Reģistrēties|Pirkt OrientDig|CNFansSP īslaicīgi nav pieejams.',
et:'Eesti|Tootekataloog|Otsi CNFansSP-st või vaata uusimaid tooteid.|Otsi tooteid|Otsi|Kategooriad|Uusimad tooted|Kõik tooted|Registreeru|Osta OrientDigist|CNFansSP pole ajutiselt saadaval.',
ga:'Gaeilge|Catalóg táirgí|Cuardaigh ar CNFansSP nó féach ar na táirgí is déanaí.|Cuardaigh táirgí|Cuardaigh|Catagóirí|Táirgí is déanaí|Gach táirge|Cláraigh|Ceannaigh ar OrientDig|Níl CNFansSP ar fáil faoi láthair.',
mt:'Malti|Katalgu tal-prodotti|Fittex fuq CNFansSP jew ara l-aħħar prodotti.|Fittex prodotti|Fittex|Kategoriji|L-aħħar prodotti|Il-prodotti kollha|Irreġistra|Ixtri fuq OrientDig|CNFansSP mhux disponibbli bħalissa.'
};
const escape = value => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function decode(value) {
  return value.replace(/&(?:amp|quot|lt|gt|apos|#39|nbsp);/g, entity => ({'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&apos;':"'",'&#39;':"'",'&nbsp;':' '})[entity]);
}
function readCatalog(html) {
  const categorySection = html.match(/<section[^>]*class="[^"]*categories[^"]*"[^>]*>[\s\S]*?<\/section>/i)?.[0] ?? '';
  const categories = [...categorySection.matchAll(/href="(?:https:\/\/(?:www\.)?cnfanssp\.com)?(\/[\w-]+\/)"[^>]*>[\s\S]*?<h3[^>]*>([^<]+)<\/h3>/gi)]
    .map(([, path, title]) => ({path, title:decode(title.trim())}));
  const cards = html.split(/<div class="product-card[^"]*">/).slice(1,13);
  const products = cards.flatMap(card => {
    const path = card.match(/href="(\/AllProducts\/\d+\.html)"/i)?.[1];
    const title = card.match(/<h3[^>]*>([^<]+)<\/h3>/i)?.[1];
    const image = card.match(/data-src="(\/uploads\/[^"]+)"/i)?.[1];
    const price = card.match(/class="product-price">([^<]+)</i)?.[1];
    return path && title && image ? [{path, title:decode(title.trim()), image, price:decode(price?.trim() ?? '')}] : [];
  });
  return {categories, products};
}
async function loadCatalog() {
  const response = await fetch(main + '/', {signal:AbortSignal.timeout(9000)});
  if (!response.ok) throw new Error('Catalog HTTP ' + response.status);
  return readCatalog(await response.text());
}
const samplePath = '/AllProducts/6667.html';
const buyLink = agent + '/product/?shop_type=weidian&id=7632511460';
const labels = {
  en:['FAQ','Guides','Home','Language','Sources','Related guide','Tracking','Catalog','Orders','Inspection','Shipping'],
  zh:['常见问题','购物指南','首页','语言','资料来源','相关指南','物流追踪','商品目录','注册与下单','仓库质检','国际运费'],
  de:['Fragen','Ratgeber','Startseite','Sprache','Quellen','Ratgeber','Sendung','Katalog','Bestellungen','Prüfung','Versand'],
  es:['Preguntas frecuentes','Guías','Inicio','Idioma','Fuentes','Guía relacionada','Seguimiento','Catálogo','Pedidos','Inspección','Envío'],
  fr:['Questions fréquentes','Guides','Accueil','Langue','Sources','Guide associé','Suivi','Catalogue','Commandes','Contrôle','Livraison'],
  it:['Domande frequenti','Guide','Home','Lingua','Fonti','Guida correlata','Tracciamento','Catalogo','Ordini','Controllo','Spedizione'],
  pl:['Pytania','Poradniki','Strona główna','Język','Źródła','Powiązany poradnik','Śledzenie','Katalog','Zamówienia','Kontrola','Wysyłka'],
  pt:['Perguntas frequentes','Guias','Início','Idioma','Fontes','Guia relacionado','Rastreio','Catálogo','Pedidos','Inspeção','Envio'],
  ro:['Întrebări frecvente','Ghiduri','Acasă','Limbă','Surse','Ghid asociat','Urmărire','Catalog','Comenzi','Inspecție','Livrare'],
  sv:['Vanliga frågor','Guider','Hem','Språk','Källor','Relaterad guide','Spårning','Katalog','Beställningar','Kontroll','Frakt'],
  nl:['Veelgestelde vragen','Gidsen','Home','Taal','Bronnen','Gerelateerde gids','Volgen','Catalogus','Bestellingen','Inspectie','Verzending'],
  da:['Ofte stillede spørgsmål','Vejledninger','Forside','Sprog','Kilder','Relateret vejledning','Sporing','Katalog','Ordrer','Kontrol','Forsendelse'],
  fi:['Usein kysytyt kysymykset','Oppaat','Etusivu','Kieli','Lähteet','Aiheeseen liittyvä opas','Seuranta','Luettelo','Tilaukset','Tarkastus','Toimitus'],
  el:['Συχνές ερωτήσεις','Οδηγοί','Αρχική','Γλώσσα','Πηγές','Σχετικός οδηγός','Παρακολούθηση','Κατάλογος','Παραγγελίες','Έλεγχος','Αποστολή'],
  cs:['Časté dotazy','Návody','Domů','Jazyk','Zdroje','Související návod','Sledování','Katalog','Objednávky','Kontrola','Doprava'],
  hu:['Gyakori kérdések','Útmutatók','Főoldal','Nyelv','Források','Kapcsolódó útmutató','Követés','Katalógus','Rendelések','Ellenőrzés','Szállítás'],
  bg:['Често задавани въпроси','Ръководства','Начало','Език','Източници','Свързано ръководство','Проследяване','Каталог','Поръчки','Проверка','Доставка'],
  sk:['Časté otázky','Návody','Domov','Jazyk','Zdroje','Súvisiaci návod','Sledovanie','Katalóg','Objednávky','Kontrola','Doprava'],
  hr:['Česta pitanja','Vodiči','Početna','Jezik','Izvori','Povezani vodič','Praćenje','Katalog','Narudžbe','Pregled','Dostava'],
  sl:['Pogosta vprašanja','Vodniki','Domov','Jezik','Viri','Sorodni vodnik','Sledenje','Katalog','Naročila','Pregled','Dostava'],
  lt:['Dažnai užduodami klausimai','Vadovai','Pradžia','Kalba','Šaltiniai','Susijęs vadovas','Sekimas','Katalogas','Užsakymai','Patikra','Pristatymas'],
  lv:['Biežāk uzdotie jautājumi','Ceļveži','Sākums','Valoda','Avoti','Saistītais ceļvedis','Izsekošana','Katalogs','Pasūtījumi','Pārbaude','Piegāde'],
  et:['Korduma kippuvad küsimused','Juhendid','Avaleht','Keel','Allikad','Seotud juhend','Jälgimine','Kataloog','Tellimused','Kontroll','Tarne'],
  ga:['Ceisteanna coitianta','Treoracha','Baile','Teanga','Foinsí','Treoir ghaolmhar','Rianú','Catalóg','Orduithe','Cigireacht','Seoladh'],
  mt:['Mistoqsijiet frekwenti','Gwidi','Bidu','Lingwa','Sorsi','Gwida relatata','Traċċar','Katalgu','Ordnijiet','Spezzjoni','Tbaħħir']
};
const localized = (lang, page = '') => '/' + (lang === 'en' ? '' : lang + '/') + page;
const editorialLanguage = lang => lang === 'zh' || translations[lang] ? lang : 'en';
const editorialText = (lang, english, chinese) =>
  lang === 'zh' ? chinese : translations[lang]?.[english] ?? english;
const articleTitle = (article, lang) => editorialText(lang,article[2],article[3]);
const articleUrl = (lang, slug) => localized(lang, 'guides/'+slug+'/');

const pageStyle = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#f3f5f1;color:#152820;font:16px/1.5 system-ui,sans-serif}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}button,input,select{font:inherit}button,select{cursor:pointer}.wrap{width:min(1152px,calc(100% - 40px));margin:auto}header{background:#fdfefa;border-bottom:1px solid #dbe4db}.bar,.links,.heading,.search,.tags{display:flex;align-items:center;gap:16px}.bar{justify-content:space-between;min-height:74px}.brand{font-weight:850;font-size:24px;letter-spacing:-.06em}.brand span{color:#24764f}.links{flex-wrap:wrap;font-size:14px;font-weight:650}select{max-width:145px;border:1px solid #cbd8cd;border-radius:8px;background:#fff;padding:8px;color:inherit}.signup,.search button{border:0;border-radius:8px;background:#d8f580;color:#14271e;font-weight:750;padding:10px 16px}.hero{margin:24px auto 32px;padding:clamp(25px,6vw,70px);border-radius:22px;background:#143b2b;color:#fff}.source{color:#d8f580;font-weight:700}.hero h1{font-size:clamp(42px,7vw,82px);line-height:1.04;letter-spacing:-.065em;margin:14px 0}.hero p{margin:0 0 24px;color:#dce9db}.search{max-width:660px;background:#fff;padding:6px;border-radius:12px;gap:6px}.search input{width:100%;min-width:0;border:0;padding:9px;color:#12281d}.heading{justify-content:space-between;align-items:baseline}.heading a,.buy{color:#175d40;font-weight:700}.heading h2{font-size:clamp(24px,4vw,34px);margin:0 0 14px;letter-spacing:-.04em}.tags{flex-wrap:wrap;gap:8px;margin:0 0 32px}.tags a{background:#fff;border:1px solid #dbe4db;border-radius:20px;padding:6px 13px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.card{background:#fff;border:1px solid #dbe4db;border-radius:14px;overflow:hidden}.card img{display:block;width:100%;aspect-ratio:4/3;object-fit:contain;background:#e8eee9}.card-body{display:grid;gap:5px;padding:12px}.card strong{overflow-wrap:anywhere}.price{color:#476257}.buy{font-size:.9rem}footer{margin-top:36px;border-top:1px solid #dbe4db;padding:20px 0 30px;color:#476257}@media(max-width:760px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.bar{gap:8px;min-height:64px}.links{gap:7px}.links .nav{display:none}.wrap{width:calc(100% - 24px)}select{max-width:110px}.brand{font-size:20px}.signup{padding:8px 10px}}
.brand svg{display:block;width:clamp(114px,18vw,184px);height:auto}
.bar{gap:14px}.links{justify-content:flex-end}
.section-gap{margin-top:28px}.editorial{padding-top:22px;max-width:820px;min-height:max(380px,55svh)}
.editorial h1{font-size:clamp(32px,5vw,54px);line-height:1.1;letter-spacing:-.045em;overflow-wrap:anywhere;margin:14px 0 20px}
.editorial h2{font-size:clamp(20px,3vw,26px);line-height:1.2;margin:22px 0 6px}
.editorial p{max-width:68ch;margin:0 0 16px}
.crumb{font-size:14px;font-weight:700;color:#175d40}
.teasers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.teaser,.guide-list a,details{display:block;background:#fff;border:1px solid #dbe4db;border-radius:10px;padding:12px 14px;font-weight:650;overflow-wrap:anywhere}
.guide-list{list-style:none;display:grid;gap:7px;padding:0;margin:0}.guide-list li{margin:0}
details+details{margin-top:7px}details a{color:#175d40;text-decoration:underline}
details p{margin:10px 0 5px;font-weight:400}summary{cursor:pointer;padding:2px 0}
.topics,.refs{display:flex;flex-wrap:wrap;gap:7px 12px;margin:0 0 16px}
.topics a{padding:5px 10px;border:1px solid #cbd8cd;border-radius:20px;font-size:14px}
.topics [aria-current]{background:#143b2b;color:white}.refs a{color:#175d40;text-decoration:underline;font-size:14px}.source-details{margin-top:20px}
@media(max-width:760px){header .bar{display:grid;grid-template-columns:auto 1fr;padding-block:9px;min-height:auto}.links{display:contents}.languages{grid-column:2;grid-row:1;justify-self:end}.nav-pages{grid-column:1/-1;display:flex;align-items:center;flex-wrap:wrap;gap:4px 13px}.nav-pages a{padding-block:5px}.teasers{grid-template-columns:1fr}.hero{margin-top:12px;margin-bottom:20px}.tags{margin-bottom:21px}.grid .card:nth-child(n+7){display:none}.section-gap{margin-top:22px}.editorial{padding-top:14px}.editorial h1{margin:10px 0 14px}.editorial h2{margin-top:16px}.editorial p{margin-bottom:12px}footer{margin-top:24px;padding:14px 0}.card img{aspect-ratio:4/3}}
@media(min-width:761px){.nav-pages{display:flex;align-items:center;gap:13px}.languages{order:2}}
`;

function layout(lang, heading, page, content) {
  const canonical = origin + localized(lang,page);
  const alternates = Object.keys(languages).map(code => `<link rel="alternate" hreflang="${code}" href="${origin}${localized(code,page)}">`).join('');
  const [, title, , , , category, , all, register] = languages[lang].split('|');
  const [questions, guides, home, language] = labels[lang];
  const links = Object.entries(languages).map(([code,row]) => {
    const url = localized(code,page);
    return `<option value="${url}"${code === lang ? ' selected' : ''}>${row.split('|')[0]}</option>`;
  }).join('');
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="${canonical}">${alternates}<link rel="alternate" hreflang="x-default" href="${origin}${localized('en',page)}"><title>${escape(heading)} | OrientDig</title><link rel="icon" href="/favicon.ico" type="image/png"><style>${pageStyle}</style></head><body>
<header><div class="wrap bar"><a class="brand" href="${localized(lang)}" aria-label="OrientDig · ${escape(home)}">${logo}</a><nav class="links"><select class="languages" aria-label="${escape(language)}" onchange="location.assign(this.value+location.hash)">${links}</select><div class="nav-pages"><a href="${localized(lang)}">${home}</a><a href="${localized(lang,'categories/')}">${category}</a><a href="${localized(lang,'products/')}">${title}</a><a href="${localized(lang,'faq/')}">${questions}</a><a href="${localized(lang,'guides/')}">${guides}</a><a class="signup" href="${sources.register}">${register}</a></div></nav></div></header>
${content}<footer><div class="wrap"><a href="${main}">CNFansSP</a> · <a href="${agent}">OrientDig</a> · <a href="${main}/AllProducts/">${all}</a></div></footer></body></html>`;
}
function renderCategories(lang, catalog) {
  const [, , , , , category, , all, , , error] = languages[lang].split('|');
  return `<section><div class="heading"><h2>${category}</h2><a href="${sources.catalog}">${all}</a></div>
  ${catalog.categories.length ? `<div class="tags">${catalog.categories.map(({path,title}) => `<a href="${main}${escape(path)}">${escape(categoryName(lang,path,title))}</a>`).join('')}</div>` : `<p>${error}</p>`}</section>`;
}
function renderProducts(lang, catalog) {
  const [, , , , , , latest, all, , buy, error] = languages[lang].split('|');
  return `<section><div class="heading"><h2>${latest}</h2><a href="${sources.catalog}">${all}</a></div>${catalog.products.length ? `<div class="grid">${catalog.products.map(product => `<article class="card"><a href="${main}${product.path}"><img loading="lazy" src="${main}${escape(product.image)}" alt="${escape(productName(lang,product.title))}"></a><div class="card-body"><a href="${main}${product.path}"><strong>${escape(productName(lang,product.title))}</strong></a>${product.price ? `<span class="price">${escape(product.price)}</span>` : ''}${product.path === samplePath ? `<a class="buy" href="${escape(buyLink)}">${buy}</a>` : ''}</div></article>`).join('')}</div>` : `<p>${error}</p>`}</section>`;
}
function teasers(lang, heading, url, items) {
  return `<section class="section-gap"><div class="heading"><h2><a href="${url}">${heading}</a></h2></div><div class="teasers" lang="${editorialLanguage(lang)}">${items.map(([link,text]) => `<a class="teaser" href="${link}">${escape(text)}</a>`).join('')}</div></section>`;
}
function render(lang, catalog) {
  const [,title,description,placeholder,search] = languages[lang].split('|');
  const [questions,guides] = labels[lang];
  const topQuestions = faq[0][1].slice(0,3).map((item,i) => [localized(lang,'faq/#question-'+(i+1)),editorialText(lang,item[0],item[2])]);
  const topGuides = articles.slice(0,3).map(article => [articleUrl(lang,article[0]),articleTitle(article,lang)]);
  return layout(lang,title,'',`<main><section class="wrap hero"><a class="source" href="${main}">CNFansSP</a><h1>${title}</h1><p>${description}</p><form class="search" action="${main}/search.html" method="get"><input type="hidden" name="channelid" value="2"><input type="search" name="keywords" required aria-label="${placeholder}" placeholder="${placeholder}"><button>${search}</button></form></section><div class="wrap">${renderCategories(lang,catalog)}${renderProducts(lang,catalog)}${teasers(lang,questions,localized(lang,'faq/'),topQuestions)}${teasers(lang,guides,localized(lang,'guides/'),topGuides)}</div></main>`);
}
function faqPage(lang, group, page) {
  const [questions, , home, , , related, ...topics] = labels[lang];
  const tabs = faq.map(([slug],i) => `<a href="${localized(lang,i === 0 ? 'faq/' : 'faq/'+slug+'/')}"${slug === group[0] ? ' aria-current="page"' : ''}>${topics[i]}</a>`).join('');
  const entries = group[1].map(([q,a,zq,za,slug],i) => `<details id="question-${i+1}"><summary lang="${editorialLanguage(lang)}">${escape(editorialText(lang,q,zq))}</summary><p lang="${editorialLanguage(lang)}">${escape(editorialText(lang,a,za))}</p><a href="${articleUrl(lang,slug)}">${related}</a></details>`).join('');
  return layout(lang,questions,page,`<main class="wrap editorial"><a class="crumb" href="${localized(lang)}">${home}</a><h1>${questions}</h1><nav class="topics" aria-label="${escape(questions)}">${tabs}</nav>${entries}<script>const id=location.hash.slice(1);const question=document.getElementById(id);if(question instanceof HTMLDetailsElement)question.open=true;</script></main>`);
}
function guidesPage(lang, article, page) {
  const [,guides,home,,references] = labels[lang];
  if (!article) {
    const list = articles.map(entry => `<li><a href="${articleUrl(lang,entry[0])}">${escape(articleTitle(entry,lang))}</a></li>`).join('');
    return layout(lang,guides,page,`<main class="wrap editorial"><a class="crumb" href="${localized(lang)}">${home}</a><h1>${guides}</h1><ul class="guide-list" lang="${editorialLanguage(lang)}">${list}</ul></main>`);
  }
  const title = articleTitle(article,lang);
  const sections = article.slice(5,8).map(([heading,body],i) => {
    const [zhHeading,zhBody] = article[8+i];
    return `<section><h2>${escape(editorialText(lang,heading,zhHeading))}</h2><p>${escape(editorialText(lang,body,zhBody))}</p></section>`;
  }).join('');
  const refs = article[4].split(' ').map(key => {
    const url = new URL(sources[key]);
    return `<a href="${url.href}">${url.hostname}${url.pathname === '/' ? '' : url.pathname}</a>`;
  }).join('');
  return layout(lang,title,page,`<main class="wrap editorial"><a class="crumb" href="${localized(lang,'guides/')}">${guides}</a><article lang="${editorialLanguage(lang)}"><h1>${escape(title)}</h1>${sections}</article><details class="source-details"><summary>${references}</summary><div class="refs">${refs}</div></details></main>`);
}

export {readCatalog, render};
export default {
  async fetch(request, env) {
    const {pathname} = new URL(request.url);
    if (pathname === '/robots.txt') {
      return new Response(`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`,{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (pathname === '/sitemap.xml') {
      const sections = ['', 'categories/', 'products/', 'faq/', 'guides/',
        ...faq.slice(1).map(([slug]) => 'faq/'+slug+'/'),
        ...articles.map(([slug]) => 'guides/'+slug+'/')];
      const entries = Object.keys(languages).flatMap(lang => sections.map(section =>
        `<url><loc>${origin}${localized(lang,section)}</loc></url>`));
      return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`,
        {headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=3600'}});
    }
    if (pathname === '/favicon.ico') {
      return new Response(Uint8Array.from(atob(favicon),char => char.charCodeAt(0)), {
        headers: {'Content-Type':'image/png','Cache-Control':'public, max-age=86400'}
      });
    }
    const parts = pathname.split('/').filter(Boolean);
    const lang = /^[a-z]{2}$/.test(parts[0] ?? '') ? parts.shift() : 'en';
    const [section,slug] = parts;
    const notFound = () => new Response('Not found',{status:404});
    if (!Object.hasOwn(languages,lang) || parts.length > 2) return notFound();
    const page = parts.length ? parts.join('/')+'/' : '';
    let html;
    if (section === 'faq') {
      const group = faq.find(([key]) => key === (slug ?? faq[0][0]));
      if (!group) return notFound();
      html = faqPage(lang,group,page);
    } else if (section === 'guides') {
      const article = articles.find(([key]) => key === slug);
      if (slug && !article) return notFound();
      html = guidesPage(lang,article,page);
    } else if (!slug && (!section || section === 'products' || section === 'categories')) {
      const catalog = await loadCatalog().catch(() => ({categories:[],products:[]}));
      const [,title,,, ,category] = languages[lang].split('|');
      if (!section) html = render(lang,catalog);
      else if (section === 'categories') html = layout(lang,category,page,`<main class="wrap editorial">${renderCategories(lang,catalog)}</main>`);
      else html = layout(lang,title,page,`<main class="wrap editorial">${renderProducts(lang,catalog)}</main>`);
    } else return notFound();
    const canonicalPath = localized(lang, section === 'faq' && slug === faq[0][0] ? 'faq/' : page);
    if (pathname !== canonicalPath) return Response.redirect(origin+canonicalPath,301);
    const onDomain = new URL(request.url).hostname === new URL(origin).hostname;
    const measurementId = env?.GA_MEASUREMENT_ID;
    if (onDomain && typeof measurementId === 'string' && /^G-[A-Z0-9]+$/.test(measurementId)) {
      html = html.replace('</head>',`<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${measurementId}');</script></head>`);
    }
    const headers = {'Content-Type':'text/html; charset=utf-8','Content-Language':lang};
    if (!onDomain) headers['X-Robots-Tag'] = 'noindex';
    return new Response(html,{headers});
  }
};
