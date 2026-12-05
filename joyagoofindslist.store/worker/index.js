const origin = 'https://www.cnfanssp.com';
const catalogue = origin + '/AllProducts/';
const sample = catalogue + '6667.html';
const rails = [
  ['shoes', 'Shoes'], ['hoodies-sweaters', 'Sweatshirts'], ['t-shirts', 'T-shirts'],
  ['jackets', 'Jackets'], ['pants-shorts', 'Pants / shorts'], ['jersey', 'Jerseys'],
  ['headwear', 'Headwear'], ['electronics', 'Electronics'], ['other-stuff', 'Other'],
  ['accessories', 'Accessories'], ['short-sets', 'Short sets']
];

const words = {
en:'English|Product directory|Browse CNFansSP products and open the original listing before ordering through JoyaGoo.|Search products|Search|Browse all|Categories|From CNFansSP|Product details|Buy on JoyaGoo|Register|Catalog source|Product ID|Catalog temporarily unavailable',
zh:'简体中文|商品目录|浏览 CNFansSP 商品，查看主站详情，再前往 JoyaGoo 下单。|搜索商品|搜索|浏览全部|商品分类|来自 CNFansSP|商品详情|前往 JoyaGoo 购买|注册|商品来源|商品 ID|目录暂时无法加载',
de:'Deutsch|Produktkatalog|Entdecke CNFansSP-Produkte und öffne das Originalangebot vor deiner Bestellung über JoyaGoo.|Produkte suchen|Suchen|Alle ansehen|Kategorien|Von CNFansSP|Produktdetails|Bei JoyaGoo kaufen|Registrieren|Katalogquelle|Produkt-ID|Katalog vorübergehend nicht verfügbar',
es:'Español|Catálogo de productos|Explora productos de CNFansSP y abre la ficha original antes de pedir en JoyaGoo.|Buscar productos|Buscar|Ver todo|Categorías|De CNFansSP|Detalles del producto|Comprar en JoyaGoo|Registrarse|Origen del catálogo|ID de producto|Catálogo no disponible temporalmente',
fr:'Français|Catalogue de produits|Parcourez les produits CNFansSP et consultez la fiche d’origine avant de commander via JoyaGoo.|Rechercher des produits|Rechercher|Tout parcourir|Catégories|De CNFansSP|Voir le produit|Acheter sur JoyaGoo|S’inscrire|Source du catalogue|ID du produit|Catalogue temporairement indisponible',
it:'Italiano|Catalogo prodotti|Esplora i prodotti CNFansSP e apri la scheda originale prima di ordinare su JoyaGoo.|Cerca prodotti|Cerca|Vedi tutto|Categorie|Da CNFansSP|Dettagli prodotto|Compra su JoyaGoo|Registrati|Fonte del catalogo|ID prodotto|Catalogo temporaneamente non disponibile',
pl:'Polski|Katalog produktów|Przeglądaj produkty CNFansSP i otwórz oryginalną ofertę przed zamówieniem przez JoyaGoo.|Szukaj produktów|Szukaj|Zobacz wszystko|Kategorie|Z CNFansSP|Szczegóły produktu|Kup przez JoyaGoo|Zarejestruj się|Źródło katalogu|ID produktu|Katalog chwilowo niedostępny',
pt:'Português|Catálogo de produtos|Explore produtos CNFansSP e abra a oferta original antes de encomendar pelo JoyaGoo.|Procurar produtos|Pesquisar|Ver tudo|Categorias|Da CNFansSP|Detalhes do produto|Comprar na JoyaGoo|Registar|Fonte do catálogo|ID do produto|Catálogo temporariamente indisponível',
ro:'Română|Catalog de produse|Explorează produsele CNFansSP și deschide oferta originală înainte de a comanda prin JoyaGoo.|Caută produse|Caută|Vezi tot|Categorii|De la CNFansSP|Detalii produs|Cumpără prin JoyaGoo|Înregistrare|Sursa catalogului|ID produs|Catalog temporar indisponibil',
sv:'Svenska|Produktkatalog|Bläddra bland CNFansSP:s produkter och öppna originalannonsen innan du beställer via JoyaGoo.|Sök produkter|Sök|Visa alla|Kategorier|Från CNFansSP|Produktinformation|Köp via JoyaGoo|Registrera dig|Katalogkälla|Produkt-ID|Katalogen är tillfälligt otillgänglig',
nl:'Nederlands|Productcatalogus|Bekijk CNFansSP-producten en open de originele vermelding voordat je bestelt via JoyaGoo.|Zoek producten|Zoeken|Alles bekijken|Categorieën|Van CNFansSP|Productdetails|Kopen via JoyaGoo|Registreren|Catalogusbron|Product-ID|Catalogus tijdelijk niet beschikbaar',
da:'Dansk|Produktkatalog|Gennemse CNFansSP’s produkter og åbn den oprindelige annonce, før du bestiller via JoyaGoo.|Søg produkter|Søg|Se alle|Kategorier|Fra CNFansSP|Produktdetaljer|Køb via JoyaGoo|Opret konto|Katalogkilde|Produkt-id|Kataloget er midlertidigt utilgængeligt',
fi:'Suomi|Tuoteluettelo|Selaa CNFansSP-tuotteita ja avaa alkuperäinen ilmoitus ennen tilaamista JoyaGoon kautta.|Hae tuotteita|Hae|Näytä kaikki|Kategoriat|CNFansSP:stä|Tuotetiedot|Osta JoyaGoossa|Rekisteröidy|Luettelon lähde|Tuotetunnus|Luettelo ei ole juuri nyt saatavilla',
el:'Ελληνικά|Κατάλογος προϊόντων|Δες τα προϊόντα του CNFansSP και άνοιξε την αρχική καταχώριση πριν παραγγείλεις μέσω JoyaGoo.|Αναζήτηση προϊόντων|Αναζήτηση|Προβολή όλων|Κατηγορίες|Από CNFansSP|Στοιχεία προϊόντος|Αγορά μέσω JoyaGoo|Εγγραφή|Πηγή καταλόγου|Κωδικός προϊόντος|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος',
cs:'Čeština|Katalog produktů|Procházejte produkty CNFansSP a otevřete původní nabídku před objednáním přes JoyaGoo.|Hledat produkty|Hledat|Zobrazit vše|Kategorie|Z CNFansSP|Detail produktu|Koupit přes JoyaGoo|Registrace|Zdroj katalogu|ID produktu|Katalog je dočasně nedostupný',
hu:'Magyar|Termékkatalógus|Böngéssz a CNFansSP termékei között, és rendelés előtt nyisd meg az eredeti adatlapot.|Termékek keresése|Keresés|Összes megtekintése|Kategóriák|A CNFansSP-től|Termékadatok|Vásárlás a JoyaGoo-n|Regisztráció|Katalógus forrása|Termékazonosító|A katalógus átmenetileg nem érhető el',
bg:'Български|Продуктов каталог|Разгледайте продуктите на CNFansSP и отворете оригиналната обява, преди да поръчате чрез JoyaGoo.|Търсене на продукти|Търси|Виж всички|Категории|От CNFansSP|Данни за продукта|Купи чрез JoyaGoo|Регистрация|Източник на каталога|Идентификатор на продукта|Каталогът временно е недостъпен',
sk:'Slovenčina|Katalóg produktov|Prehliadajte produkty CNFansSP a otvorte pôvodnú ponuku pred objednaním cez JoyaGoo.|Hľadať produkty|Hľadať|Zobraziť všetko|Kategórie|Z CNFansSP|Detail produktu|Kúpiť cez JoyaGoo|Registrácia|Zdroj katalógu|ID produktu|Katalóg je dočasne nedostupný',
hr:'Hrvatski|Katalog proizvoda|Pregledaj proizvode CNFansSP i otvori izvornu ponudu prije narudžbe putem JoyaGoo.|Pretraži proizvode|Traži|Prikaži sve|Kategorije|S CNFansSP-a|Detalji proizvoda|Kupi putem JoyaGoo|Registracija|Izvor kataloga|ID proizvoda|Katalog privremeno nije dostupan',
sl:'Slovenščina|Katalog izdelkov|Prebrskaj izdelke CNFansSP in odpri izvirno ponudbo pred naročilom prek JoyaGoo.|Išči izdelke|Išči|Prikaži vse|Kategorije|Iz CNFansSP|Podrobnosti izdelka|Kupi prek JoyaGoo|Registracija|Vir kataloga|ID izdelka|Katalog začasno ni na voljo',
lt:'Lietuvių|Produktų katalogas|Peržiūrėkite CNFansSP produktus ir atverkite originalų skelbimą prieš užsakydami per JoyaGoo.|Ieškoti produktų|Ieškoti|Rodyti viską|Kategorijos|Iš CNFansSP|Produkto informacija|Pirkti per JoyaGoo|Registruotis|Katalogo šaltinis|Produkto ID|Katalogas laikinai nepasiekiamas',
lv:'Latviešu|Produktu katalogs|Pārlūko CNFansSP produktus un pirms pasūtīšanas caur JoyaGoo atver sākotnējo piedāvājumu.|Meklēt produktus|Meklēt|Skatīt visu|Kategorijas|No CNFansSP|Produkta informācija|Pirkt caur JoyaGoo|Reģistrēties|Kataloga avots|Produkta ID|Katalogs īslaicīgi nav pieejams',
et:'Eesti|Tootekataloog|Sirvi CNFansSP tooteid ja ava algne kuulutus enne JoyaGoo kaudu tellimist.|Otsi tooteid|Otsi|Vaata kõiki|Kategooriad|CNFansSP-st|Toote üksikasjad|Osta JoyaGoo kaudu|Registreeru|Kataloogi allikas|Toote ID|Kataloog pole ajutiselt saadaval',
ga:'Gaeilge|Catalóg táirgí|Brabhsáil táirgí CNFansSP agus oscail an bunliostú sula n-ordaíonn tú trí JoyaGoo.|Cuardaigh táirgí|Cuardaigh|Féach ar gach ceann|Catagóirí|Ó CNFansSP|Sonraí táirge|Ceannaigh trí JoyaGoo|Cláraigh|Foinse na catalóige|Aitheantas táirge|Níl an chatalóg ar fáil faoi láthair',
mt:'Malti|Katalgu tal-prodotti|Fittex il-prodotti ta’ CNFansSP u iftaħ il-lista oriġinali qabel tordna permezz ta’ JoyaGoo.|Fittex prodotti|Fittex|Ara kollox|Kategoriji|Minn CNFansSP|Dettalji tal-prodott|Ixtri minn JoyaGoo|Irreġistra|Sors tal-katalgu|ID tal-prodott|Il-katalgu temporanjament mhux disponibbli'
};

const localCategories = {
zh:'鞋类|卫衣|T 恤|夹克|裤装|球衣|帽饰|电子产品|其他',
de:'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen / Shorts|Trikots|Kopfbedeckung|Elektronik|Sonstiges',
es:'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones|Camisetas deportivas|Gorras|Electrónica|Otros',
fr:'Chaussures|Sweats|T-shirts|Vestes|Pantalons / shorts|Maillots|Chapeaux|Électronique|Autres',
it:'Scarpe|Felpe|Magliette|Giacche|Pantaloni|Maglie sportive|Cappelli|Elettronica|Altro',
pl:'Buty|Bluzy|Koszulki|Kurtki|Spodnie|Stroje sportowe|Nakrycia głowy|Elektronika|Inne',
pt:'Calçado|Sweatshirts|T-shirts|Casacos|Calças / calções|Camisolas desportivas|Chapéus|Eletrónica|Outros',
ro:'Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni|Tricouri sportive|Șepci|Electronice|Altele',
sv:'Skor|Tröjor|T-shirts|Jackor|Byxor / shorts|Matchtröjor|Huvudbonader|Elektronik|Övrigt',
nl:'Schoenen|Sweatshirts|T-shirts|Jassen|Broeken / shorts|Sportshirts|Hoofddeksels|Elektronica|Overig',
da:'Sko|Sweatshirts|T-shirts|Jakker|Bukser / shorts|Sportstrøjer|Hovedbeklædning|Elektronik|Andet',
fi:'Kengät|Collegepaidat|T-paidat|Takit|Housut / shortsit|Pelipaidat|Päähineet|Elektroniikka|Muut',
el:'Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια|Αθλητικές φανέλες|Καπέλα|Ηλεκτρονικά|Άλλα',
cs:'Boty|Mikiny|Trička|Bundy|Kalhoty / šortky|Dresy|Pokrývky hlavy|Elektronika|Ostatní',
hu:'Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok|Mezek|Fejfedők|Elektronika|Egyéb',
bg:'Обувки|Суитшърти|Тениски|Якета|Панталони|Екипи|Шапки|Електроника|Други',
sk:'Obuv|Mikiny|Tričká|Bundy|Nohavice / šortky|Dresy|Pokrývky hlavy|Elektronika|Ostatné',
hr:'Obuća|Majice dugih rukava|Majice kratkih rukava|Jakne|Hlače|Dresovi|Pokrivala za glavu|Elektronika|Ostalo',
sl:'Obutev|Puloverji|Majice|Jakne|Hlače|Dresi|Pokrivala|Elektronika|Drugo',
lt:'Batai|Džemperiai|Marškinėliai|Striukės|Kelnės|Sportiniai marškinėliai|Galvos apdangalai|Elektronika|Kita',
lv:'Apavi|Džemperi|T krekli|Jakas|Bikses|Sporta krekli|Galvassegas|Elektronika|Cits',
et:'Jalatsid|Dressipluusid|T-särgid|Jakid|Püksid|Spordisärgid|Peakatted|Elektroonika|Muu',
ga:'Bróga|Geansaithe|T-léinte|Seaicéid|Brístí|Geansaithe spóirt|Ceannbhearta|Leictreonaic|Eile',
mt:'Żraben|Sweatshirts|T-shirts|Ġkieket|Qliezet|Flokkijiet sportivi|Kpiepel|Elettronika|Oħrajn'
};

const extraLabels = {
  en:'Home|Guides|Accessories|Short sets',zh:'首页|购物攻略|配饰|短款套装',de:'Startseite|Ratgeber|Accessoires|Kurze Sets',
  es:'Inicio|Guías|Accesorios|Conjuntos cortos',fr:'Accueil|Guides|Accessoires|Ensembles courts',
  it:'Home|Guide|Accessori|Completi corti',pl:'Start|Poradniki|Akcesoria|Krótkie komplety',
  pt:'Início|Guias|Acessórios|Conjuntos curtos',ro:'Acasă|Ghiduri|Accesorii|Seturi scurte',
  sv:'Hem|Guider|Accessoarer|Korta set',nl:'Home|Gidsen|Accessoires|Korte sets',
  da:'Forside|Guides|Tilbehør|Korte sæt',fi:'Etusivu|Oppaat|Asusteet|Lyhyet asut',
  el:'Αρχική|Οδηγοί|Αξεσουάρ|Κοντά σετ',cs:'Úvod|Průvodce|Doplňky|Krátké soupravy',
  hu:'Kezdőlap|Útmutatók|Kiegészítők|Rövid szettek',bg:'Начало|Ръководства|Аксесоари|Къси комплекти',
  sk:'Domov|Sprievodcovia|Doplnky|Krátke súpravy',hr:'Početna|Vodiči|Dodaci|Kratki kompleti',
  sl:'Domov|Vodiči|Dodatki|Kratki kompleti',lt:'Pradžia|Vadovai|Aksesuarai|Trumpi komplektai',
  lv:'Sākums|Ceļveži|Aksesuāri|Īsie komplekti',et:'Avaleht|Juhendid|Aksessuaarid|Lühikesed komplektid',
  ga:'Baile|Treoracha|Gabhálais|Tacair ghearra',mt:'Bidu|Gwidi|Aċċessorji|Settijiet qosra'
};

for (const [lang, [ui, navigation, categories]] of Object.entries(extraLanguages)) {
  words[lang] = ui;
  extraLabels[lang] = navigation;
  localCategories[lang] = categories;
}

const originalEditorial = {
  en: {
    faq: faq.map(([question, answer]) => [question, answer]),
    guides: articles.map(([,title,,,,,sections]) => [title,...sections.flatMap(([heading, body]) => [heading, body])]),
    ui: ['Frequently asked questions','Sources','JoyaGoo shopping guidance','JoyaGoo first-order guidance','JoyaGoo Spreadsheet buying guide','Choose language']
  },
  zh: {
    faq: faq.map(([, , question, answer]) => [question, answer]),
    guides: articles.map(([, , title,,,,sections]) => [title,...sections.flatMap(([, , heading, body]) => [heading, body])]),
    ui: ['常见问题','参考来源','JoyaGoo 官方购物指南','JoyaGoo 首单指南','JoyaGoo Spreadsheet 购物攻略','选择语言']
  }
};

const featured = {
  name: 'Jersey-60', url: sample, id: '7632511460',
  image: origin + '/uploads/allimg/20260430/1-26043021142K50.jpg',
  buy: 'https://joyagoo.com/product?id=7632511460&platform=WEIDIAN'
};
const entities = {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",nbsp:' '};
const clean = s => s.replace(/<[^>]+>/g, '').replace(/&(#\d+|#x[\da-f]+|\w+);/gi, (match, value) => {
  if (value[0] !== '#') return entities[value] ?? match;
  const point = value[1].toLowerCase() === 'x' ? parseInt(value.slice(2),16) : Number(value.slice(1));
  return point <= 0x10ffff ? String.fromCodePoint(point) : match;
}).trim();
const esc = s => String(s).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
function sourceURL(value) {
  try {
    const url = new URL(clean(value), origin);
    if (url.protocol === 'https:' && ['cnfanssp.com','www.cnfanssp.com'].includes(url.hostname)) return url.href;
  } catch {}
  return '';
}
const attribute = (tag, name) => tag.match(new RegExp('(?:^|\\s)' + name + '=["\']([^"\']+)','i'))?.[1] ?? '';

async function upstream() {
  const response = await fetch(catalogue, {signal: AbortSignal.timeout(6500), cf:{cacheTtl:120}});
  if (!response.ok) throw new Error('CNFansSP catalog returned ' + response.status);
  return response.text();
}
function readProducts(html) {
  const products = [];
  const titles = [...html.matchAll(/<h3\b[^>]*>([\s\S]*?)<\/h3>/gi)];
  for (const [index, title] of titles.entries()) {
    const before = html.slice(index ? titles[index-1].index : 0,title.index);
    const after = html.slice(title.index + title[0].length, titles[index+1]?.index ?? html.length);
    const detail = after.match(/href=["']([^"']*\/AllProducts\/\d+\.html)["']/i)?.[1];
    if (!detail) continue;
    const image = [...before.matchAll(/<img\b[^>]+>/gi)].map(match => attribute(match[0],'data-src') || attribute(match[0],'src')).reverse().find(path => /\/uploads\//i.test(path));
    const url = sourceURL(detail);
    if (url && url !== sample && !products.some(product => product.url === url)) {
      products.push({name:clean(title[1]),url,image:image ? sourceURL(image) : ''});
    }
    if (products.length === 8) break;
  }
  return products;
}
const css = `
:root{font-family:Inter,system-ui,sans-serif;color:#201833;background:#f6f4fa;line-height:1.5;--purple:#6040ae;--ink:#241739}*{box-sizing:border-box}body{margin:0}a{color:inherit;text-decoration:none}a:hover{text-decoration:underline}a:focus-visible,button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #a986ff;outline-offset:3px}.wrap{max-width:1250px;margin:auto;padding:0 34px}header{background:#fff;border-bottom:1px solid #e8e2ef}.nav,.actions{display:flex;align-items:center;gap:25px}.nav{min-height:76px;justify-content:space-between}.brand{font-size:24px;font-weight:850;letter-spacing:-.07em}.brand span{color:var(--purple)}select,button,input{font:inherit}select{background:#fff;color:var(--ink);max-width:143px;padding:9px;border:1px solid #ded6ea;border-radius:8px}.button,button{display:inline-flex;align-items:center;justify-content:center;padding:10px 17px;border:1px solid transparent;border-radius:9px;background:var(--purple);color:white;font-weight:700;cursor:pointer}.hero{margin:30px 0 34px;border-radius:24px;overflow:hidden;background:linear-gradient(125deg,#25153f,#452773 66%,#6945ad);color:white;display:grid;grid-template-columns:1.28fr 1fr;min-height:395px}.intro{padding:46px 44px;display:flex;flex-direction:column;justify-content:center}.eyebrow{font-size:14px;font-weight:700;margin:0 0 8px;color:#e0c8ff}.hero h1{font-size:clamp(2.5rem,5vw,4.5rem);line-height:1;letter-spacing:-.065em;margin:0;max-width:700px;overflow-wrap:anywhere}.lede{font-size:1.05rem;color:#eee5ff;max-width:490px;margin:16px 0 22px}.search{display:flex;background:#fff;border-radius:12px;padding:5px;gap:5px;max-width:510px}.search input{width:100%;min-width:0;border:0;background:transparent;padding:5px 10px;color:var(--ink)}.photo{display:grid;grid-template-rows:minmax(0,1fr) auto;margin:20px;background:#fff;color:var(--ink);border-radius:16px;overflow:hidden;min-width:0}.photo img{display:block;width:100%;height:100%;max-height:275px;object-fit:contain;background:#f0edf6}.caption{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:13px 16px;flex-wrap:wrap}.caption strong{display:block;font-size:1.15rem}.caption small{color:#665775}.buy{color:#50358b;font-weight:750}.section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px}h2{font-size:1.6rem;letter-spacing:-.035em;margin:0}.categories{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:9px}.categories a{padding:13px 9px;border:1px solid #e3dbed;border-radius:10px;background:#fff;text-align:center;font-weight:650}.categories a:hover{border-color:var(--purple)}section{margin-bottom:34px}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:15px}.card{min-width:0;display:flex;flex-direction:column;background:white;border:1px solid #e7e0ef;border-radius:14px;overflow:hidden}.card img{width:100%;height:155px;object-fit:contain;background:#efebf5}.card span{padding:12px 14px;font-weight:700;overflow-wrap:anywhere}.card small{padding:0 14px 13px;color:#665775}footer{border-top:1px solid #e3dbea;padding:22px 0;color:#574a66}footer a,.section-head a{text-decoration:underline;text-underline-offset:4px}.notice{color:#665775}@media(max-width:850px){.nav .catalog-nav{display:none}.grid{grid-template-columns:repeat(3,minmax(0,1fr))}.intro{padding:33px 24px}}@media(max-width:620px){.wrap{padding:0 15px}.nav{min-height:64px;gap:10px}.actions{gap:8px}.nav .button{padding:8px 10px;font-size:.875rem}.nav select{max-width:104px}.hero{grid-template-columns:1fr;margin:15px 0 24px;min-height:0}.intro{padding:26px 18px 5px}.photo{margin:14px}.photo img{max-height:190px}.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.card img{height:120px}.categories{grid-template-columns:repeat(3,minmax(0,1fr))}}`;

const contentCSS = `
.site-links{display:flex;align-items:center;gap:20px;font-weight:650}.brand{display:inline-flex;flex-shrink:0;width:114px;height:38px;border-radius:7px;overflow:hidden;background:#000}.brand img{width:100%;height:100%;object-fit:cover}.nav{gap:12px}.independent{max-width:950px;margin:28px auto 38px}.independent h1{font-size:clamp(1.95rem,5vw,3.2rem);line-height:1.12;letter-spacing:-.04em;margin:0 0 18px;overflow-wrap:anywhere}.independent .search{margin-bottom:18px}.editorial-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.editorial-card,.guide-list a{background:white;border:1px solid #e4dcee;border-radius:13px;padding:15px;font-weight:700;display:block}.editorial-card:hover,.guide-list a:hover{border-color:var(--purple)}.faq-list{display:grid;gap:6px}.faq-list details{border:1px solid #e4dcee;border-radius:10px;background:#fff;scroll-margin-top:10px}.faq-list summary{cursor:pointer;padding:10px 13px;font-weight:650}.faq-list p{margin:0;padding:0 14px 12px}.guide-list{display:grid;gap:9px;padding:0;list-style:none}.prose{max-width:720px;padding:clamp(15px,4vw,30px);background:white;border:1px solid #e4dcee;border-radius:15px}.prose section{margin:0 0 16px}.prose h2{font-size:1.15rem}.prose p{margin:5px 0 0}.prose aside a,.back,.language-note a{text-decoration:underline;text-underline-offset:3px}.prose aside{padding-top:12px;border-top:1px solid #e4dcee}.prose aside ul{margin:5px 0;padding-left:22px}.language-note{color:#594f65;margin:0 0 14px}.back{display:inline-block;margin-bottom:14px}.faq-focus:target{border-color:var(--purple)}
@media(max-width:850px){.nav{flex-wrap:wrap;min-height:0;padding-top:11px;padding-bottom:10px}.site-links{width:100%;order:3;gap:14px;overflow-x:auto;padding:4px 0;white-space:nowrap}.nav .actions{margin-inline-start:auto}.editorial-grid{grid-template-columns:1fr}.independent{margin-top:19px}.editorial-card{padding:11px 13px}}
`;

const productionHost = 'https://joyagoofindslist.store';
const localPage = (path, lang) => productionHost + path + (lang === 'en' ? '' : '?lang=' + lang);
const sitePages = ['/', '/spreadsheet/', '/categories/', '/faq/', '/guides/', ...articles.map(([slug]) => '/guides/'+slug+'/')];
const siteLanguages = Object.keys(words);
function pageAlternates(path) {
  return siteLanguages.map(lang => '<link rel="alternate" hreflang="'+lang+'" href="'+esc(localPage(path,lang))+'">').join('') +
    '<link rel="alternate" hreflang="x-default" href="'+productionHost+path+'">';
}
function sitemapXML() {
  const locations = sitePages.flatMap(path => siteLanguages.map(lang => '<url><loc>'+esc(localPage(path,lang))+'</loc></url>'));
  return '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+locations.join('')+'</urlset>';
}
function analytics(id) {
  if (typeof id !== 'string' || !/^G-[A-Z0-9]+$/.test(id)) return '';
  return '<script async src="https://www.googletagmanager.com/gtag/js?id='+id+'"></script>'+
    '<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config",'+JSON.stringify(id)+');</script>';
}
function render(lang, products, path, gaId) {
  const [,title,desc,placeholder,search,browse,categories,from,detail,buy,register,source,id,unavailable] = words[lang].split('|');
  const [home,guides,accessories,sets] = extraLabels[lang].split('|');
  const editorial = originalEditorial[lang] ?? translations[lang];
  const [faqTitle, references, shoppingSource, firstOrderSource, competitorSource, chooseLanguage] = editorial.ui;
  const heroLabel = "JoyaGoo · " + title;
  const localizedCategories = localCategories[lang]?.split('|') ?? rails.slice(0,9).map(([,label]) => label);
  const labels = [...localizedCategories,accessories,sets];
  const link = target => target + '?lang=' + lang;
  const options = Object.entries(words).map(([key,value]) => '<option value="'+path+'?lang='+key+'" '+(lang === key ? 'selected' : '')+'>'+value.split('|')[0]+' · '+key.toUpperCase()+'</option>').join('');
  const categoryMarkup = rails.map(([slug],i) => '<a href="'+origin+'/'+slug+'/">'+labels[i]+'</a>').join('');
  const cards = products.map(p => '<a class="card" href="'+esc(p.url)+'">'+(p.image ? '<img loading="lazy" alt="" src="'+esc(p.image)+'">' : '')+'<span><bdi>'+esc(p.name)+'</bdi></span><small>'+detail+'</small></a>').join('');
  const catalogCards = cards ? '<div class="grid">'+cards+'</div>' : '<p class="notice">'+unavailable+'</p>';
  const searchForm = '<form class="search" action="/search"><input required maxlength="120" name="q" aria-label="'+placeholder+'" placeholder="'+placeholder+'"><button>'+search+'</button></form>';
  const sectionHeading = (label,url,button) => '<div class="section-head"><h2>'+label+'</h2><a href="'+url+'">'+button+'</a></div>';
  const header = '<header><div class="wrap nav"><a href="'+link('/')+'" class="brand"><img src="/logo.png" alt="JoyaGoo"></a><nav class="site-links"><a href="'+link('/')+'">'+home+'</a><a href="'+link('/spreadsheet/')+'">'+title+'</a><a href="'+link('/categories/')+'">'+categories+'</a><a href="'+link('/faq/')+'">'+esc(faqTitle)+'</a><a href="'+link('/guides/')+'">'+guides+'</a></nav><div class="actions"><select aria-label="'+esc(chooseLanguage)+'" onchange="location.href=this.value+location.hash">'+options+'</select><a class="button" href="https://joyagoo.com/register/">'+register+'</a></div></div></header>';
  const guideLink = index => link('/guides/'+articles[index][0]+'/');
  const faqLink = index => link('/faq/')+'#q-'+(index+1);
  let pageTitle = title;
  let description = desc;
  let main;
  if (path === '/') {
    const faqCards = editorial.faq.slice(0,3).map(([question],index) => '<a class="editorial-card" href="'+faqLink(index)+'">'+esc(question)+'</a>').join('');
    const guideCards = editorial.guides.slice(0,3).map(([name],index) => '<a class="editorial-card" href="'+guideLink(index)+'">'+esc(name)+'</a>').join('');
    main = '<section class="hero"><div class="intro"><p class="eyebrow">'+esc(heroLabel)+'</p><h1>'+title+'</h1><p class="lede">'+desc+'</p>'+searchForm+'</div><div class="photo"><a href="'+sample+'"><img alt="'+featured.name+'" src="'+featured.image+'"></a><div class="caption"><a href="'+sample+'"><strong>'+featured.name+'</strong><small>'+id+' '+featured.id+'</small></a><a class="buy" href="'+esc(featured.buy)+'">'+buy+'</a></div></div></section>'+
      '<section>'+sectionHeading(categories,link('/categories/'),browse)+'<div class="categories">'+categoryMarkup+'</div></section>'+
      '<section>'+sectionHeading(from,catalogue,browse)+catalogCards+'</section>'+
      '<section>'+sectionHeading(esc(faqTitle),link('/faq/'),browse)+'<div class="editorial-grid">'+faqCards+'</div></section>'+
      '<section>'+sectionHeading(guides,link('/guides/'),browse)+'<div class="editorial-grid">'+guideCards+'</div></section>';
  } else if (path === '/categories/') {
    pageTitle = categories;
    main = '<div class="independent"><h1>'+categories+'</h1><div class="categories">'+categoryMarkup+'</div></div>';
  } else if (path === '/spreadsheet/') {
    main = '<div class="independent"><h1>'+title+'</h1>'+searchForm+'<section>'+sectionHeading(from,catalogue,browse)+catalogCards+'</section></div>';
  } else if (path === '/faq/') {
    pageTitle = faqTitle;
    const list = editorial.faq.map(([question,answer],index) => '<details class="faq-focus" id="q-'+(index+1)+'"><summary>'+esc(question)+'</summary><p>'+esc(answer)+'</p></details>').join('');
    const openFromHash = '<script>function openQuestion(){const item=document.getElementById(location.hash.slice(1));if(item instanceof HTMLDetailsElement){item.open=true;item.scrollIntoView()}}addEventListener("hashchange",openQuestion);openQuestion();</script>';
    main = '<div class="independent"><h1>'+esc(pageTitle)+'</h1><div class="faq-list">'+list+'</div><p><a class="back" href="'+officialHelp+'">'+esc(shoppingSource)+'</a></p></div>'+openFromHash;
  } else if (path === '/guides/') {
    pageTitle = guides;
    const list = editorial.guides.map(([name],index) => '<li><a href="'+guideLink(index)+'">'+esc(name)+'</a></li>').join('');
    main = '<div class="independent"><h1>'+esc(pageTitle)+'</h1><ul class="guide-list">'+list+'</ul></div>';
  } else {
    const index = articles.findIndex(([slug]) => path === '/guides/'+slug+'/');
    if (index < 0) return null;
    const [, , , ,primary,secondary] = articles[index];
    const [name,...sections] = editorial.guides[index];
    pageTitle = name;
    description = sections[1];
    const paragraphs = sections.map((text,i) => i % 2 === 0
      ? '<section><h2>'+esc(text)+'</h2>'
      : '<p>'+esc(text)+'</p></section>').join('');
    const sourceLabel = url => ({
      [officialHelp]: shoppingSource,
      [firstOrder]: firstOrderSource,
      [competitor]: competitorSource,
      [sample]: 'CNFansSP · Jersey-60'
    })[url];
    main = '<div class="independent"><a class="back" href="'+link('/guides/')+'">'+guides+'</a>'+
      '<article class="prose"><h1>'+esc(pageTitle)+'</h1>'+paragraphs+
      '<aside><strong>'+esc(references)+'</strong><ul>'+[primary,secondary].map(url=>'<li><a href="'+esc(url)+'">'+esc(sourceLabel(url))+'</a></li>').join('')+'</ul></aside></article></div>';
  }
  return '<!doctype html><html lang="'+lang+'" dir="'+(lang === 'ar' ? 'rtl' : 'ltr')+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="'+esc(localPage(path,lang))+'">'+pageAlternates(path)+analytics(gaId)+'<meta name="description" content="'+esc(description)+'"><link rel="icon" type="image/png" href="/favicon.png"><title>JoyaGoo · '+esc(pageTitle)+'</title><style>'+css+contentCSS+'</style></head><body>'+header+
    '<main class="wrap">'+main+'</main><footer><div class="wrap">'+source+' · <a href="'+origin+'">CNFansSP</a></div></footer></body></html>';
}

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    if (url.pathname === '/robots.txt') {
      return new Response('User-agent: *\nDisallow: /search\nSitemap: '+productionHost+'/sitemap.xml\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (url.pathname === '/sitemap.xml') {
      return new Response(sitemapXML(),{headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    if (Object.hasOwn(brandAssets,url.pathname)) {
      const bytes = Uint8Array.from(atob(brandAssets[url.pathname]),byte=>byte.charCodeAt(0));
      return new Response(bytes,{headers:{'Content-Type':'image/png','Cache-Control':'public, max-age=3600'}});
    }
    if (url.pathname === '/search') {
      const query = (url.searchParams.get('q') ?? '').trim().slice(0,120);
      const params = new URLSearchParams({keywords:query,channelid:'2'});
      return Response.redirect(query ? origin + '/search.html?' + params : catalogue, 302);
    }
    const path = url.pathname.endsWith('/') ? url.pathname : url.pathname+'/';
    const requested = url.searchParams.get('lang');
    const lang = Object.hasOwn(words,requested) ? requested : 'en';
    let html = '';
    if (path === '/' || path === '/spreadsheet/') {
      try { html = await upstream(); } catch (error) { console.warn(String(error)); }
    }
    const body = render(lang,readProducts(html),path,env.GA4_ID);
    return body === null ? new Response(null,{status:404}) : new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8','Content-Language':lang}});
  }
};
