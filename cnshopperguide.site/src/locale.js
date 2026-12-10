const keys = ['sheet', 'categories', 'products', 'register', 'search', 'catalog', 'details', 'seller', 'placeholder', 'language'];
const translations = {
  en: 'Spreadsheet|Categories|Products|Sign up|Search|Open full catalog|View details|Seller listing|Search products|Language',
  zh: '商品清单|商品分类|商品|注册|搜索|查看完整目录|查看详情|微店原链接|搜索商品|语言',
  es: 'Lista de productos|Categorías|Productos|Registrarse|Buscar|Ver catálogo completo|Ver detalles|Ficha del vendedor|Buscar productos|Idioma',
  fr: 'Catalogue|Catégories|Produits|Créer un compte|Rechercher|Voir le catalogue complet|Voir les détails|Annonce du vendeur|Rechercher des produits|Langue',
  de: 'Produktliste|Kategorien|Produkte|Registrieren|Suchen|Gesamten Katalog öffnen|Details ansehen|Angebot des Verkäufers|Produkte suchen|Sprache',
  it: 'Elenco prodotti|Categorie|Prodotti|Registrati|Cerca|Apri il catalogo completo|Vedi dettagli|Annuncio del venditore|Cerca prodotti|Lingua',
  pt: 'Lista de produtos|Categorias|Produtos|Criar conta|Pesquisar|Abrir catálogo completo|Ver detalhes|Anúncio do vendedor|Pesquisar produtos|Idioma',
  nl: 'Productlijst|Categorieën|Producten|Registreren|Zoeken|Volledige catalogus openen|Details bekijken|Aanbod van verkoper|Producten zoeken|Taal',
  pl: 'Lista produktów|Kategorie|Produkty|Zarejestruj się|Szukaj|Otwórz pełny katalog|Wyświetl szczegóły|Oferta sprzedawcy|Szukaj produktów|Język',
  ro: 'Listă de produse|Categorii|Produse|Înregistrare|Caută|Deschide catalogul complet|Vezi detalii|Oferta vânzătorului|Caută produse|Limbă',
  sv: 'Produktlista|Kategorier|Produkter|Registrera dig|Sök|Öppna hela katalogen|Visa detaljer|Säljarens annons|Sök produkter|Språk',
  da: 'Produktliste|Kategorier|Produkter|Opret konto|Søg|Åbn hele kataloget|Se detaljer|Sælgerens annonce|Søg efter produkter|Sprog',
  fi: 'Tuotelista|Kategoriat|Tuotteet|Rekisteröidy|Hae|Avaa koko luettelo|Katso tiedot|Myyjän ilmoitus|Hae tuotteita|Kieli',
  el: 'Λίστα προϊόντων|Κατηγορίες|Προϊόντα|Εγγραφή|Αναζήτηση|Άνοιγμα πλήρους καταλόγου|Προβολή λεπτομερειών|Καταχώριση πωλητή|Αναζήτηση προϊόντων|Γλώσσα',
  cs: 'Seznam produktů|Kategorie|Produkty|Registrace|Hledat|Otevřít celý katalog|Zobrazit podrobnosti|Nabídka prodejce|Hledat produkty|Jazyk',
  hu: 'Terméklista|Kategóriák|Termékek|Regisztráció|Keresés|Teljes katalógus megnyitása|Részletek|Eladói ajánlat|Termékek keresése|Nyelv',
  bg: 'Списък с продукти|Категории|Продукти|Регистрация|Търсене|Отвори целия каталог|Виж подробности|Обява на продавача|Търсене на продукти|Език',
  sk: 'Zoznam produktov|Kategórie|Produkty|Registrácia|Hľadať|Otvoriť celý katalóg|Zobraziť podrobnosti|Ponuka predajcu|Hľadať produkty|Jazyk',
  hr: 'Popis proizvoda|Kategorije|Proizvodi|Registracija|Pretraži|Otvori cijeli katalog|Prikaži pojedinosti|Oglas prodavatelja|Traži proizvode|Jezik',
  lt: 'Prekių sąrašas|Kategorijos|Prekės|Registruotis|Ieškoti|Atidaryti visą katalogą|Peržiūrėti informaciją|Pardavėjo skelbimas|Ieškoti prekių|Kalba',
  ja: '商品リスト|カテゴリー|商品|新規登録|検索|全カタログを見る|詳細を見る|販売元の商品ページ|商品を検索|言語',
  ko: '상품 목록|카테고리|상품|회원가입|검색|전체 카탈로그 보기|상세 보기|판매자 상품 페이지|상품 검색|언어',
};
const paths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','short-sets','electronics','other-stuff','jersey'];
const categoryLabels = {
  en: 'Shoes|Sweatshirts|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Short sets|Electronics|Other|Jerseys',
  zh: '鞋类|卫衣|T 恤|夹克|长裤和短裤|帽饰|配件|短装套装|电子产品|其他|球衣',
  es: 'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorros y gorras|Accesorios|Conjuntos cortos|Electrónica|Otros|Camisetas deportivas',
  fr: 'Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Ensembles courts|Électronique|Autres|Maillots',
  de: 'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Kurze Sets|Elektronik|Sonstiges|Trikots',
  it: 'Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Completi corti|Elettronica|Altro|Maglie sportive',
  pt: 'Calçado|Camisolas|T-shirts|Casacos|Calças e calções|Chapéus|Acessórios|Conjuntos curtos|Eletrónica|Outros|Camisolas desportivas',
  nl: 'Schoenen|Sweaters|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Korte sets|Elektronica|Overig|Sportshirts',
  pl: 'Buty|Bluzy|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Krótkie komplety|Elektronika|Inne|Koszulki sportowe',
  ro: 'Pantofi|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Șepci și căciuli|Accesorii|Seturi scurte|Electronice|Altele|Tricouri sportive',
  sv: 'Skor|Collegetröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Korta set|Elektronik|Övrigt|Matchtröjor',
  da: 'Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Korte sæt|Elektronik|Andet|Sportstrøjer',
  fi: 'Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Lyhyet asut|Elektroniikka|Muut|Pelipaidat',
  el: 'Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Κοντά σετ|Ηλεκτρονικά|Άλλα|Αθλητικές φανέλες',
  cs: 'Obuv|Mikiny|Trička|Bundy|Kalhoty a kraťasy|Pokrývky hlavy|Doplňky|Krátké soupravy|Elektronika|Ostatní|Dresy',
  hu: 'Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Rövid szettek|Elektronika|Egyéb|Mezek',
  bg: 'Обувки|Суитшърти|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Къси комплекти|Електроника|Други|Спортни фланелки',
  sk: 'Obuv|Mikiny|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Krátke súpravy|Elektronika|Ostatné|Dresy',
  hr: 'Obuća|Majice dugih rukava|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Kratki kompleti|Elektronika|Ostalo|Dresovi',
  lt: 'Avalynė|Megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Aksesuarai|Trumpi komplektai|Elektronika|Kita|Sportiniai marškinėliai',
  ja: '靴|スウェット|Tシャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ショートセット|電子機器|その他|ユニフォーム',
  ko: '신발|스웨트셔츠|티셔츠|재킷|바지와 반바지|모자|액세서리|반바지 세트|전자제품|기타|유니폼',
};
const navigationKeys = ['guides', 'seeAll', 'independent', 'references', 'sourceLink'];
const navigationCopy = {
  en:'Guides|See all|Independent catalog|References|Reference',
  zh:'购物指南|查看全部|独立商品目录|参考资料|查看来源',
  es:'Guías|Ver todo|Catálogo independiente|Fuentes|Referencia',
  fr:'Guides|Tout voir|Catalogue indépendant|Sources|Référence',
  de:'Ratgeber|Alle anzeigen|Unabhängiger Katalog|Quellen|Quelle',
  it:'Guide|Mostra tutto|Catalogo indipendente|Fonti|Fonte',
  pt:'Guias|Ver tudo|Catálogo independente|Fontes|Referência',
  nl:'Gidsen|Alles bekijken|Onafhankelijke catalogus|Bronnen|Bron',
  pl:'Poradniki|Zobacz wszystko|Niezależny katalog|Źródła|Źródło',
  ro:'Ghiduri|Vezi toate|Catalog independent|Surse|Sursă',
  sv:'Guider|Visa alla|Oberoende katalog|Källor|Källa',
  da:'Guider|Se alle|Uafhængigt katalog|Kilder|Kilde',
  fi:'Oppaat|Näytä kaikki|Riippumaton luettelo|Lähteet|Lähde',
  el:'Οδηγοί|Προβολή όλων|Ανεξάρτητος κατάλογος|Πηγές|Πηγή',
  cs:'Průvodci|Zobrazit vše|Nezávislý katalog|Zdroje|Zdroj',
  hu:'Útmutatók|Összes megtekintése|Független katalógus|Források|Forrás',
  bg:'Ръководства|Виж всички|Независим каталог|Източници|Източник',
  sk:'Sprievodcovia|Zobraziť všetko|Nezávislý katalóg|Zdroje|Zdroj',
  hr:'Vodiči|Prikaži sve|Neovisni katalog|Izvori|Izvor',
  lt:'Vadovai|Rodyti viską|Nepriklausomas katalogas|Šaltiniai|Šaltinis',
  ja:'購入ガイド|すべて見る|独立カタログ|参考資料|出典',
  ko:'구매 가이드|모두 보기|독립 카탈로그|참고 자료|출처',
};
const faqLabels = {
  en:'FAQ', zh:'常见问题', es:'Preguntas frecuentes', fr:'Questions fréquentes',
  de:'Häufige Fragen', it:'Domande frequenti', pt:'Perguntas frequentes',
  nl:'Veelgestelde vragen', pl:'Częste pytania', ro:'Întrebări frecvente',
  sv:'Vanliga frågor', da:'Ofte stillede spørgsmål', fi:'Usein kysytyt kysymykset',
  el:'Συχνές ερωτήσεις', cs:'Časté dotazy', hu:'Gyakori kérdések',
  bg:'Често задавани въпроси', sk:'Časté otázky', hr:'Česta pitanja',
  lt:'Dažni klausimai', ja:'よくある質問', ko:'자주 묻는 질문',
};
const productTypes = {
  'electronics': 'electronics', 'sweatshirts': 'hoodies-sweaters', 'other stuff': 'other-stuff',
  'shoes': 'shoes', 'shorts': 'pants-shorts', 'pants/shorts': 'pants-shorts', 'jersey': 'jersey',
};
const home = location.pathname === '/';

const picker = document.querySelector('#language');
const search = document.querySelector('input[type=search]');

function applyLanguage(code, dictionary) {
  const copy = translations[code].split('|');
  const labels = categoryLabels[code].split('|');
  document.documentElement.lang = code;
  picker.value = code;
  const extras = navigationCopy[code].split('|');
  function localizedText(source, chinese) {
    if (source === 'FAQ') return faqLabels[code];
    if (code === 'en') return source;
    if (code === 'zh') return chinese || source;
    if (dictionary[source] && dictionary[source] !== source) return dictionary[source];
    const listing = source.match(/^(.+?)(-\d+)$/);
    const category = listing && productTypes[listing[1].toLowerCase()];
    const categoryIndex = category ? paths.indexOf(category) : -1;
    return categoryIndex >= 0 ? labels[categoryIndex] + listing[2] : source;
  }
  for (const element of document.querySelectorAll('[data-copy]')) {
    element.textContent = localizedText(element.dataset.copy, element.dataset.zh);
  }
  for (const image of document.querySelectorAll('[data-alt]')) {
    image.alt = localizedText(image.dataset.alt, image.dataset.zh);
  }
  picker.setAttribute('aria-label', copy[9]);
  if (search) {
    search.placeholder = copy[8];
    search.setAttribute('aria-label', copy[8]);
  }
  for (const element of document.querySelectorAll('[data-t]')) {
    const key = element.dataset.t;
    const index = keys.indexOf(key);
    element.textContent = index >= 0 ? copy[index] : extras[navigationKeys.indexOf(key)];
  }
  for (const element of document.querySelectorAll('[data-category]')) {
    const index = paths.indexOf(element.dataset.category.split('/')[1]);
    if (index >= 0) element.textContent = labels[index];
  }
  const siteTitle = 'CNShopper ' + copy[0];
  const heading = document.querySelector('main h1');
  document.title = home || !heading ? siteTitle : heading.textContent.trim() + ' | ' + siteTitle;
}

const dictionaries = new Map([['en', {}], ['zh', {}]]);
let requested = 0;
async function selectLanguage(code) {
  if (!Object.hasOwn(translations, code)) code = 'en';
  const request = ++requested;
  picker.setAttribute('aria-busy', 'true');
  try {
    if (!dictionaries.has(code)) {
      const response = await fetch('/locales/' + code + '.json');
      if (!response.ok) throw new Error('Could not load language: ' + code);
      dictionaries.set(code, await response.json());
    }
    if (request !== requested) return;
    applyLanguage(code, dictionaries.get(code));
    try { localStorage.setItem('cnshopper-language', code); } catch {}
  } catch (error) {
    if (request === requested) picker.value = document.documentElement.lang;
    console.error(error);
  } finally {
    if (request === requested) picker.removeAttribute('aria-busy');
  }
}

let savedLanguage;
try { savedLanguage = localStorage.getItem('cnshopper-language'); } catch {}
selectLanguage(savedLanguage ?? navigator.language.split('-')[0]);
picker.addEventListener('change', () => selectLanguage(picker.value));
