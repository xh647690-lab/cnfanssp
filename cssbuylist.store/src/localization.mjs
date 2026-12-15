const keys = 'sheet intro categories catalog register search browse latest all loading fallback down footer buy details'.split(' ');
export const locales = {
 en: ['English','Spreadsheet|Explore products from CNFansSP and open the listings that interest you.|Categories|Catalog|Register|Search|Browse products|Latest products|View all products|Loading catalog…|Last available catalog from CNFansSP|Catalog temporarily unavailable.|Independent catalog. Product data from CNFansSP.|Buy on CSSBuy|View details','Shoes|Hoodies|T-shirts|Jackets|Pants|Headwear|Accessories|Jerseys|Electronics|Other'],
 zh: ['简体中文','购物清单|浏览 CNFansSP 商品，打开你感兴趣的商品详情。|分类|商品目录|注册|搜索|浏览商品|最新商品|查看全部商品|正在读取商品…|显示上次可用的 CNFansSP 商品目录|商品目录暂时无法读取。|独立商品目录，商品数据来自 CNFansSP。|去 CSSBuy 购买|查看详情','鞋类|连帽衫|T 恤|夹克|裤装|帽饰|配饰|球衣|电子产品|其他'],
 es: ['Español','Hoja de compras|Explora los productos de CNFansSP y abre las fichas que te interesen.|Categorías|Catálogo|Registrarse|Buscar|Explorar productos|Últimos productos|Ver todos los productos|Cargando catálogo…|Último catálogo disponible de CNFansSP|Catálogo temporalmente no disponible.|Catálogo independiente. Datos de CNFansSP.|Comprar en CSSBuy|Ver detalles','Zapatos|Sudaderas|Camisetas|Chaquetas|Pantalones|Sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros'],
 fr: ['Français','Liste d’achats|Parcourez les produits de CNFansSP et ouvrez les fiches qui vous intéressent.|Catégories|Catalogue|S’inscrire|Rechercher|Parcourir les produits|Derniers produits|Voir tous les produits|Chargement du catalogue…|Dernier catalogue disponible de CNFansSP|Catalogue temporairement indisponible.|Catalogue indépendant. Données issues de CNFansSP.|Acheter sur CSSBuy|Voir les détails','Chaussures|Sweats à capuche|T-shirts|Vestes|Pantalons|Couvre-chefs|Accessoires|Maillots|Électronique|Autres'],
 de: ['Deutsch','Einkaufsliste|Entdecke Produkte von CNFansSP und öffne die Angebote, die dich interessieren.|Kategorien|Katalog|Registrieren|Suchen|Produkte ansehen|Neueste Produkte|Alle Produkte ansehen|Katalog wird geladen…|Zuletzt verfügbarer Katalog von CNFansSP|Katalog vorübergehend nicht verfügbar.|Unabhängiger Katalog. Produktdaten von CNFansSP.|Bei CSSBuy kaufen|Details ansehen','Schuhe|Kapuzenpullover|T-Shirts|Jacken|Hosen|Kopfbedeckungen|Zubehör|Trikots|Elektronik|Sonstiges'],
 it: ['Italiano','Lista della spesa|Esplora i prodotti di CNFansSP e apri le schede che ti interessano.|Categorie|Catalogo|Registrati|Cerca|Sfoglia i prodotti|Ultimi prodotti|Vedi tutti i prodotti|Caricamento del catalogo…|Ultimo catalogo disponibile di CNFansSP|Catalogo temporaneamente non disponibile.|Catalogo indipendente. Dati di CNFansSP.|Acquista su CSSBuy|Vedi dettagli','Scarpe|Felpe con cappuccio|Magliette|Giacche|Pantaloni|Copricapi|Accessori|Maglie sportive|Elettronica|Altro'],
 pt: ['Português','Lista de compras|Explore os produtos da CNFansSP e abra os anúncios de seu interesse.|Categorias|Catálogo|Cadastre-se|Pesquisar|Explorar produtos|Últimos produtos|Ver todos os produtos|Carregando catálogo…|Último catálogo disponível da CNFansSP|Catálogo temporariamente indisponível.|Catálogo independente. Dados da CNFansSP.|Comprar na CSSBuy|Ver detalhes','Calçados|Moletons|Camisetas|Jaquetas|Calças|Chapéus|Acessórios|Camisas esportivas|Eletrônicos|Outros'],
 pl: ['Polski','Lista zakupów|Przeglądaj produkty CNFansSP i otwieraj interesujące Cię oferty.|Kategorie|Katalog|Zarejestruj się|Szukaj|Przeglądaj produkty|Najnowsze produkty|Zobacz wszystkie produkty|Wczytywanie katalogu…|Ostatni dostępny katalog CNFansSP|Katalog chwilowo niedostępny.|Niezależny katalog. Dane z CNFansSP.|Kup w CSSBuy|Zobacz szczegóły','Buty|Bluzy z kapturem|Koszulki|Kurtki|Spodnie|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne'],
 nl: ['Nederlands','Boodschappenlijst|Bekijk producten van CNFansSP en open de artikelen die je interesseren.|Categorieën|Catalogus|Registreren|Zoeken|Producten bekijken|Nieuwste producten|Alle producten bekijken|Catalogus laden…|Laatst beschikbare catalogus van CNFansSP|Catalogus tijdelijk niet beschikbaar.|Onafhankelijke catalogus. Productgegevens van CNFansSP.|Kopen bij CSSBuy|Details bekijken','Schoenen|Hoodies|T-shirts|Jassen|Broeken|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig'],
 ro: ['Română','Listă de cumpărături|Explorează produsele CNFansSP și deschide ofertele care te interesează.|Categorii|Catalog|Înregistrează-te|Caută|Explorează produsele|Cele mai noi produse|Vezi toate produsele|Se încarcă catalogul…|Ultimul catalog disponibil de la CNFansSP|Catalogul este temporar indisponibil.|Catalog independent. Date de la CNFansSP.|Cumpără pe CSSBuy|Vezi detalii','Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni|Șepci și pălării|Accesorii|Tricouri sportive|Electronice|Altele'],
 sv: ['Svenska','Inköpslista|Utforska produkter från CNFansSP och öppna de annonser som intresserar dig.|Kategorier|Katalog|Registrera dig|Sök|Bläddra bland produkter|Nyaste produkter|Visa alla produkter|Läser in katalogen…|Senast tillgängliga katalog från CNFansSP|Katalogen är tillfälligt otillgänglig.|Oberoende katalog. Produktdata från CNFansSP.|Köp på CSSBuy|Visa detaljer','Skor|Huvtröjor|T-tröjor|Jackor|Byxor|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt'],
 da: ['Dansk','Indkøbsliste|Se produkter fra CNFansSP, og åbn de opslag, der interesserer dig.|Kategorier|Katalog|Tilmeld dig|Søg|Gennemse produkter|Nyeste produkter|Se alle produkter|Indlæser katalog…|Senest tilgængelige katalog fra CNFansSP|Kataloget er midlertidigt utilgængeligt.|Uafhængigt katalog. Produktdata fra CNFansSP.|Køb på CSSBuy|Se detaljer','Sko|Hættetrøjer|T-shirts|Jakker|Bukser|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet'],
 fi: ['Suomi','Ostoslista|Selaa CNFansSP:n tuotteita ja avaa kiinnostavat ilmoitukset.|Kategoriat|Luettelo|Rekisteröidy|Hae|Selaa tuotteita|Uusimmat tuotteet|Näytä kaikki tuotteet|Ladataan luetteloa…|Viimeisin saatavilla oleva CNFansSP-luettelo|Luettelo on tilapäisesti poissa käytöstä.|Riippumaton luettelo. Tuotetiedot CNFansSP:stä.|Osta CSSBuyssa|Näytä tiedot','Kengät|Hupparit|T-paidat|Takit|Housut|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut'],
 el: ['Ελληνικά','Λίστα αγορών|Δες προϊόντα από το CNFansSP και άνοιξε τις καταχωρίσεις που σε ενδιαφέρουν.|Κατηγορίες|Κατάλογος|Εγγραφή|Αναζήτηση|Περιήγηση στα προϊόντα|Νεότερα προϊόντα|Προβολή όλων των προϊόντων|Φόρτωση καταλόγου…|Τελευταίος διαθέσιμος κατάλογος από το CNFansSP|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος.|Ανεξάρτητος κατάλογος. Δεδομένα από το CNFansSP.|Αγορά στο CSSBuy|Προβολή λεπτομερειών','Παπούτσια|Φούτερ με κουκούλα|Μπλουζάκια|Μπουφάν|Παντελόνια|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα'],
 cs: ['Čeština','Nákupní seznam|Procházej produkty CNFansSP a otevři si nabídky, které tě zajímají.|Kategorie|Katalog|Zaregistrovat se|Hledat|Procházet produkty|Nejnovější produkty|Zobrazit všechny produkty|Načítání katalogu…|Poslední dostupný katalog CNFansSP|Katalog je dočasně nedostupný.|Nezávislý katalog. Údaje z CNFansSP.|Koupit na CSSBuy|Zobrazit podrobnosti','Boty|Mikiny s kapucí|Trička|Bundy|Kalhoty|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní'],
 hu: ['Magyar','Bevásárlólista|Böngéssz a CNFansSP termékei között, és nyisd meg az érdekes ajánlatokat.|Kategóriák|Katalógus|Regisztráció|Keresés|Termékek böngészése|Legújabb termékek|Összes termék megtekintése|A katalógus betöltése…|A CNFansSP legutóbb elérhető katalógusa|A katalógus átmenetileg nem elérhető.|Független katalógus. Termékadatok a CNFansSP-től.|Vásárlás a CSSBuyon|Részletek megtekintése','Cipők|Kapucnis pulóverek|Pólók|Dzsekik|Nadrágok|Fejfedők|Kiegészítők|Mezek|Elektronika|Egyéb'],
 tr: ['Türkçe','Alışveriş listesi|CNFansSP ürünlerini keşfet ve ilgini çeken ilanları aç.|Kategoriler|Katalog|Kaydol|Ara|Ürünlere göz at|En yeni ürünler|Tüm ürünleri görüntüle|Katalog yükleniyor…|CNFansSP’nin son erişilebilir kataloğu|Katalog geçici olarak kullanılamıyor.|Bağımsız katalog. Ürün verileri CNFansSP’den gelir.|CSSBuy’da satın al|Ayrıntıları gör','Ayakkabılar|Kapüşonlular|Tişörtler|Ceketler|Pantolonlar|Şapkalar|Aksesuarlar|Formalar|Elektronik|Diğer'],
 ja: ['日本語','買い物リスト|CNFansSP の商品を見て、気になる商品のページを開けます。|カテゴリー|カタログ|登録|検索|商品を見る|最新の商品|すべての商品を見る|カタログを読み込み中…|CNFansSP の最後に取得したカタログ|カタログは一時的に利用できません。|独立した商品カタログ。商品情報は CNFansSP から取得しています。|CSSBuy で購入|詳細を見る','靴|パーカー|Tシャツ|ジャケット|パンツ|帽子|アクセサリー|ユニフォーム|電子機器|その他'],
 ko: ['한국어','쇼핑 목록|CNFansSP 상품을 둘러보고 관심 있는 상품 페이지를 여세요.|카테고리|카탈로그|가입|검색|상품 둘러보기|최신 상품|모든 상품 보기|카탈로그를 불러오는 중…|CNFansSP에서 마지막으로 불러온 카탈로그|카탈로그를 일시적으로 불러올 수 없습니다.|독립 카탈로그입니다. 상품 데이터는 CNFansSP에서 제공합니다.|CSSBuy에서 구매|상세 보기','신발|후드티|티셔츠|재킷|바지|모자|액세서리|유니폼|전자제품|기타'],
 id: ['Bahasa Indonesia','Daftar belanja|Jelajahi produk CNFansSP dan buka daftar produk yang menarik bagi Anda.|Kategori|Katalog|Daftar|Cari|Jelajahi produk|Produk terbaru|Lihat semua produk|Memuat katalog…|Katalog terakhir yang tersedia dari CNFansSP|Katalog sementara tidak tersedia.|Katalog independen. Data produk dari CNFansSP.|Beli di CSSBuy|Lihat detail','Sepatu|Hoodie|Kaus|Jaket|Celana|Topi|Aksesori|Jersi|Elektronik|Lainnya'],
 vi: ['Tiếng Việt','Danh sách mua sắm|Khám phá sản phẩm từ CNFansSP và mở những trang sản phẩm bạn quan tâm.|Danh mục|Danh sách sản phẩm|Đăng ký|Tìm kiếm|Duyệt sản phẩm|Sản phẩm mới nhất|Xem tất cả sản phẩm|Đang tải danh sách…|Danh sách gần nhất từ CNFansSP|Danh sách tạm thời không khả dụng.|Danh sách độc lập. Dữ liệu sản phẩm từ CNFansSP.|Mua trên CSSBuy|Xem chi tiết','Giày|Áo hoodie|Áo thun|Áo khoác|Quần|Mũ|Phụ kiện|Áo thể thao|Đồ điện tử|Khác'],
 uk: ['Українська','Список покупок|Переглядайте товари CNFansSP і відкривайте цікаві пропозиції.|Категорії|Каталог|Зареєструватися|Пошук|Переглянути товари|Нові товари|Усі товари|Завантаження каталогу…|Останній доступний каталог CNFansSP|Каталог тимчасово недоступний.|Незалежний каталог. Дані товарів з CNFansSP.|Купити на CSSBuy|Переглянути деталі','Взуття|Худі|Футболки|Куртки|Штани|Головні убори|Аксесуари|Спортивні футболки|Електроніка|Інше'],
};
const categoryAliases = Object.fromEntries([
  ['shoe','shoes','sneaker','sneakers'], ['hoodie','hoodies','hoodies/sweaters'],
  ['t-shirt','t-shirts','tshirt','tshirts'], ['jacket','jackets'], ['pants','pants/shorts'],
  ['headwear','hat','hats'], ['accessory','accessories'], ['jersey','jerseys'],
  ['electronics','electronic'], ['other','other stuff'],
  ['sweatshirts','sweatshirt','sweater','sweaters'], ['shorts','short'],
  ['short sets','sets'],
].flatMap((aliases,index)=>aliases.map(alias=>[alias,index])));
const extraCategories = {
 en:'Sweatshirts|Shorts|Sets', zh:'卫衣|短裤|套装', es:'Sudaderas|Pantalones cortos|Conjuntos',
 fr:'Sweats|Shorts|Ensembles', de:'Sweatshirts|Shorts|Sets', it:'Felpe|Pantaloncini|Completi',
 pt:'Moletons|Shorts|Conjuntos', pl:'Bluzy|Krótkie spodenki|Zestawy', nl:'Sweaters|Korte broeken|Sets',
 ro:'Bluze sport|Pantaloni scurți|Seturi', sv:'Tröjor|Shorts|Set', da:'Sweatshirts|Shorts|Sæt',
 fi:'Collegepaidat|Shortsit|Asukokonaisuudet', el:'Φούτερ|Σορτς|Σετ', cs:'Mikiny|Kraťasy|Soupravy',
 hu:'Pulóverek|Rövidnadrágok|Szett', tr:'Sweatshirtler|Şortlar|Takımlar',
 ja:'スウェット|ショートパンツ|セット', ko:'맨투맨|반바지|세트',
 id:'Sweater|Celana pendek|Setelan', vi:'Áo nỉ|Quần short|Bộ đồ', uk:'Світшоти|Шорти|Комплекти',
};

export function localizeProduct(name, labels, code) {
  if (code === 'en') return name;
  const parts = name.match(/^(.+?)(\s*[-–—#]\s*[\da-z]+|\s+\d[\da-z]*|[（(]\d+[）)])?$/iu);
  if (!parts) return name;
  const key = parts[1].trim().toLowerCase().replace(/[_–—]/g, '-').replace(/\s*\/\s*/g, '/');
  const category = Object.hasOwn(categoryAliases, key) ? categoryAliases[key] : undefined;
  return category === undefined ? name : labels[category] + (parts[2] ?? '');
}


const searchRequired = {
  en:'Enter a search term.', zh:'请输入搜索关键词。', es:'Introduce un término de búsqueda.',
  fr:'Saisissez un terme de recherche.', de:'Gib einen Suchbegriff ein.', it:'Inserisci un termine di ricerca.',
  pt:'Digite um termo de pesquisa.', pl:'Wpisz wyszukiwane hasło.', nl:'Voer een zoekterm in.',
  ro:'Introdu un termen de căutare.', sv:'Ange ett sökord.', da:'Indtast et søgeord.',
  fi:'Anna hakusana.', el:'Πληκτρολόγησε έναν όρο αναζήτησης.', cs:'Zadej hledaný výraz.',
  hu:'Adj meg egy keresőkifejezést.', tr:'Bir arama terimi gir.', ja:'検索キーワードを入力してください。',
  ko:'검색어를 입력하세요.', id:'Masukkan kata kunci pencarian.', vi:'Nhập từ khóa tìm kiếm.',
  uk:'Введіть пошуковий запит.',
};

export const localeCookie = 'cssbuy_locale';

export function getLocalization(code, editorial) {
  const [,copy,categoryCopy] = locales[code];
  const translations = {
    ...Object.fromEntries(copy.split('|').map((value,index) => [keys[index],value])),
    ...editorial,
  };
  const categoryLabels = (categoryCopy + '|' + extraCategories[code]).split('|');
  translations.searchRequired = searchRequired[code];
  if (code !== 'en') {
    for (const key of ['q:two-ids','b:weidian-links:0','b:cssbuy-spreadsheet:1']) {
      translations[key] = translations[key].replace(/Jersey-60/g, categoryLabels[7] + '-60');
    }
  }
  return { translations, categoryLabels };
}

export function localizedTitle(code, key, translations, originalTitle) {
  return key ? translations[key] + ' | CSSBuy' : code === 'en' ? originalTitle : 'CSSBuy ' + translations.sheet;
}
