export const keys = [
  'categories','catalog','register','title','intro','searchLabel','search','featured',
  'details','buy','latest','browse','loading','unavailable','source',
] as const;

export const languages: Record<string, {name:string; text:readonly string[]; categories:readonly string[]}> = {
  en: {
    name:'English',
    text:['Categories','Catalog','Sign up','BBDBuy Spreadsheet','Browse products from CNFansSP and open supported listings in BBDBuy.','Search products on CNFansSP','Search','Featured listing','View details','Open in BBDBuy','Latest products','Browse CNFansSP','Loading the CNFansSP catalog…','The CNFansSP catalog is temporarily unavailable.','Data source: CNFansSP'],
    categories:['Shoes','Hoodies & sweaters','T-shirts','Jackets','Pants & shorts','Headwear','Accessories','Jerseys','Short sets','Electronics','Other finds'],
  },
  'zh-CN': {
    name:'简体中文',
    text:['商品分类','商品目录','注册','BBDBuy 商品清单','浏览 CNFansSP 商品，并在 BBDBuy 打开已支持的商品链接。','在 CNFansSP 搜索商品','搜索','精选商品','查看详情','在 BBDBuy 打开','最新商品','浏览 CNFansSP','正在加载 CNFansSP 商品目录…','CNFansSP 商品目录暂时无法加载。','数据来源：CNFansSP'],
    categories:['鞋履','卫衣与针织衫','T 恤','外套','长裤与短裤','帽饰','配饰','球衣','短款套装','电子产品','其他商品'],
  },
  de: {
    name:'Deutsch',
    text:['Kategorien','Katalog','Registrieren','BBDBuy-Produktliste','Entdecke Produkte von CNFansSP und öffne unterstützte Angebote bei BBDBuy.','Auf CNFansSP suchen','Suchen','Ausgewähltes Angebot','Details ansehen','Bei BBDBuy öffnen','Neue Produkte','CNFansSP durchsuchen','Der CNFansSP-Katalog wird geladen…','Der CNFansSP-Katalog ist vorübergehend nicht verfügbar.','Datenquelle: CNFansSP'],
    categories:['Schuhe','Hoodies & Pullover','T-Shirts','Jacken','Hosen & Shorts','Kopfbedeckungen','Accessoires','Trikots','Kurze Sets','Elektronik','Weitere Artikel'],
  },
  es: {
    name:'Español',
    text:['Categorías','Catálogo','Registrarse','Catálogo de BBDBuy','Explora productos de CNFansSP y abre los enlaces compatibles en BBDBuy.','Buscar productos en CNFansSP','Buscar','Producto destacado','Ver detalles','Abrir en BBDBuy','Últimos productos','Explorar CNFansSP','Cargando el catálogo de CNFansSP…','El catálogo de CNFansSP no está disponible temporalmente.','Fuente de datos: CNFansSP'],
    categories:['Calzado','Sudaderas y jerséis','Camisetas','Chaquetas','Pantalones y shorts','Gorras y sombreros','Accesorios','Camisetas deportivas','Conjuntos cortos','Electrónica','Otros productos'],
  },
  fr: {
    name:'Français',
    text:['Catégories','Catalogue','Créer un compte','Catalogue BBDBuy','Parcourez les produits de CNFansSP et ouvrez les annonces compatibles dans BBDBuy.','Chercher sur CNFansSP','Rechercher','Article à la une','Voir les détails','Ouvrir dans BBDBuy','Nouveautés','Parcourir CNFansSP','Chargement du catalogue CNFansSP…','Le catalogue CNFansSP est temporairement indisponible.','Source des données : CNFansSP'],
    categories:['Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons et shorts','Chapeaux et casquettes','Accessoires','Maillots','Ensembles courts','Électronique','Autres articles'],
  },
  it: {
    name:'Italiano',
    text:['Categorie','Catalogo','Registrati','Catalogo BBDBuy','Esplora i prodotti di CNFansSP e apri le inserzioni compatibili su BBDBuy.','Cerca prodotti su CNFansSP','Cerca','Prodotto in evidenza','Vedi dettagli','Apri su BBDBuy','Ultimi prodotti','Esplora CNFansSP','Caricamento del catalogo CNFansSP…','Il catalogo CNFansSP è temporaneamente non disponibile.','Fonte dei dati: CNFansSP'],
    categories:['Scarpe','Felpe e maglioni','T-shirt','Giacche','Pantaloni e shorts','Cappelli','Accessori','Maglie sportive','Completi corti','Elettronica','Altri articoli'],
  },
  pt: {
    name:'Português',
    text:['Categorias','Catálogo','Criar conta','Catálogo BBDBuy','Explore produtos da CNFansSP e abra anúncios compatíveis no BBDBuy.','Pesquisar produtos na CNFansSP','Pesquisar','Produto em destaque','Ver detalhes','Abrir no BBDBuy','Produtos recentes','Explorar CNFansSP','A carregar o catálogo da CNFansSP…','O catálogo da CNFansSP está temporariamente indisponível.','Fonte de dados: CNFansSP'],
    categories:['Calçado','Sweatshirts e camisolas','T-shirts','Casacos','Calças e calções','Chapéus e bonés','Acessórios','Camisolas desportivas','Conjuntos curtos','Eletrónica','Outros produtos'],
  },
  pl: {
    name:'Polski',
    text:['Kategorie','Katalog','Zarejestruj się','Katalog BBDBuy','Przeglądaj produkty z CNFansSP i otwieraj obsługiwane oferty w BBDBuy.','Szukaj produktów w CNFansSP','Szukaj','Polecana oferta','Zobacz szczegóły','Otwórz w BBDBuy','Najnowsze produkty','Przeglądaj CNFansSP','Ładowanie katalogu CNFansSP…','Katalog CNFansSP jest tymczasowo niedostępny.','Źródło danych: CNFansSP'],
    categories:['Buty','Bluzy i swetry','Koszulki','Kurtki','Spodnie i szorty','Nakrycia głowy','Akcesoria','Koszulki sportowe','Krótkie zestawy','Elektronika','Inne produkty'],
  },
};

const additionalLocales = [
  ['nl','Nederlands','Categorieën|Catalogus|Registreren|BBDBuy-productlijst|Bekijk CNFansSP-producten en open ondersteunde links in BBDBuy.|Zoeken op CNFansSP|Zoeken|Uitgelicht product|Details bekijken|Openen in BBDBuy|Nieuwste producten|CNFansSP bekijken|Catalogus wordt geladen…|De CNFansSP-catalogus is tijdelijk niet beschikbaar.|Bron: CNFansSP','Schoenen|Truien en hoodies|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Korte sets|Elektronica|Overig'],
  ['sv','Svenska','Kategorier|Katalog|Registrera dig|BBDBuy-produktlista|Visa produkter från CNFansSP och öppna kompatibla länkar i BBDBuy.|Sök på CNFansSP|Sök|Utvald produkt|Visa detaljer|Öppna i BBDBuy|Senaste produkter|Visa CNFansSP|Katalogen laddas…|CNFansSP-katalogen är tillfälligt otillgänglig.|Källa: CNFansSP','Skor|Tröjor och huvtröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Korta set|Elektronik|Övrigt'],
  ['da','Dansk','Kategorier|Katalog|Tilmeld dig|BBDBuy-produktliste|Gennemse produkter fra CNFansSP, og åbn understøttede links i BBDBuy.|Søg på CNFansSP|Søg|Udvalgt produkt|Vis detaljer|Åbn i BBDBuy|Nyeste produkter|Gennemse CNFansSP|Kataloget indlæses…|CNFansSP-kataloget er midlertidigt utilgængeligt.|Kilde: CNFansSP','Sko|Trøjer og hættetrøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Korte sæt|Elektronik|Øvrigt'],
  ['fi','Suomi','Kategoriat|Luettelo|Rekisteröidy|BBDBuy-tuotelista|Selaa CNFansSP:n tuotteita ja avaa tuetut linkit BBDBuyssa.|Hae CNFansSP:stä|Hae|Poimittu tuote|Näytä tiedot|Avaa BBDBuyssa|Uusimmat tuotteet|Selaa CNFansSP:tä|Luetteloa ladataan…|CNFansSP:n luettelo ei ole tilapäisesti saatavilla.|Lähde: CNFansSP','Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Lyhyet asusetit|Elektroniikka|Muut tuotteet'],
  ['ro','Română','Categorii|Catalog|Înregistrare|Catalog BBDBuy|Răsfoiește produsele CNFansSP și deschide linkurile compatibile în BBDBuy.|Caută pe CNFansSP|Caută|Produs recomandat|Vezi detalii|Deschide în BBDBuy|Produse recente|Răsfoiește CNFansSP|Se încarcă catalogul…|Catalogul CNFansSP este temporar indisponibil.|Sursa datelor: CNFansSP','Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri sportive|Seturi scurte|Electronice|Alte produse'],
  ['cs','Čeština','Kategorie|Katalog|Registrace|Katalog BBDBuy|Procházejte produkty z CNFansSP a otevírejte podporované odkazy v BBDBuy.|Hledat na CNFansSP|Hledat|Vybraný produkt|Zobrazit podrobnosti|Otevřít v BBDBuy|Nejnovější produkty|Procházet CNFansSP|Načítání katalogu…|Katalog CNFansSP je dočasně nedostupný.|Zdroj dat: CNFansSP','Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Krátké soupravy|Elektronika|Ostatní'],
  ['sk','Slovenčina','Kategórie|Katalóg|Registrácia|Katalóg BBDBuy|Prehliadajte produkty z CNFansSP a otvorte podporované odkazy v BBDBuy.|Hľadať na CNFansSP|Hľadať|Vybraný produkt|Zobraziť podrobnosti|Otvoriť v BBDBuy|Najnovšie produkty|Prehliadať CNFansSP|Načítava sa katalóg…|Katalóg CNFansSP je dočasne nedostupný.|Zdroj údajov: CNFansSP','Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Krátke súpravy|Elektronika|Ostatné'],
  ['hu','Magyar','Kategóriák|Katalógus|Regisztráció|BBDBuy terméklista|Böngéssz a CNFansSP termékei között, és nyisd meg a támogatott linkeket a BBDBuyban.|Keresés a CNFansSP-n|Keresés|Kiemelt termék|Részletek|Megnyitás a BBDBuyban|Legújabb termékek|A CNFansSP böngészése|A katalógus betöltése…|A CNFansSP katalógusa átmenetileg nem érhető el.|Adatforrás: CNFansSP','Cipők|Pulóverek és kapucnis felsők|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Mezek|Rövid szettek|Elektronika|Egyéb'],
  ['el','Ελληνικά','Κατηγορίες|Κατάλογος|Εγγραφή|Κατάλογος BBDBuy|Περιηγηθείτε στα προϊόντα του CNFansSP και ανοίξτε τους συμβατούς συνδέσμους στο BBDBuy.|Αναζήτηση στο CNFansSP|Αναζήτηση|Επιλεγμένο προϊόν|Προβολή λεπτομερειών|Άνοιγμα στο BBDBuy|Νεότερα προϊόντα|Περιήγηση στο CNFansSP|Φόρτωση καταλόγου…|Ο κατάλογος CNFansSP δεν είναι προσωρινά διαθέσιμος.|Πηγή δεδομένων: CNFansSP','Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Κοντά σετ|Ηλεκτρονικά|Άλλα προϊόντα'],
  ['hr','Hrvatski','Kategorije|Katalog|Registracija|Katalog BBDBuy|Pregledajte proizvode s CNFansSP-a i otvorite podržane poveznice u BBDBuyu.|Pretraži CNFansSP|Traži|Istaknuti proizvod|Prikaži detalje|Otvori u BBDBuyu|Najnoviji proizvodi|Pregledaj CNFansSP|Učitavanje kataloga…|Katalog CNFansSP trenutačno nije dostupan.|Izvor podataka: CNFansSP','Obuća|Hudice i puloveri|Majice|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Dresovi|Kratki kompleti|Elektronika|Ostalo'],
  ['sl','Slovenščina','Kategorije|Katalog|Registracija|Katalog BBDBuy|Brskajte po izdelkih s CNFansSP in odprite podprte povezave v BBDBuy.|Išči na CNFansSP|Išči|Izpostavljeni izdelek|Prikaži podrobnosti|Odpri v BBDBuy|Najnovejši izdelki|Brskaj po CNFansSP|Nalaganje kataloga…|Katalog CNFansSP začasno ni na voljo.|Vir podatkov: CNFansSP','Obutev|Jopice in puloverji|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Kratki kompleti|Elektronika|Drugo'],
  ['bg','Български','Категории|Каталог|Регистрация|Каталог BBDBuy|Разгледайте продуктите на CNFansSP и отворете поддържаните връзки в BBDBuy.|Търсене в CNFansSP|Търси|Избран продукт|Виж подробности|Отвори в BBDBuy|Най-нови продукти|Разгледай CNFansSP|Зареждане на каталога…|Каталогът на CNFansSP временно не е достъпен.|Източник: CNFansSP','Обувки|Суитшърти и пуловери|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Спортни фланелки|Къси комплекти|Електроника|Други'],
  ['ja','日本語','カテゴリ|商品一覧|登録|BBDBuy 商品一覧|CNFansSP の商品を閲覧し、対応リンクを BBDBuy で開けます。|CNFansSP で商品を検索|検索|注目の商品|詳細を見る|BBDBuy で開く|新着商品|CNFansSP を閲覧|商品一覧を読み込み中…|CNFansSP の商品一覧は一時的に利用できません。|データ提供元：CNFansSP','靴|パーカー・セーター|Tシャツ|ジャケット|パンツ・ショートパンツ|帽子|アクセサリー|ユニフォーム|ショート丈セット|電子機器|その他'],
  ['ko','한국어','카테고리|상품 목록|가입|BBDBuy 상품 목록|CNFansSP의 상품을 둘러보고 지원되는 링크를 BBDBuy에서 열어 보세요.|CNFansSP에서 상품 검색|검색|추천 상품|상세 보기|BBDBuy에서 열기|최신 상품|CNFansSP 둘러보기|상품 목록을 불러오는 중…|CNFansSP 상품 목록을 일시적으로 불러올 수 없습니다.|데이터 출처: CNFansSP','신발|후드티·스웨터|티셔츠|재킷|바지·반바지|모자|액세서리|유니폼|쇼트 세트|전자제품|기타'],
] as const;

for (const [code, name, text, categories] of additionalLocales) {
  languages[code] = { name, text: text.split('|'), categories: categories.split('|') };
}

export const chrome: Record<string, readonly string[]> = {
  en:['Guides','Account','Log in','All FAQs','All guides'],
  'zh-CN':['指南','账户','登录','全部常见问题','全部指南'],
  de:['Ratgeber','Konto','Anmelden','Alle Fragen','Alle Ratgeber'],
  es:['Guías','Cuenta','Iniciar sesión','Todas las preguntas','Todas las guías'],
  fr:['Guides','Compte','Se connecter','Toutes les questions','Tous les guides'],
  it:['Guide','Account','Accedi','Tutte le domande','Tutte le guide'],
  pt:['Guias','Conta','Iniciar sessão','Todas as perguntas','Todos os guias'],
  pl:['Poradniki','Konto','Zaloguj się','Wszystkie pytania','Wszystkie poradniki'],
};
Object.assign(chrome, {
  "nl": [
    "Handleidingen",
    "Account",
    "Inloggen",
    "Alle vragen",
    "Alle handleidingen"
  ],
  "sv": [
    "Guider",
    "Konto",
    "Logga in",
    "Alla frågor",
    "Alla guider"
  ],
  "da": [
    "Guider",
    "Konto",
    "Log ind",
    "Alle spørgsmål",
    "Alle guider"
  ],
  "fi": [
    "Oppaat",
    "Tili",
    "Kirjaudu",
    "Kaikki kysymykset",
    "Kaikki oppaat"
  ],
  "cs": [
    "Průvodci",
    "Účet",
    "Přihlásit se",
    "Všechny otázky",
    "Všichni průvodci"
  ],
  "ro": [
    "Ghiduri",
    "Cont",
    "Autentificare",
    "Toate întrebările",
    "Toate ghidurile"
  ],
  "el": [
    "Οδηγοί",
    "Λογαριασμός",
    "Σύνδεση",
    "Όλες οι ερωτήσεις",
    "Όλοι οι οδηγοί"
  ],
  "hu": [
    "Útmutatók",
    "Fiók",
    "Bejelentkezés",
    "Összes kérdés",
    "Összes útmutató"
  ],
  "sk": [
    "Návody",
    "Účet",
    "Prihlásiť sa",
    "Všetky otázky",
    "Všetky návody"
  ],
  "hr": [
    "Vodiči",
    "Račun",
    "Prijava",
    "Sva pitanja",
    "Svi vodiči"
  ],
  "sl": [
    "Vodniki",
    "Račun",
    "Prijava",
    "Vsa vprašanja",
    "Vsi vodniki"
  ],
  "bg": [
    "Ръководства",
    "Профил",
    "Вход",
    "Всички въпроси",
    "Всички ръководства"
  ],
  "ja": [
    "ガイド",
    "アカウント",
    "ログイン",
    "よくある質問一覧",
    "ガイド一覧"
  ],
  "ko": [
    "가이드",
    "계정",
    "로그인",
    "모든 질문",
    "모든 가이드"
  ]
});
