export const keys = [
  'categories','catalog','register','title','intro','searchLabel','search','featured',
  'details','buy','latest','browse','loading','unavailable','source','guides','account','login',
  'faq','language','weidian','searchRequired','shorts',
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

function addLocale(code: string, name: string, text: string, categories: string) {
  languages[code] = { name, text: text.split('|'), categories: categories.split('|') };
}

addLocale('nl','Nederlands','Categorieën|Catalogus|Registreren|BBDBuy-productlijst|Bekijk producten van CNFansSP en open ondersteunde aanbiedingen in BBDBuy.|Zoeken op CNFansSP|Zoeken|Uitgelicht product|Details bekijken|Openen in BBDBuy|Nieuwste producten|Bekijk CNFansSP|CNFansSP-catalogus laden…|De catalogus is tijdelijk niet beschikbaar.|Gegevensbron: CNFansSP','Schoenen|Truien en hoodies|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Korte sets|Elektronica|Overige producten');
addLocale('sv','Svenska','Kategorier|Katalog|Registrera dig|BBDBuy-produktlista|Bläddra bland produkter från CNFansSP och öppna länkar i BBDBuy.|Sök på CNFansSP|Sök|Utvald produkt|Visa detaljer|Öppna i BBDBuy|Senaste produkter|Besök CNFansSP|Läser in katalogen…|Katalogen är tillfälligt otillgänglig.|Datakälla: CNFansSP','Skor|Huvtröjor och tröjor|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Tillbehör|Matchtröjor|Korta set|Elektronik|Övrigt');
addLocale('da','Dansk','Kategorier|Katalog|Tilmeld dig|BBDBuy-produktliste|Se produkter fra CNFansSP og åbn understøttede varer i BBDBuy.|Søg på CNFansSP|Søg|Udvalgt vare|Se detaljer|Åbn i BBDBuy|Nyeste produkter|Besøg CNFansSP|Indlæser kataloget…|Kataloget er midlertidigt utilgængeligt.|Datakilde: CNFansSP','Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Spillertrøjer|Korte sæt|Elektronik|Andre varer');
addLocale('fi','Suomi','Kategoriat|Luettelo|Rekisteröidy|BBDBuy-tuotelista|Selaa CNFansSP-tuotteita ja avaa tuetut kohteet BBDBuyssa.|Hae CNFansSP:stä|Hae|Poiminta|Katso tiedot|Avaa BBDBuyssa|Uusimmat tuotteet|Selaa CNFansSP:tä|Luetteloa ladataan…|Luettelo ei ole tilapäisesti saatavilla.|Tietolähde: CNFansSP','Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Lyhyet asukokonaisuudet|Elektroniikka|Muut tuotteet');
addLocale('cs','Čeština','Kategorie|Katalog|Registrovat se|Katalog BBDBuy|Procházejte zboží z CNFansSP a otevírejte podporované nabídky v BBDBuy.|Hledat na CNFansSP|Hledat|Vybraná nabídka|Zobrazit podrobnosti|Otevřít v BBDBuy|Nejnovější zboží|Procházet CNFansSP|Načítání katalogu…|Katalog je dočasně nedostupný.|Zdroj dat: CNFansSP','Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Krátké soupravy|Elektronika|Ostatní zboží');
addLocale('ro','Română','Categorii|Catalog|Înregistrare|Catalog BBDBuy|Explorează produsele CNFansSP și deschide ofertele compatibile în BBDBuy.|Caută pe CNFansSP|Caută|Produs recomandat|Vezi detaliile|Deschide în BBDBuy|Produse noi|Explorează CNFansSP|Se încarcă catalogul…|Catalogul este temporar indisponibil.|Sursă de date: CNFansSP','Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri sportive|Seturi scurte|Electronice|Alte produse');
addLocale('el','Ελληνικά','Κατηγορίες|Κατάλογος|Εγγραφή|Κατάλογος BBDBuy|Περιηγηθείτε στα προϊόντα του CNFansSP και ανοίξτε τις συμβατές καταχωρίσεις στο BBDBuy.|Αναζήτηση στο CNFansSP|Αναζήτηση|Επιλεγμένο προϊόν|Δείτε λεπτομέρειες|Άνοιγμα στο BBDBuy|Νέα προϊόντα|Περιήγηση στο CNFansSP|Φόρτωση καταλόγου…|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος.|Πηγή δεδομένων: CNFansSP','Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Κοντά σετ|Ηλεκτρονικά|Άλλα προϊόντα');
addLocale('hu','Magyar','Kategóriák|Katalógus|Regisztráció|BBDBuy terméklista|Böngéssz a CNFansSP termékei között, és nyisd meg a támogatott ajánlatokat a BBDBuy felületén.|Keresés a CNFansSP-n|Keresés|Kiemelt termék|Részletek|Megnyitás a BBDBuy-ban|Legújabb termékek|CNFansSP böngészése|A katalógus betöltése…|A katalógus átmenetileg nem érhető el.|Adatforrás: CNFansSP','Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Sportmezek|Rövid szettek|Elektronika|Egyéb termékek');
addLocale('sk','Slovenčina','Kategórie|Katalóg|Registrácia|Katalóg BBDBuy|Prezerajte si produkty z CNFansSP a otvárajte podporované ponuky v BBDBuy.|Hľadať na CNFansSP|Hľadať|Vybraný produkt|Zobraziť podrobnosti|Otvoriť v BBDBuy|Najnovšie produkty|Prehliadať CNFansSP|Načítava sa katalóg…|Katalóg je dočasne nedostupný.|Zdroj údajov: CNFansSP','Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Krátke súpravy|Elektronika|Ostatné produkty');
addLocale('hr','Hrvatski','Kategorije|Katalog|Registracija|Katalog BBDBuy|Pregledajte proizvode s CNFansSP-a i otvorite podržane ponude u BBDBuyu.|Pretraži CNFansSP|Pretraži|Istaknuti proizvod|Pogledaj detalje|Otvori u BBDBuyu|Najnoviji proizvodi|Pregledaj CNFansSP|Učitavanje kataloga…|Katalog je privremeno nedostupan.|Izvor podataka: CNFansSP','Obuća|Majice s kapuljačom i puloveri|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Dresovi|Kratki kompleti|Elektronika|Ostali proizvodi');
addLocale('sl','Slovenščina','Kategorije|Katalog|Registracija|Katalog BBDBuy|Brskajte po izdelkih CNFansSP in podprte ponudbe odprite v BBDBuy.|Išči na CNFansSP|Išči|Izpostavljeni izdelek|Poglej podrobnosti|Odpri v BBDBuy|Najnovejši izdelki|Brskaj po CNFansSP|Nalaganje kataloga…|Katalog začasno ni na voljo.|Vir podatkov: CNFansSP','Čevlji|Puloverji s kapuco in jopice|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Kratki kompleti|Elektronika|Drugi izdelki');
addLocale('lt','Lietuvių','Kategorijos|Katalogas|Registruotis|BBDBuy katalogas|Naršykite CNFansSP prekes ir atverkite palaikomus pasiūlymus BBDBuy svetainėje.|Ieškoti CNFansSP|Ieškoti|Išskirtinė prekė|Peržiūrėti informaciją|Atverti BBDBuy|Naujausios prekės|Naršyti CNFansSP|Įkeliamas katalogas…|Katalogas laikinai nepasiekiamas.|Duomenų šaltinis: CNFansSP','Avalynė|Džemperiai ir megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Aksesuarai|Sportiniai marškinėliai|Trumpi komplektai|Elektronika|Kitos prekės');
addLocale('lv','Latviešu','Kategorijas|Katalogs|Reģistrēties|BBDBuy katalogs|Pārlūkojiet CNFansSP preces un atveriet atbalstītos piedāvājumus BBDBuy vietnē.|Meklēt CNFansSP|Meklēt|Izcelta prece|Skatīt informāciju|Atvērt BBDBuy|Jaunākās preces|Pārlūkot CNFansSP|Notiek kataloga ielāde…|Katalogs īslaicīgi nav pieejams.|Datu avots: CNFansSP','Apavi|Džemperi un kapučjakas|T krekli|Jakas|Bikses un šorti|Galvassegas|Aksesuāri|Sporta krekli|Īsie komplekti|Elektronika|Citas preces');
addLocale('et','Eesti','Kategooriad|Kataloog|Registreeru|BBDBuy kataloog|Sirvi CNFansSP tooteid ja ava toetatud pakkumised BBDBuys.|Otsi CNFansSP-st|Otsi|Esiletõstetud toode|Vaata üksikasju|Ava BBDBuys|Uusimad tooted|Sirvi CNFansSP-d|Kataloogi laadimine…|Kataloog pole ajutiselt saadaval.|Andmeallikas: CNFansSP','Jalanõud|Kapuutsidega dressipluusid ja kampsunid|T-särgid|Joped|Püksid ja lühikesed püksid|Peakatted|Aksessuaarid|Spordisärgid|Lühikesed komplektid|Elektroonika|Muud tooted');

const navigation = {
  "en": [
    "Guides",
    "Account",
    "Log in"
  ],
  "zh-CN": [
    "指南",
    "账户",
    "登录"
  ],
  "de": [
    "Ratgeber",
    "Konto",
    "Anmelden"
  ],
  "es": [
    "Guías",
    "Cuenta",
    "Iniciar sesión"
  ],
  "fr": [
    "Guides",
    "Compte",
    "Se connecter"
  ],
  "it": [
    "Guide",
    "Account",
    "Accedi"
  ],
  "pt": [
    "Guias",
    "Conta",
    "Iniciar sessão"
  ],
  "pl": [
    "Poradniki",
    "Konto",
    "Zaloguj się"
  ],
  "nl": [
    "Handleidingen",
    "Account",
    "Inloggen"
  ],
  "sv": [
    "Guider",
    "Konto",
    "Logga in"
  ],
  "da": [
    "Guider",
    "Konto",
    "Log ind"
  ],
  "fi": [
    "Oppaat",
    "Tili",
    "Kirjaudu"
  ],
  "cs": [
    "Průvodci",
    "Účet",
    "Přihlásit se"
  ],
  "ro": [
    "Ghiduri",
    "Cont",
    "Autentificare"
  ],
  "el": [
    "Οδηγοί",
    "Λογαριασμός",
    "Σύνδεση"
  ],
  "hu": [
    "Útmutatók",
    "Fiók",
    "Bejelentkezés"
  ],
  "sk": [
    "Návody",
    "Účet",
    "Prihlásiť sa"
  ],
  "hr": [
    "Vodiči",
    "Račun",
    "Prijava"
  ],
  "sl": [
    "Vodniki",
    "Račun",
    "Prijava"
  ],
  "lt": [
    "Vadovai",
    "Paskyra",
    "Prisijungti"
  ],
  "lv": [
    "Ceļveži",
    "Konts",
    "Pieteikties"
  ],
  "et": [
    "Juhendid",
    "Konto",
    "Logi sisse"
  ]
} as const;

for (const [code, copy] of Object.entries(navigation)) {
  languages[code].text = [...languages[code].text, ...copy];
}

const interfaceLabels: Record<string, readonly string[]> = {
  en: ['FAQ', 'Language', 'Weidian', 'Enter a search term.', 'Shorts'],
  'zh-CN': ['常见问题', '语言', '微店', '请输入搜索关键词。', '短裤'],
  de: ['Häufige Fragen', 'Sprache', 'Weidian', 'Gib einen Suchbegriff ein.', 'Kurze Hosen'],
  es: ['Preguntas frecuentes', 'Idioma', 'Weidian', 'Introduce un término de búsqueda.', 'Pantalones cortos'],
  fr: ['Questions fréquentes', 'Langue', 'Weidian', 'Saisissez un terme de recherche.', 'Shorts'],
  it: ['Domande frequenti', 'Lingua', 'Weidian', 'Inserisci un termine di ricerca.', 'Pantaloncini'],
  pt: ['Perguntas frequentes', 'Idioma', 'Weidian', 'Introduza um termo de pesquisa.', 'Calções'],
  pl: ['Częste pytania', 'Język', 'Weidian', 'Wpisz wyszukiwane hasło.', 'Krótkie spodenki'],
  nl: ['Veelgestelde vragen', 'Taal', 'Weidian', 'Voer een zoekterm in.', 'Korte broeken'],
  sv: ['Vanliga frågor', 'Språk', 'Weidian', 'Ange ett sökord.', 'Kortbyxor'],
  da: ['Ofte stillede spørgsmål', 'Sprog', 'Weidian', 'Indtast et søgeord.', 'Korte bukser'],
  fi: ['Usein kysytyt', 'Kieli', 'Weidian', 'Syötä hakusana.', 'Shortsit'],
  cs: ['Časté dotazy', 'Jazyk', 'Weidian', 'Zadejte hledaný výraz.', 'Šortky'],
  ro: ['Întrebări frecvente', 'Limbă', 'Weidian', 'Introdu un termen de căutare.', 'Pantaloni scurți'],
  el: ['Συχνές ερωτήσεις', 'Γλώσσα', 'Weidian', 'Εισαγάγετε έναν όρο αναζήτησης.', 'Σορτς'],
  hu: ['Gyakori kérdések', 'Nyelv', 'Weidian', 'Írj be egy keresőkifejezést.', 'Rövidnadrágok'],
  sk: ['Časté otázky', 'Jazyk', 'Weidian', 'Zadajte hľadaný výraz.', 'Šortky'],
  hr: ['Česta pitanja', 'Jezik', 'Weidian', 'Unesite pojam za pretraživanje.', 'Kratke hlače'],
  sl: ['Pogosta vprašanja', 'Jezik', 'Weidian', 'Vnesite iskalni izraz.', 'Kratke hlače'],
  lt: ['Dažni klausimai', 'Kalba', 'Weidian', 'Įveskite paieškos frazę.', 'Šortai'],
  lv: ['Biežākie jautājumi', 'Valoda', 'Weidian', 'Ievadiet meklēšanas frāzi.', 'Šorti'],
  et: ['Korduma kippuvad küsimused', 'Keel', 'Weidian', 'Sisesta otsingusõna.', 'Lühikesed püksid'],
};

for (const [code, labels] of Object.entries(interfaceLabels)) {
  languages[code].text = [...languages[code].text, ...labels];
}
