const copyFields = 'title intro categories latest register searchPlaceholder search sample buy detail all loading failed retry source language'.split(' ');
const categoryFields = 'shoes sweatshirts shirts jackets pants headwear accessories jerseys electronics other'.split(' ');
const locales = {
en: ['BBDBUY Spreadsheet|Browse products from CNFansSP and open your next find in BBDBUY.|Categories|Latest products|Register|Search products|Search|Product link|Open in BBDBUY|View details|All products|Loading CNFansSP catalog…|The CNFansSP catalog is temporarily unavailable.|Retry|Product source: CNFansSP|Language', 'Shoes|Sweatshirts|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Jerseys|Electronics|Other'],
'zh-CN': ['BBDBUY 商品目录|浏览 CNFansSP 商品，在 BBDBUY 打开购买链接。|商品分类|最新商品|注册|搜索商品|搜索|商品链接|在 BBDBUY 打开|查看详情|全部商品|正在读取 CNFansSP 商品目录…|暂时无法读取 CNFansSP 商品目录。|重试|商品来源：CNFansSP|语言', '鞋类|卫衣|T 恤|夹克|长裤和短裤|帽饰|配饰|球衣|电子产品|其他'],
de: ['BBDBUY-Katalog|Entdecke Produkte von CNFansSP und öffne deine Auswahl bei BBDBUY.|Kategorien|Neueste Produkte|Registrieren|Produkte suchen|Suchen|Produktlink|Bei BBDBUY öffnen|Details ansehen|Alle Produkte|CNFansSP-Katalog wird geladen…|Der CNFansSP-Katalog ist vorübergehend nicht verfügbar.|Erneut versuchen|Produktquelle: CNFansSP|Sprache', 'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges'],
es: ['Catálogo de BBDBUY|Explora productos de CNFansSP y abre tu selección en BBDBUY.|Categorías|Últimos productos|Registrarse|Buscar productos|Buscar|Enlace del producto|Abrir en BBDBUY|Ver detalles|Todos los productos|Cargando el catálogo de CNFansSP…|El catálogo de CNFansSP no está disponible temporalmente.|Reintentar|Fuente de productos: CNFansSP|Idioma', 'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros'],
fr: ['Catalogue BBDBUY|Explorez les produits de CNFansSP et ouvrez votre sélection dans BBDBUY.|Catégories|Derniers produits|S’inscrire|Rechercher des produits|Rechercher|Lien du produit|Ouvrir dans BBDBUY|Voir les détails|Tous les produits|Chargement du catalogue CNFansSP…|Le catalogue CNFansSP est temporairement indisponible.|Réessayer|Source des produits : CNFansSP|Langue', 'Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Électronique|Autres'],
it: ['Catalogo BBDBUY|Esplora i prodotti di CNFansSP e apri in BBDBUY quelli che ti interessano.|Categorie|Ultimi prodotti|Registrati|Cerca prodotti|Cerca|Link al prodotto|Apri in BBDBUY|Vedi dettagli|Tutti i prodotti|Caricamento del catalogo CNFansSP…|Il catalogo CNFansSP è temporaneamente non disponibile.|Riprova|Fonte dei prodotti: CNFansSP|Lingua', 'Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Maglie sportive|Elettronica|Altro'],
pt: ['Catálogo BBDBUY|Explore produtos da CNFansSP e abra os seus favoritos no BBDBUY.|Categorias|Produtos recentes|Criar conta|Pesquisar produtos|Pesquisar|Link do produto|Abrir no BBDBUY|Ver detalhes|Todos os produtos|A carregar o catálogo CNFansSP…|O catálogo CNFansSP está temporariamente indisponível.|Tentar novamente|Fonte dos produtos: CNFansSP|Idioma', 'Calçado|Camisolas|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Camisolas desportivas|Eletrónica|Outros'],
pl: ['Katalog BBDBUY|Przeglądaj produkty CNFansSP i otwieraj wybrane oferty w BBDBUY.|Kategorie|Najnowsze produkty|Zarejestruj się|Szukaj produktów|Szukaj|Link do produktu|Otwórz w BBDBUY|Zobacz szczegóły|Wszystkie produkty|Wczytywanie katalogu CNFansSP…|Katalog CNFansSP jest chwilowo niedostępny.|Spróbuj ponownie|Źródło produktów: CNFansSP|Język', 'Obuwie|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne'],
nl: ['BBDBUY-catalogus|Bekijk producten van CNFansSP en open je favorieten in BBDBUY.|Categorieën|Nieuwste producten|Registreren|Producten zoeken|Zoeken|Productlink|Openen in BBDBUY|Details bekijken|Alle producten|CNFansSP-catalogus wordt geladen…|De CNFansSP-catalogus is tijdelijk niet beschikbaar.|Opnieuw proberen|Productbron: CNFansSP|Taal', 'Schoenen|Sweatshirts|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig'],
ro: ['Catalog BBDBUY|Explorează produsele CNFansSP și deschide în BBDBUY articolele preferate.|Categorii|Produse recente|Înregistrare|Caută produse|Caută|Link către produs|Deschide în BBDBUY|Vezi detalii|Toate produsele|Se încarcă catalogul CNFansSP…|Catalogul CNFansSP este temporar indisponibil.|Încearcă din nou|Sursa produselor: CNFansSP|Limbă', 'Încălțăminte|Hanorace|Tricouri|Geci|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri sportive|Electronice|Altele'],
sv: ['BBDBUY-katalog|Bläddra bland produkter från CNFansSP och öppna dina favoriter i BBDBUY.|Kategorier|Senaste produkterna|Skapa konto|Sök produkter|Sök|Produktlänk|Öppna i BBDBUY|Visa detaljer|Alla produkter|Läser in CNFansSP-katalogen…|CNFansSP-katalogen är tillfälligt otillgänglig.|Försök igen|Produktkälla: CNFansSP|Språk', 'Skor|Sweatshirts|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt'],
da: ['BBDBUY-katalog|Se produkter fra CNFansSP, og åbn dine favoritter i BBDBUY.|Kategorier|Nyeste produkter|Opret konto|Søg efter produkter|Søg|Produktlink|Åbn i BBDBUY|Se detaljer|Alle produkter|Indlæser CNFansSP-kataloget…|CNFansSP-kataloget er midlertidigt utilgængeligt.|Prøv igen|Produktkilde: CNFansSP|Sprog', 'Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet'],
fi: ['BBDBUY-tuoteluettelo|Selaa CNFansSP:n tuotteita ja avaa suosikkisi BBDBUYssa.|Tuoteryhmät|Uusimmat tuotteet|Rekisteröidy|Hae tuotteita|Hae|Tuotelinkki|Avaa BBDBUYssa|Katso tiedot|Kaikki tuotteet|Ladataan CNFansSP:n luetteloa…|CNFansSP:n luettelo ei ole tilapäisesti saatavilla.|Yritä uudelleen|Tuotteiden lähde: CNFansSP|Kieli', 'Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut'],
cs: ['Katalog BBDBUY|Prohlédněte si produkty CNFansSP a otevřete vybrané položky v BBDBUY.|Kategorie|Nejnovější produkty|Registrace|Hledat produkty|Hledat|Odkaz na produkt|Otevřít v BBDBUY|Zobrazit podrobnosti|Všechny produkty|Načítá se katalog CNFansSP…|Katalog CNFansSP je dočasně nedostupný.|Zkusit znovu|Zdroj produktů: CNFansSP|Jazyk', 'Obuv|Mikiny|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní'],
sk: ['Katalóg BBDBUY|Prezrite si produkty CNFansSP a otvorte vybrané položky v BBDBUY.|Kategórie|Najnovšie produkty|Registrácia|Hľadať produkty|Hľadať|Odkaz na produkt|Otvoriť v BBDBUY|Zobraziť podrobnosti|Všetky produkty|Načítava sa katalóg CNFansSP…|Katalóg CNFansSP je dočasne nedostupný.|Skúsiť znova|Zdroj produktov: CNFansSP|Jazyk', 'Obuv|Mikiny|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Elektronika|Ostatné'],
hu: ['BBDBUY katalógus|Böngészd a CNFansSP termékeit, és nyisd meg a kedvenceidet a BBDBUY oldalán.|Kategóriák|Legújabb termékek|Regisztráció|Termékek keresése|Keresés|Terméklink|Megnyitás a BBDBUY oldalán|Részletek|Összes termék|A CNFansSP katalógus betöltése…|A CNFansSP katalógusa átmenetileg nem érhető el.|Újrapróbálkozás|Termékforrás: CNFansSP|Nyelv', 'Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Sportmezek|Elektronika|Egyéb'],
el: ['Κατάλογος BBDBUY|Περιηγηθείτε στα προϊόντα του CNFansSP και ανοίξτε τις επιλογές σας στο BBDBUY.|Κατηγορίες|Νεότερα προϊόντα|Εγγραφή|Αναζήτηση προϊόντων|Αναζήτηση|Σύνδεσμος προϊόντος|Άνοιγμα στο BBDBUY|Προβολή λεπτομερειών|Όλα τα προϊόντα|Φόρτωση καταλόγου CNFansSP…|Ο κατάλογος CNFansSP δεν είναι προσωρινά διαθέσιμος.|Δοκιμάστε ξανά|Πηγή προϊόντων: CNFansSP|Γλώσσα', 'Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα'],
bg: ['Каталог на BBDBUY|Разгледайте продуктите на CNFansSP и отворете избраните артикули в BBDBUY.|Категории|Най-нови продукти|Регистрация|Търсене на продукти|Търсене|Връзка към продукта|Отваряне в BBDBUY|Вижте подробности|Всички продукти|Зареждане на каталога CNFansSP…|Каталогът CNFansSP е временно недостъпен.|Опитайте отново|Източник на продуктите: CNFansSP|Език', 'Обувки|Суитшърти|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Спортни фланелки|Електроника|Други'],
hr: ['BBDBUY katalog|Pregledajte proizvode s CNFansSP-a i otvorite odabrane artikle u BBDBUY-u.|Kategorije|Najnoviji proizvodi|Registracija|Pretraži proizvode|Pretraži|Poveznica na proizvod|Otvori u BBDBUY-u|Pogledaj detalje|Svi proizvodi|Učitavanje kataloga CNFansSP…|Katalog CNFansSP privremeno nije dostupan.|Pokušaj ponovno|Izvor proizvoda: CNFansSP|Jezik', 'Obuća|Majice dugih rukava|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Kape i šeširi|Dodaci|Dresovi|Elektronika|Ostalo'],
sl: ['Katalog BBDBUY|Prebrskajte izdelke CNFansSP in odprite izbrane izdelke v BBDBUY.|Kategorije|Najnovejši izdelki|Registracija|Poišči izdelke|Išči|Povezava do izdelka|Odpri v BBDBUY|Prikaži podrobnosti|Vsi izdelki|Nalaganje kataloga CNFansSP…|Katalog CNFansSP začasno ni na voljo.|Poskusi znova|Vir izdelkov: CNFansSP|Jezik', 'Čevlji|Puloverji|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Elektronika|Drugo'],
ja: ['BBDBUY 商品カタログ|CNFansSP の商品を探し、気になる商品を BBDBUY で開けます。|カテゴリー|新着商品|登録|商品を検索|検索|商品リンク|BBDBUY で開く|詳細を見る|すべての商品|CNFansSP の商品データを読み込み中…|現在 CNFansSP の商品カタログを読み込めません。|再試行|商品データの提供元：CNFansSP|言語', 'シューズ|スウェット|T シャツ|ジャケット|パンツ・ショートパンツ|帽子|アクセサリー|ユニフォーム|電子機器|その他'],
ko: ['BBDBUY 상품 목록|CNFansSP 상품을 둘러보고 관심 상품을 BBDBUY에서 열어 보세요.|카테고리|최신 상품|가입|상품 검색|검색|상품 링크|BBDBUY에서 열기|상세 보기|전체 상품|CNFansSP 상품 목록을 불러오는 중…|CNFansSP 상품 목록을 일시적으로 불러올 수 없습니다.|다시 시도|상품 출처: CNFansSP|언어', '신발|스웨트셔츠|티셔츠|재킷|바지 및 반바지|모자|액세서리|유니폼|전자제품|기타'],
};
const navigationFields = 'home spreadsheet faq guides allCategories allFaq allGuides browseFaq orderFaq qcFaq shipFaq sources'.split(' ');
const navigation = {
  en:'Home|Spreadsheet|FAQ|Guides|All categories|All questions|All guides|Browse|Ordering|QC & storage|Shipping|Sources',
  'zh-CN':'首页|商品表|常见问题|购买指南|全部分类|全部问题|全部指南|商品浏览|下单|验货与仓储|物流|参考来源',
  de:'Startseite|Produktliste|Häufige Fragen|Ratgeber|Alle Kategorien|Alle Fragen|Alle Ratgeber|Stöbern|Bestellung|Prüfung und Lager|Versand|Quellen',
  es:'Inicio|Lista de productos|Preguntas frecuentes|Guías|Todas las categorías|Todas las preguntas|Todas las guías|Explorar|Pedidos|Control y almacén|Envío|Fuentes',
  fr:'Accueil|Liste des produits|Questions fréquentes|Guides|Toutes les catégories|Toutes les questions|Tous les guides|Parcourir|Commande|Contrôle et stockage|Livraison|Sources',
  it:'Home|Elenco prodotti|Domande frequenti|Guide|Tutte le categorie|Tutte le domande|Tutte le guide|Esplora|Ordini|Controllo e deposito|Spedizione|Fonti',
  pt:'Início|Lista de produtos|Perguntas frequentes|Guias|Todas as categorias|Todas as perguntas|Todos os guias|Explorar|Encomendas|Inspeção e armazém|Envio|Fontes',
  pl:'Strona główna|Lista produktów|Częste pytania|Poradniki|Wszystkie kategorie|Wszystkie pytania|Wszystkie poradniki|Przeglądanie|Zamawianie|Kontrola i magazyn|Wysyłka|Źródła',
  nl:'Home|Productlijst|Veelgestelde vragen|Gidsen|Alle categorieën|Alle vragen|Alle gidsen|Bladeren|Bestellen|Controle en opslag|Verzending|Bronnen',
  ro:'Acasă|Listă de produse|Întrebări frecvente|Ghiduri|Toate categoriile|Toate întrebările|Toate ghidurile|Explorare|Comenzi|Control și depozitare|Expediere|Surse',
  sv:'Hem|Produktlista|Vanliga frågor|Guider|Alla kategorier|Alla frågor|Alla guider|Bläddra|Beställning|Kontroll och lager|Frakt|Källor',
  da:'Forside|Produktliste|Ofte stillede spørgsmål|Vejledninger|Alle kategorier|Alle spørgsmål|Alle vejledninger|Gennemse|Bestilling|Kontrol og lager|Forsendelse|Kilder',
  fi:'Etusivu|Tuoteluettelo|Usein kysytyt kysymykset|Oppaat|Kaikki tuoteryhmät|Kaikki kysymykset|Kaikki oppaat|Selaus|Tilaaminen|Tarkastus ja varastointi|Toimitus|Lähteet',
  cs:'Domů|Seznam produktů|Časté dotazy|Průvodci|Všechny kategorie|Všechny dotazy|Všichni průvodci|Procházení|Objednávky|Kontrola a skladování|Doprava|Zdroje',
  sk:'Domov|Zoznam produktov|Časté otázky|Sprievodcovia|Všetky kategórie|Všetky otázky|Všetci sprievodcovia|Prehliadanie|Objednávky|Kontrola a skladovanie|Doprava|Zdroje',
  hu:'Kezdőlap|Terméklista|Gyakori kérdések|Útmutatók|Összes kategória|Összes kérdés|Összes útmutató|Böngészés|Rendelés|Ellenőrzés és tárolás|Szállítás|Források',
  el:'Αρχική|Λίστα προϊόντων|Συχνές ερωτήσεις|Οδηγοί|Όλες οι κατηγορίες|Όλες οι ερωτήσεις|Όλοι οι οδηγοί|Περιήγηση|Παραγγελίες|Έλεγχος και αποθήκευση|Αποστολή|Πηγές',
  bg:'Начало|Списък с продукти|Често задавани въпроси|Ръководства|Всички категории|Всички въпроси|Всички ръководства|Преглед|Поръчки|Проверка и съхранение|Доставка|Източници',
  hr:'Početna|Popis proizvoda|Česta pitanja|Vodiči|Sve kategorije|Sva pitanja|Svi vodiči|Pregledavanje|Narudžbe|Provjera i skladištenje|Dostava|Izvori',
  sl:'Domov|Seznam izdelkov|Pogosta vprašanja|Vodniki|Vse kategorije|Vsa vprašanja|Vsi vodniki|Brskanje|Naročanje|Pregled in skladiščenje|Dostava|Viri',
  ja:'ホーム|商品一覧|よくある質問|購入ガイド|すべてのカテゴリー|すべての質問|すべてのガイド|商品を探す|注文|検品と保管|配送|参考資料',
  ko:'홈|상품 목록|자주 묻는 질문|구매 가이드|전체 카테고리|전체 질문|전체 가이드|상품 둘러보기|주문|검수 및 보관|배송|출처',
};
const selectors = {
  select: document.querySelector('#language'),
  status: document.querySelector('#catalog-status'),
  statusText: document.querySelector('#status-text'),
  retry: document.querySelector('#retry'),
  grid: document.querySelector('#catalog'),
};
function dictionary(fields, values) {
  const labels = values.split('|');
  return Object.fromEntries(fields.map((field, index) => [field, labels[index]]));
}
const statusMessages = {
  en:'Language unavailable. Try again.', 'zh-CN':'暂时无法切换语言，请重试。', de:'Sprache nicht verfügbar. Erneut versuchen.',
  es:'Idioma no disponible. Inténtalo de nuevo.', fr:'Langue indisponible. Réessayez.', it:'Lingua non disponibile. Riprova.',
  pt:'Idioma indisponível. Tente novamente.', pl:'Język niedostępny. Spróbuj ponownie.', nl:'Taal niet beschikbaar. Probeer het opnieuw.',
  ro:'Limba nu este disponibilă. Încearcă din nou.', sv:'Språket är inte tillgängligt. Försök igen.', da:'Sproget er ikke tilgængeligt. Prøv igen.',
  fi:'Kieli ei ole käytettävissä. Yritä uudelleen.', cs:'Jazyk není dostupný. Zkuste to znovu.', sk:'Jazyk nie je k dispozícii. Skúste znova.',
  hu:'A nyelv nem érhető el. Próbáld újra.', el:'Η γλώσσα δεν είναι διαθέσιμη. Δοκιμάστε ξανά.', bg:'Езикът е недостъпен. Опитайте отново.',
  hr:'Jezik nije dostupan. Pokušajte ponovno.', sl:'Jezik ni na voljo. Poskusite znova.', ja:'言語を読み込めません。もう一度お試しください。',
  ko:'언어를 불러올 수 없습니다. 다시 시도해 주세요.',
};
const editorialNodes = [...document.querySelectorAll('[data-editorial-id]')].map(node => ({
  node,
  id: Number(node.dataset.editorialId),
  english: node instanceof HTMLMetaElement ? node.content : node.textContent,
  chinese: node.dataset.editorialZh,
}));
const editorialTitle = document.querySelector('h1 [data-editorial-id]');
const selectedLanguages = new Map();
const languageStatus = document.querySelector('#language-status');
const languageStorage = 'bbdbuy-243-language';
const { localeVersion, localeCount, titleKey } = document.body.dataset;
let activeLocale = 'en';
let activeEditorial = null;
let requestNumber = 0;

function applyLanguage(code, editorial) {
  const [text, categories] = locales[code];
  const words = { ...dictionary(copyFields, text), ...dictionary(navigationFields, navigation[code]) };
  const categoryWords = dictionary(categoryFields, categories);
  for (const { node, id, english, chinese } of editorialNodes) {
    const value = code === 'en' ? english : code === 'zh-CN' ? chinese : editorial[id];
    if (node instanceof HTMLMetaElement) node.content = value;
    else node.textContent = value;
  }
  document.documentElement.lang = code;
  document.title = titleKey ? words[titleKey] : editorialTitle?.textContent ?? document.title;
  selectors.select.setAttribute('aria-label', words.language);
  document.querySelectorAll('[data-copy]').forEach(node => { node.textContent = words[node.dataset.copy]; });
  document.querySelectorAll('[data-category]').forEach(node => { node.textContent = categoryWords[node.dataset.category]; });
  document.querySelectorAll('[data-placeholder]').forEach(node => {
    const label = words[node.dataset.placeholder];
    node.placeholder = label;
    node.setAttribute('aria-label', label);
  });
}
function getEditorial(code) {
  if (code === 'en' || code === 'zh-CN') return null;
  if (!selectedLanguages.has(code)) {
    selectedLanguages.set(code, fetch('/locales/' + localeVersion + '/' + code + '.json', {
      signal: AbortSignal.timeout(10000),
    }).then(async response => {
      if (!response.ok) throw new Error('Language unavailable');
      const translations = await response.json();
      if (!Array.isArray(translations) || translations.length !== Number(localeCount) ||
          translations.some(text => typeof text !== 'string' || !text.trim())) {
        throw new Error('Language data is incomplete');
      }
      return translations;
    }).catch(error => {
      selectedLanguages.delete(code);
      throw error;
    }));
  }
  return selectedLanguages.get(code);
}
async function selectLanguage(code) {
  const request = ++requestNumber;
  selectors.select.setAttribute('aria-busy', 'true');
  languageStatus.textContent = '';
  try {
    const editorial = await getEditorial(code);
    if (request !== requestNumber) return;
    applyLanguage(code, editorial);
    activeLocale = code;
    activeEditorial = editorial;
    try { localStorage.setItem(languageStorage, code); } catch {}
  } catch {
    if (request !== requestNumber) return;
    languageStatus.textContent = statusMessages[activeLocale];
  }
  selectors.select.value = activeLocale;
  selectors.select.removeAttribute('aria-busy');
}
selectors.select.replaceChildren(...Object.keys(locales).map(code => new Option(
  new Intl.DisplayNames([code], { type: 'language' }).of(code), code,
)));
let preferred = 'en';
try { preferred = localStorage.getItem(languageStorage) ?? preferred; } catch {}
if (!Object.hasOwn(locales, preferred)) preferred = 'en';
selectors.select.value = preferred;
selectors.select.addEventListener('change', () => selectLanguage(selectors.select.value));
selectLanguage(preferred);

function renderProduct(product) {
  const card = document.createElement('a');
  card.className = 'product-card';
  card.href = product.href;
  if (product.image) {
    const image = new Image();
    image.src = product.image;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => image.remove(), { once: true });
    card.append(image);
  }
  const title = document.createElement('strong');
  title.textContent = product.name;
  card.append(title);
  if (product.price) {
    const price = document.createElement('span');
    price.textContent = product.price;
    card.append(price);
  }
  const details = document.createElement('span');
  details.className = 'product-detail';
  details.dataset.copy = 'detail';
  card.append(details);
  return card;
}
async function loadCatalog() {
  selectors.statusText.dataset.copy = 'loading';
  selectors.status.hidden = false;
  selectors.retry.hidden = true;
  applyLanguage(activeLocale, activeEditorial);
  try {
    const response = await fetch('/api/catalog', { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error('Catalog unavailable');
    const { products } = await response.json();
    if (!Array.isArray(products) || !products.length) throw new Error('Catalog empty');
    selectors.grid.replaceChildren(...products.map(renderProduct));
    selectors.status.hidden = true;
  } catch {
    selectors.statusText.dataset.copy = 'failed';
    selectors.retry.hidden = false;
  }
  applyLanguage(activeLocale, activeEditorial);
}
const topics = [...document.querySelectorAll('#faq-topics a')];
const groups = [...document.querySelectorAll('.faq-group')];
function showFaqTopic() {
  const target = document.getElementById(window.location.hash.slice(1));
  const active = target?.closest('.faq-group') ?? groups[0];
  for (const group of groups) group.hidden = group !== active;
  for (const topic of topics) {
    if (topic.hash === '#' + active.id) topic.setAttribute('aria-current', 'true');
    else topic.removeAttribute('aria-current');
  }
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView({ block: 'nearest' });
  }
}
if (topics.length) {
  showFaqTopic();
  window.addEventListener('hashchange', showFaqTopic);
}
if (selectors.grid) {
  selectors.retry.addEventListener('click', loadCatalog);
  loadCatalog();
}
