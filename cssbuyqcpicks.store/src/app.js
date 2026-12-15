const languages = {
  en: 'English|Home|Catalog|Categories|FAQ|Register|Spreadsheet|Browse the CNFansSP catalog and open your picks on CSSBuy.|Search products|Search|View full catalog|Example listing|View details|Open on CSSBuy|Featured products|Loading CNFansSP…|CNFansSP could not be loaded. Try the full catalog.|Language',
  'zh-CN': '简体中文|首页|商品目录|商品分类|常见问题|注册|商品表格|浏览 CNFansSP 商品目录，选好后在 CSSBuy 打开。|搜索商品|搜索|查看完整目录|示例商品|查看详情|在 CSSBuy 打开|精选商品|正在读取 CNFansSP…|暂时无法读取 CNFansSP，可打开主站目录重试。|语言',
  de: 'Deutsch|Startseite|Katalog|Kategorien|Häufige Fragen|Registrieren|Produktliste|Im CNFansSP-Katalog stöbern und die Auswahl auf CSSBuy öffnen.|Produkte suchen|Suchen|Gesamten Katalog ansehen|Beispielprodukt|Details ansehen|Auf CSSBuy öffnen|Ausgewählte Produkte|CNFansSP wird geladen…|CNFansSP konnte nicht geladen werden. Öffne den gesamten Katalog.|Sprache',
  es: 'Español|Inicio|Catálogo|Categorías|Preguntas frecuentes|Registrarse|Lista de productos|Explora el catálogo de CNFansSP y abre tu selección en CSSBuy.|Buscar productos|Buscar|Ver el catálogo completo|Producto de ejemplo|Ver detalles|Abrir en CSSBuy|Productos destacados|Cargando CNFansSP…|No se pudo cargar CNFansSP. Abre el catálogo completo.|Idioma',
  fr: 'Français|Accueil|Catalogue|Catégories|Questions fréquentes|Inscription|Liste de produits|Parcourez le catalogue CNFansSP et ouvrez votre sélection sur CSSBuy.|Rechercher des produits|Rechercher|Voir tout le catalogue|Article en exemple|Voir les détails|Ouvrir sur CSSBuy|Produits sélectionnés|Chargement de CNFansSP…|CNFansSP est indisponible. Essayez le catalogue complet.|Langue',
  it: 'Italiano|Home|Catalogo|Categorie|Domande frequenti|Registrati|Elenco prodotti|Sfoglia il catalogo CNFansSP e apri la tua selezione su CSSBuy.|Cerca prodotti|Cerca|Vedi il catalogo completo|Prodotto di esempio|Vedi dettagli|Apri su CSSBuy|Prodotti in evidenza|Caricamento di CNFansSP…|Impossibile caricare CNFansSP. Apri il catalogo completo.|Lingua',
  pt: 'Português|Início|Catálogo|Categorias|Perguntas frequentes|Registar|Lista de produtos|Explore o catálogo CNFansSP e abra os produtos escolhidos na CSSBuy.|Pesquisar produtos|Pesquisar|Ver catálogo completo|Produto de exemplo|Ver detalhes|Abrir na CSSBuy|Produtos em destaque|A carregar CNFansSP…|Não foi possível carregar a CNFansSP. Abra o catálogo completo.|Idioma',
  nl: 'Nederlands|Startpagina|Catalogus|Categorieën|Veelgestelde vragen|Registreren|Productlijst|Blader door de CNFansSP-catalogus en open je selectie op CSSBuy.|Producten zoeken|Zoeken|Volledige catalogus bekijken|Voorbeeldproduct|Details bekijken|Openen op CSSBuy|Uitgelichte producten|CNFansSP laden…|CNFansSP is niet geladen. Open de volledige catalogus.|Taal',
  pl: 'Polski|Strona główna|Katalog|Kategorie|Częste pytania|Zarejestruj się|Lista produktów|Przeglądaj katalog CNFansSP i otwieraj wybrane produkty w CSSBuy.|Szukaj produktów|Szukaj|Zobacz cały katalog|Przykładowy produkt|Zobacz szczegóły|Otwórz w CSSBuy|Polecane produkty|Ładowanie CNFansSP…|Nie udało się wczytać CNFansSP. Otwórz pełny katalog.|Język',
  ro: 'Română|Acasă|Catalog|Categorii|Întrebări frecvente|Înregistrare|Listă de produse|Explorează catalogul CNFansSP și deschide produsele alese în CSSBuy.|Caută produse|Caută|Vezi catalogul complet|Produs de exemplu|Vezi detalii|Deschide în CSSBuy|Produse recomandate|Se încarcă CNFansSP…|Catalogul CNFansSP nu s-a putut încărca. Deschide catalogul complet.|Limbă',
  sv: 'Svenska|Hem|Katalog|Kategorier|Vanliga frågor|Registrera dig|Produktlista|Bläddra i CNFansSP:s katalog och öppna ditt urval på CSSBuy.|Sök produkter|Sök|Visa hela katalogen|Exempelprodukt|Visa detaljer|Öppna på CSSBuy|Utvalda produkter|Läser in CNFansSP…|CNFansSP kunde inte läsas in. Öppna hela katalogen.|Språk',
  da: 'Dansk|Forside|Katalog|Kategorier|Ofte stillede spørgsmål|Registrer dig|Produktliste|Gennemse CNFansSP-kataloget, og åbn dine valgte varer på CSSBuy.|Søg efter varer|Søg|Se hele kataloget|Eksempelvare|Se detaljer|Åbn på CSSBuy|Udvalgte varer|Indlæser CNFansSP…|CNFansSP kunne ikke indlæses. Åbn hele kataloget.|Sprog',
  fi: 'Suomi|Etusivu|Luettelo|Kategoriat|Usein kysyttyä|Rekisteröidy|Tuotelista|Selaa CNFansSP:n luetteloa ja avaa valitsemasi tuotteet CSSBuyssa.|Hae tuotteita|Hae|Näytä koko luettelo|Esimerkkituote|Näytä tiedot|Avaa CSSBuyssa|Poiminnat|Ladataan CNFansSP:tä…|CNFansSP:n lataus epäonnistui. Avaa koko luettelo.|Kieli',
  el: 'Ελληνικά|Αρχική|Κατάλογος|Κατηγορίες|Συχνές ερωτήσεις|Εγγραφή|Λίστα προϊόντων|Περιηγηθείτε στον κατάλογο CNFansSP και ανοίξτε τις επιλογές σας στο CSSBuy.|Αναζήτηση προϊόντων|Αναζήτηση|Πλήρης κατάλογος|Παράδειγμα προϊόντος|Προβολή λεπτομερειών|Άνοιγμα στο CSSBuy|Επιλεγμένα προϊόντα|Φόρτωση CNFansSP…|Αποτυχία φόρτωσης του CNFansSP. Ανοίξτε τον πλήρη κατάλογο.|Γλώσσα',
  cs: 'Čeština|Úvod|Katalog|Kategorie|Časté dotazy|Registrace|Seznam produktů|Procházejte katalog CNFansSP a otevřete vybrané produkty v CSSBuy.|Hledat produkty|Hledat|Zobrazit celý katalog|Ukázkový produkt|Zobrazit podrobnosti|Otevřít v CSSBuy|Vybrané produkty|Načítání CNFansSP…|CNFansSP se nepodařilo načíst. Otevřete celý katalog.|Jazyk',
  hu: 'Magyar|Kezdőlap|Katalógus|Kategóriák|Gyakori kérdések|Regisztráció|Terméklista|Böngéssz a CNFansSP katalógusában, és nyisd meg a kiválasztott termékeket a CSSBuy oldalán.|Termékek keresése|Keresés|Teljes katalógus|Példatermék|Részletek|Megnyitás a CSSBuy oldalán|Kiemelt termékek|A CNFansSP betöltése…|A CNFansSP nem töltődött be. Nyisd meg a teljes katalógust.|Nyelv',
  bg: 'Български|Начало|Каталог|Категории|Често задавани въпроси|Регистрация|Списък с продукти|Разгледайте каталога на CNFansSP и отворете избраните продукти в CSSBuy.|Търсене на продукти|Търсене|Вижте целия каталог|Примерен продукт|Вижте подробности|Отворете в CSSBuy|Избрани продукти|Зареждане на CNFansSP…|CNFansSP не може да се зареди. Отворете целия каталог.|Език',
  sk: 'Slovenčina|Domov|Katalóg|Kategórie|Časté otázky|Registrácia|Zoznam produktov|Prehliadajte katalóg CNFansSP a otvorte vybrané produkty v CSSBuy.|Hľadať produkty|Hľadať|Zobraziť celý katalóg|Ukážkový produkt|Zobraziť podrobnosti|Otvoriť v CSSBuy|Vybrané produkty|Načítavanie CNFansSP…|CNFansSP sa nepodarilo načítať. Otvorte celý katalóg.|Jazyk',
  hr: 'Hrvatski|Početna|Katalog|Kategorije|Česta pitanja|Registracija|Popis proizvoda|Pregledaj katalog CNFansSP i otvori odabrane proizvode na CSSBuy.|Traži proizvode|Traži|Pogledaj cijeli katalog|Primjer proizvoda|Pogledaj detalje|Otvori na CSSBuy|Istaknuti proizvodi|Učitavanje CNFansSP…|CNFansSP se nije učitao. Otvori cijeli katalog.|Jezik',
  sl: 'Slovenščina|Domov|Katalog|Kategorije|Pogosta vprašanja|Registracija|Seznam izdelkov|Prebrskaj katalog CNFansSP in odpri izbrane izdelke v CSSBuy.|Išči izdelke|Išči|Prikaži celoten katalog|Primer izdelka|Prikaži podrobnosti|Odpri v CSSBuy|Izbrani izdelki|Nalaganje CNFansSP…|CNFansSP se ni naložil. Odpri celoten katalog.|Jezik',
  lt: 'Lietuvių|Pradžia|Katalogas|Kategorijos|Dažni klausimai|Registruotis|Prekių sąrašas|Naršykite CNFansSP katalogą ir atidarykite pasirinktas prekes CSSBuy.|Ieškoti prekių|Ieškoti|Rodyti visą katalogą|Prekės pavyzdys|Rodyti informaciją|Atidaryti CSSBuy|Atrinktos prekės|Įkeliamas CNFansSP…|Nepavyko įkelti CNFansSP. Atidarykite visą katalogą.|Kalba',
  ja: '日本語|ホーム|商品一覧|カテゴリ|よくある質問|登録|商品リスト|CNFansSP のカタログを閲覧し、選んだ商品を CSSBuy で開けます。|商品を検索|検索|全商品を見る|商品例|詳細を見る|CSSBuy で開く|注目商品|CNFansSP を読み込み中…|CNFansSP を読み込めませんでした。全商品ページを開いてください。|言語'
};

const editorialLabels = {
  en:['Guides','See all'], 'zh-CN':['购物指南','查看全部'], de:['Ratgeber','Alle ansehen'],
  es:['Guías','Ver todo'], fr:['Guides','Tout voir'], it:['Guide','Vedi tutto'],
  pt:['Guias','Ver tudo'], nl:['Gidsen','Alles bekijken'], pl:['Poradniki','Zobacz wszystko'],
  ro:['Ghiduri','Vezi tot'], sv:['Guider','Visa alla'], da:['Vejledninger','Se alle'],
  fi:['Oppaat','Näytä kaikki'], el:['Οδηγοί','Προβολή όλων'], cs:['Průvodci','Zobrazit vše'],
  hu:['Útmutatók','Összes megtekintése'], bg:['Ръководства','Вижте всички'],
  sk:['Sprievodcovia','Zobraziť všetko'], hr:['Vodiči','Pogledaj sve'],
  sl:['Vodniki','Prikaži vse'], lt:['Vadovai','Rodyti visus'], ja:['ガイド','すべて見る']
};
const keys = 'name home catalog categories faq register title intro placeholder search all example detail buy featured loading unavailable language guides seeAll'.split(' ');
const languageSelect = document.querySelector('#language');
const productList = document.querySelector('#products');
const categoryList = document.querySelector('#category-list');
const path = location.pathname.replace(/\/$/,'') || '/';
const routes = { '/': ['hero','category-section','product-section'], '/catalog': ['hero','product-section'], '/categories': ['category-section'] };
const active = routes[path] ?? [];
for (const id of routes['/']) document.getElementById(id).hidden = !active.includes(id);
if (path === '/catalog') {
  const hero = document.querySelector('#hero');
  hero.classList.add('compact-search');
  hero.querySelector('h1').dataset.i = 'catalog';
  document.querySelector('#product-heading').hidden = true;
}
if (path === '/categories') {
  const heading = document.querySelector('#category-heading');
  heading.outerHTML = '<h1 data-i="categories">Categories</h1>';
}
for (const link of document.querySelectorAll('nav a')) {
  const route = new URL(link.href).pathname.replace(/\/$/,'') || '/';
  if (route === path || route === '/guides' && path.startsWith('/guides/')) link.setAttribute('aria-current','page');
}
if (path === '/register') document.querySelector('header .register').setAttribute('aria-current','page');
for (const [code, row] of Object.entries(languages)) {
  languageSelect.add(new Option(row.split('|', 1)[0]+' · '+code.split('-')[0].toUpperCase(),code));
}
const initialTitle = document.title;
const initialDescription = document.querySelector('meta[name="description"]').content;
let catalog;
let messages;
let selectedLanguage = 'en';

function localize(sourceText) {
  return localeText[selectedLanguage]?.[sourceText] ?? sourceText;
}

function localProductName(name) {
  const match = /^(.+?)([-–]\d+)$/.exec(name);
  if (selectedLanguage === 'en' || !match || !Object.hasOwn(catalogLabels,match[1])) return name;
  return localize(catalogLabels[match[1]][0])+match[2];
}
function renderLanguage(code) {
  if (!Object.hasOwn(languages,code)) code = 'en';
  document.documentElement.lang = languageSelect.value = selectedLanguage = code;
  const values = languages[code].split('|').concat(editorialLabels[code]);
  messages = Object.fromEntries(keys.map((key,index) => [key,values[index]]));
  messages.title = 'CSSBuy '+messages.title;
  for (const node of document.querySelectorAll('[data-i]')) node.textContent = messages[node.dataset.i];
  const input = document.querySelector('input[type=search]');
  input.placeholder = messages.placeholder;
  input.setAttribute('aria-label',messages.placeholder);
  for (const node of document.querySelectorAll('[data-local-text]')) {
    node.textContent = localize(node.dataset.localText);
  }
  const description = document.querySelector('meta[name="description"]');
  description.content = localize(initialDescription);
  const translatedHeading = document.querySelector('main .editorial-section h1 [data-local-text]');
  const currentNav = document.querySelector('header [aria-current="page"]');
  document.title = path === '/' ? messages.title : translatedHeading
    ? translatedHeading.textContent+' · CSSBuy' : currentNav ? currentNav.textContent+' · CSSBuy' : initialTitle;
  languageSelect.setAttribute('aria-label',messages.language);
  renderCatalog();
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label) node.textContent = label;
  return node;
}

function link(href,label,className) {
  const node = element('a',className,label);
  node.href = href;
  return node;
}

function productCard(item) {
  const card = element('article','card');
  const name = localProductName(item.name);
  if (item.image) {
    const media = link(item.href,'');
    media.setAttribute('aria-label',name);
    const image = element('img');
    image.src = item.image;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error',() => media.remove(),{once:true});
    media.append(image);
    card.append(media);
  }
  const body = element('div','card-body');
  const title = element('h3');
  const titleLink = link(item.href,name);
  if (item.name !== name) titleLink.title = item.name;
  title.append(titleLink);
  body.append(title);
  if (item.price) body.append(element('p','price',item.price));
  body.append(link(item.href,messages.detail,'card-link'));
  card.append(body);
  return card;
}

function renderCatalog() {
  const notice = () => {
    const status = element('p','notice',catalog ? messages.unavailable : messages.loading);
    status.setAttribute('role','status');
    return status;
  };
  const categories = catalog?.categories.map(item => {
    const path = new URL(item.href).pathname.toLowerCase().replace(/\/$/,'');
    const label = catalogLabels[path]?.[0];
    return link(item.href,selectedLanguage !== 'en' && label ? localize(label) : item.name);
  });
  const pageCount = Math.ceil((catalog?.products.length ?? 0)/6);
  const page = Math.min(pageCount || 1, Math.max(1, Number.parseInt(new URLSearchParams(location.search).get('page'),10) || 1));
  const products = catalog?.products.slice((page-1)*6,page*6).map(productCard);
  categoryList.replaceChildren(...(categories?.length ? categories : [notice()]));
  productList.replaceChildren(...(products?.length ? products : [notice()]));
  const productPages = document.querySelector('#product-pages');
  productPages.replaceChildren();
  if (path === '/catalog' && pageCount > 1) {
    for (let index=1; index<=pageCount; index++) {
      const item = link('/catalog/'+(index===1?'':'?page='+index),String(index),'page-link');
      if (index===page) item.setAttribute('aria-current','page');
      productPages.append(item);
    }
  }
  if (catalog?.sample) document.querySelector('#sample-title').textContent = localProductName(catalog.sample.name);
}

languageSelect.addEventListener('change',() => {
  try { localStorage.setItem('cssbuy-language',languageSelect.value); } catch {}
  renderLanguage(languageSelect.value);
});
let initialLanguage = 'en';
try { initialLanguage = localStorage.getItem('cssbuy-language') || navigator.language; } catch {}
renderLanguage(Object.hasOwn(languages,initialLanguage) ? initialLanguage : initialLanguage.split('-')[0]);
if (active.includes('product-section') || active.includes('category-section')) {
  fetch('/catalog-data.json').then(response => response.ok ? response.json() : Promise.reject()).then(data => {
    catalog = data;
    renderCatalog();
  }).catch(() => {
    catalog = { categories:[], products:[] };
    renderCatalog();
  });
}

const faqTarget = path === '/faq' && location.hash ? document.getElementById(location.hash.slice(1)) : null;
if (faqTarget?.tagName === 'DETAILS') faqTarget.open = true;
