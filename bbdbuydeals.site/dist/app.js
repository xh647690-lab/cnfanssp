import { editorialUI } from './editorial-ui.js';

const catalog = 'https://www.cnfanssp.com';
const categoryPaths = ['shoes', 'hoodies-sweaters', 't-shirts', 'jackets', 'pants-shorts', 'accessories', 'jersey', 'electronics'];
const keys = ['categories', 'featured', 'register', 'intro', 'placeholder', 'search', 'browse', 'details', 'buy', 'note', 'origin', 'language'];
const translations = {
  en: ['English', 'Categories|Featured item|Sign up|Explore products in the CNFansSP catalog.|Search products or enter an ID|Search|Browse the catalog|View details|Open in BBDBuy|BBDBuy may ask you to sign in.|Product source · CNFansSP|Language', 'Shoes|Sweatshirts|T-shirts|Jackets|Pants / Shorts|Accessories|Jerseys|Electronics'],
  'zh-CN': ['简体中文', '商品分类|精选商品|注册|在 CNFansSP 目录中查找商品。|搜索商品或输入商品 ID|搜索|浏览完整目录|查看详情|在 BBDBuy 打开|BBDBuy 可能要求先登录。|商品来源 · CNFansSP|语言', '鞋款|卫衣|T 恤|夹克|长裤／短裤|配饰|球衣|电子产品'],
  es: ['Español', 'Categorías|Producto destacado|Registrarse|Explora productos en el catálogo de CNFansSP.|Busca productos o introduce un ID|Buscar|Explorar el catálogo|Ver detalles|Abrir en BBDBuy|BBDBuy puede pedirte que inicies sesión.|Fuente de productos · CNFansSP|Idioma', 'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Accesorios|Camisetas deportivas|Electrónica'],
  fr: ['Français', 'Catégories|Article à la une|Créer un compte|Explorez les produits du catalogue CNFansSP.|Rechercher un produit ou saisir un identifiant|Rechercher|Parcourir le catalogue|Voir les détails|Ouvrir dans BBDBuy|BBDBuy peut vous demander de vous connecter.|Source des produits · CNFansSP|Langue', 'Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Accessoires|Maillots|Électronique'],
  de: ['Deutsch', 'Kategorien|Artikel im Fokus|Registrieren|Entdecke Produkte im CNFansSP-Katalog.|Produkte suchen oder ID eingeben|Suchen|Katalog ansehen|Details ansehen|In BBDBuy öffnen|BBDBuy kann eine Anmeldung verlangen.|Produktquelle · CNFansSP|Sprache', 'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Accessoires|Trikots|Elektronik'],
  it: ['Italiano', 'Categorie|Articolo in evidenza|Registrati|Esplora i prodotti nel catalogo CNFansSP.|Cerca prodotti o inserisci un ID|Cerca|Sfoglia il catalogo|Vedi dettagli|Apri in BBDBuy|BBDBuy potrebbe chiederti di accedere.|Fonte dei prodotti · CNFansSP|Lingua', 'Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Accessori|Maglie sportive|Elettronica'],
  pt: ['Português', 'Categorias|Produto em destaque|Criar conta|Explore os produtos do catálogo CNFansSP.|Pesquise produtos ou introduza um ID|Pesquisar|Explorar o catálogo|Ver detalhes|Abrir no BBDBuy|O BBDBuy poderá pedir que inicie sessão.|Fonte dos produtos · CNFansSP|Idioma', 'Calçado|Camisolas|T-shirts|Casacos|Calças e calções|Acessórios|Camisolas desportivas|Eletrónica'],
  nl: ['Nederlands', 'Categorieën|Uitgelicht artikel|Registreren|Ontdek producten in de CNFansSP-catalogus.|Zoek producten of voer een ID in|Zoeken|Catalogus bekijken|Details bekijken|Openen in BBDBuy|BBDBuy kan je vragen in te loggen.|Productbron · CNFansSP|Taal', 'Schoenen|Sweatshirts|T-shirts|Jassen|Broeken en shorts|Accessoires|Sportshirts|Elektronica'],
  pl: ['Polski', 'Kategorie|Polecany produkt|Zarejestruj się|Przeglądaj produkty w katalogu CNFansSP.|Szukaj produktów lub wpisz ID|Szukaj|Przeglądaj katalog|Zobacz szczegóły|Otwórz w BBDBuy|BBDBuy może poprosić o zalogowanie.|Źródło produktów · CNFansSP|Język', 'Buty|Bluzy|T-shirty|Kurtki|Spodnie i szorty|Akcesoria|Koszulki sportowe|Elektronika'],
  ro: ['Română', 'Categorii|Produs recomandat|Înregistrare|Explorează produsele din catalogul CNFansSP.|Caută produse sau introdu un ID|Caută|Răsfoiește catalogul|Vezi detalii|Deschide în BBDBuy|BBDBuy îți poate cere să te autentifici.|Sursa produselor · CNFansSP|Limbă', 'Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Accesorii|Tricouri sportive|Electronice'],
  sv: ['Svenska', 'Kategorier|Utvald produkt|Registrera dig|Utforska produkter i CNFansSP:s katalog.|Sök efter produkter eller ange ett ID|Sök|Bläddra i katalogen|Visa detaljer|Öppna i BBDBuy|BBDBuy kan be dig att logga in.|Produktkälla · CNFansSP|Språk', 'Skor|Sweatshirts|T-shirts|Jackor|Byxor och shorts|Accessoarer|Matchtröjor|Elektronik'],
  da: ['Dansk', 'Kategorier|Udvalgt produkt|Tilmeld dig|Find produkter i CNFansSP-kataloget.|Søg efter produkter eller indtast et id|Søg|Gennemse kataloget|Se detaljer|Åbn i BBDBuy|BBDBuy kan bede dig om at logge ind.|Produktkilde · CNFansSP|Sprog', 'Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Tilbehør|Spillertrøjer|Elektronik'],
  fi: ['Suomi', 'Kategoriat|Esittelyssä|Rekisteröidy|Tutustu CNFansSP-luettelon tuotteisiin.|Hae tuotteita tai anna tunniste|Hae|Selaa luetteloa|Katso tiedot|Avaa BBDBuyssa|BBDBuy voi pyytää kirjautumaan.|Tuotteiden lähde · CNFansSP|Kieli', 'Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Asusteet|Pelipaidat|Elektroniikka'],
  cs: ['Čeština', 'Kategorie|Vybraný produkt|Registrace|Prozkoumejte produkty v katalogu CNFansSP.|Hledejte produkty nebo zadejte ID|Hledat|Procházet katalog|Zobrazit podrobnosti|Otevřít v BBDBuy|BBDBuy může požadovat přihlášení.|Zdroj produktů · CNFansSP|Jazyk', 'Obuv|Mikiny|Trička|Bundy|Kalhoty a šortky|Doplňky|Dresy|Elektronika'],
  sk: ['Slovenčina', 'Kategórie|Vybraný produkt|Registrácia|Preskúmajte produkty v katalógu CNFansSP.|Hľadajte produkty alebo zadajte ID|Hľadať|Prehliadať katalóg|Zobraziť podrobnosti|Otvoriť v BBDBuy|BBDBuy môže vyžadovať prihlásenie.|Zdroj produktov · CNFansSP|Jazyk', 'Obuv|Mikiny|Tričká|Bundy|Nohavice a šortky|Doplnky|Dresy|Elektronika'],
  hu: ['Magyar', 'Kategóriák|Kiemelt termék|Regisztráció|Fedezd fel a CNFansSP katalógus termékeit.|Keress terméket vagy adj meg azonosítót|Keresés|Katalógus böngészése|Részletek|Megnyitás a BBDBuyban|A BBDBuy bejelentkezést kérhet.|Termékforrás · CNFansSP|Nyelv', 'Cipők|Pulóverek|Pólók|Kabátok|Nadrágok és rövidnadrágok|Kiegészítők|Mezek|Elektronika'],
  el: ['Ελληνικά', 'Κατηγορίες|Επιλεγμένο προϊόν|Εγγραφή|Ανακαλύψτε προϊόντα στον κατάλογο CNFansSP.|Αναζητήστε προϊόντα ή εισαγάγετε κωδικό|Αναζήτηση|Περιήγηση στον κατάλογο|Προβολή λεπτομερειών|Άνοιγμα στο BBDBuy|Το BBDBuy μπορεί να ζητήσει σύνδεση.|Πηγή προϊόντων · CNFansSP|Γλώσσα', 'Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά'],
  hr: ['Hrvatski', 'Kategorije|Istaknuti proizvod|Registracija|Istražite proizvode u katalogu CNFansSP.|Potražite proizvode ili unesite ID|Pretraži|Pregledaj katalog|Prikaži pojedinosti|Otvori u BBDBuyu|BBDBuy može zatražiti prijavu.|Izvor proizvoda · CNFansSP|Jezik', 'Obuća|Majice s kapuljačom|Kratke majice|Jakne|Hlače i kratke hlače|Dodaci|Dresovi|Elektronika'],
  bg: ['Български', 'Категории|Избран продукт|Регистрация|Разгледайте продуктите в каталога на CNFansSP.|Потърсете продукт или въведете ID|Търсене|Преглед на каталога|Вижте подробности|Отваряне в BBDBuy|BBDBuy може да поиска да влезете в профила си.|Източник · CNFansSP|Език', 'Обувки|Суитшърти|Тениски|Якета|Панталони и шорти|Аксесоари|Спортни фланелки|Електроника'],
  lt: ['Lietuvių', 'Kategorijos|Atrinkta prekė|Registruotis|Naršykite prekes CNFansSP kataloge.|Ieškokite prekės arba įveskite ID|Ieškoti|Naršyti katalogą|Peržiūrėti informaciją|Atidaryti BBDBuy|BBDBuy gali paprašyti prisijungti.|Prekių šaltinis · CNFansSP|Kalba', 'Avalynė|Džemperiai|Marškinėliai|Striukės|Kelnės ir šortai|Aksesuarai|Sportiniai marškinėliai|Elektronika'],
  lv: ['Latviešu', 'Kategorijas|Izceltais produkts|Reģistrēties|Pārlūkojiet produktus CNFansSP katalogā.|Meklējiet produktus vai ievadiet ID|Meklēt|Pārlūkot katalogu|Skatīt informāciju|Atvērt BBDBuy|BBDBuy var lūgt pierakstīties.|Produktu avots · CNFansSP|Valoda', 'Apavi|Džemperi|T krekli|Jakas|Bikses un šorti|Aksesuāri|Sporta krekli|Elektronika'],
  et: ['Eesti', 'Kategooriad|Esiletõstetud toode|Registreeru|Tutvu toodetega CNFansSP kataloogis.|Otsi toodet või sisesta ID|Otsi|Sirvi kataloogi|Vaata üksikasju|Ava BBDBuys|BBDBuy võib paluda sisse logida.|Toodete allikas · CNFansSP|Keel', 'Jalatsid|Pusad|T-särgid|Joped|Püksid ja lühikesed püksid|Aksessuaarid|Spordisärgid|Elektroonika'],
};

const sheetNames = [
  'Spreadsheet', '商品目录', 'Catálogo', 'Catalogue', 'Produktkatalog', 'Catalogo', 'Catálogo',
  'Catalogus', 'Katalog', 'Catalog', 'Produktkatalog', 'Produktkatalog', 'Tuoteluettelo',
  'Katalog', 'Katalóg', 'Katalógus', 'Κατάλογος', 'Katalog', 'Каталог', 'Katalogas', 'Katalogs', 'Kataloog',
];
const sheetByLanguage = Object.fromEntries(
  Object.keys(translations).map((code, index) => [code, sheetNames[index]])
);

const language = document.querySelector('#language');
const query = document.querySelector('#query');
const categoryLinks = document.querySelector('#category-links');
const editorialElement = document.querySelector('#editorial-copy');
const editorialCopy = editorialElement ? JSON.parse(editorialElement.textContent) : null;
const editorialElements = [...document.querySelectorAll('[data-editorial]')];
const links = categoryPaths.map(path => {
  const link = document.createElement('a');
  link.href = new URL('/' + path + '/', catalog);
  return link;
});
categoryLinks?.replaceChildren(...links);

for (const [code, [name]] of Object.entries(translations)) {
  const option = new Option(name, code);
  option.lang = code;
  language.add(option);
}

const itemTypes = ['shoes', 'sweatshirts?', 't-shirts?', 'jackets?', 'pants/shorts?', 'accessories', 'jerseys?', 'electronics'];
const numberedItem = /^(.*?)[- ](\d+)$/;

function itemLabel(title, code) {
  if (code === 'en') return title;
  const item = numberedItem.exec(title);
  if (!item) return title;
  const index = itemTypes.findIndex(type => new RegExp('^' + type + '$', 'i').test(item[1]));
  if (index < 0) return title;
  return translations[code][2].split('|')[index] + '-' + item[2];
}

function renderLanguage(code) {
  const [, copy, categories] = translations[code];
  const values = copy.split('|');
  const labels = { ...Object.fromEntries(keys.map((key, index) => [key, values[index]])), ...editorialUI(code) };
  document.documentElement.lang = code;
  language.value = code;
  const page = document.querySelector('main').dataset.page;
  if (editorialCopy) {
    const entries = new Map(editorialCopy.indices.map((id, index) => [
      id, editorialCopy.translations[code][index],
    ]));
    for (const element of editorialElements) {
      element.lang = code;
      element.textContent = entries.get(Number(element.dataset.editorial));
    }
  }
  const localizedTitle = page === 'article'
    ? document.querySelector('h1 [data-editorial]')?.textContent
    : page !== 'home' ? labels[page] : sheetByLanguage[code];
  document.title = page === 'article' ? localizedTitle + ' | BBDBuy' : 'BBDBuy ' + localizedTitle;
  for (const element of document.querySelectorAll('.sheet-name')) {
    element.textContent = sheetByLanguage[code];
  }
  language.setAttribute('aria-label', labels.language);
  if (query) {
    query.placeholder = labels.placeholder;
    query.setAttribute('aria-label', labels.placeholder);
  }
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = labels[element.dataset.t];
  }
  categories.split('|').forEach((label, index) => { links[index].textContent = label; });
  for (const element of document.querySelectorAll('[data-source-name]')) {
    const name = itemLabel(element.dataset.sourceName, code);
    if (element.hasAttribute('alt')) element.setAttribute('alt', name);
    else if (element.hasAttribute('aria-label')) element.setAttribute('aria-label', name);
    else element.textContent = name;
  }
}

let savedLanguage;
try { savedLanguage = localStorage.getItem('bbdbuy-258-language'); } catch {}
renderLanguage(Object.hasOwn(translations, savedLanguage) ? savedLanguage : 'en');
language.addEventListener('change', () => {
  renderLanguage(language.value);
  try { localStorage.setItem('bbdbuy-258-language', language.value); } catch {}
});

document.querySelector('#search')?.addEventListener('submit', event => {
  const value = query.value.trim();
  const featuredName = itemLabel('Jersey-60', document.documentElement.lang);
  if (/^(?:7632511460|jersey[-\s]*60)$/i.test(value) || value.toLowerCase() === featuredName.toLowerCase()) {
    event.preventDefault();
    location.assign(new URL('/AllProducts/6667.html', catalog));
    return;
  }
  if (!value) {
    event.preventDefault();
    query.focus();
    return;
  }
  query.value = value;
});

async function showLiveProducts() {
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) return;
    const { products } = await response.json();
    const section = document.querySelector('#live-catalog');
    const items = products.filter(item => item.image && !item.url.endsWith('/6667.html')).slice(0, Number(section.dataset.limit || 4));
    if (!items.length) return;
    const cards = items.map(({ url, title, image, price }) => {
      const card = document.createElement('a');
      card.className = 'catalog-card';
      card.href = url;
      const photo = document.createElement('img');
      photo.src = image;
      photo.alt = '';
      photo.loading = 'lazy';
      const name = document.createElement('strong');
      name.dataset.sourceName = title;
      name.textContent = itemLabel(title, document.documentElement.lang);
      const amount = document.createElement('span');
      amount.textContent = price;
      card.append(photo, name, amount);
      return card;
    });
    document.querySelector('#live-products').replaceChildren(...cards);
    section.hidden = false;
  } catch {
    // The featured item and direct source links remain usable while the feed is unavailable.
  }
}

if (document.querySelector('#live-catalog')) showLiveProducts();


const faqTabs = [...document.querySelectorAll('[data-faq-tab]')];
if (faqTabs.length) {
  const panels = [...document.querySelectorAll('[data-faq-panel]')];
  function updateFaq() {
    const requested = document.getElementById(location.hash.slice(1));
    const question = requested?.matches('details') ? requested : undefined;
    const panel = requested?.closest('[data-faq-panel]') ?? panels[0];
    for (const item of panels) item.hidden = item !== panel;
    for (const link of faqTabs) {
      if (link.hash === '#' + panel.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    if (question) {
      question.open = true;
      question.scrollIntoView({ block: 'nearest' });
    }
  }
  addEventListener('hashchange', updateFaq);
  updateFaq();
}

const currentNav = document.querySelector(
  '.site-nav a[href="' + (location.pathname.startsWith('/guides/') ? '/guides/' : location.pathname) + '"]'
);
currentNav?.setAttribute('aria-current', 'page');
