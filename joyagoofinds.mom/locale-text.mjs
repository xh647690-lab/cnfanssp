export const faqDescription = 'Answers about JoyaGoo product links, ordering, QC, warehouse storage and parcel tracking.';
export const guidesDescription = 'JoyaGoo guides to product links, sizing, warehouse inspection, returns, shipping costs and tracking.';

export const localText = [
 ['Language','语言'],
 ['ALL','全部'],
 ['Shoes','鞋履'],
 ['Sweatshirts','卫衣'],
 ['T-Shirts','T 恤'],
 ['Jackets','夹克'],
 ['Pants/Shorts','长裤与短裤'],
 ['Headwear','帽饰'],
 ['Accessories','配饰'],
 ['Short Sets','短款套装'],
 ['Electronics','电子产品'],
 ['Other Stuff','其他商品'],
 ['Jersey','球衣'],
 [faqDescription,'解答 JoyaGoo 商品链接、下单、验货、仓储与物流追踪常见问题。'],
 [guidesDescription,'查阅 JoyaGoo 商品链接、尺码、验货、退换、运费与物流指南。'],
 ['JoyaGoo Shopping Guidance','JoyaGoo 官方购物指南'],
 ['CNFansSP catalog','CNFansSP 商品目录'],
 ['CNFansSP Jersey-60','CNFansSP Jersey-60'],
 ['JoyaGoo warehouse storage','JoyaGoo 仓储说明'],
 ['JoyaGoo shipping estimator','JoyaGoo 运费估算器'],
 ['JoyaGoo actual and volumetric weight','JoyaGoo 实重与体积重'],
 ['JoyaGoo return policy','JoyaGoo 退换政策'],
 ['JoyaGoo order statuses','JoyaGoo 订单状态'],
 ['JoyaGoo logistics overview','JoyaGoo 物流说明'],
 ['JoyaGoo Weidian link reference','JoyaGoo 微店链接格式参考']
];

// Fixed catalogue taxonomy. Seller titles and product identifiers are supplied by CNFansSP.
const categoryRows = {
  de:'Alle|Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Shorts-Sets|Elektronik|Sonstiges|Trikots',
  es:'Todos|Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Conjuntos con shorts|Electrónica|Otros|Camisetas deportivas',
  fr:'Tout|Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Casquettes et chapeaux|Accessoires|Ensembles avec short|Électronique|Autres articles|Maillots',
  it:'Tutti|Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Completi con shorts|Elettronica|Altri articoli|Maglie sportive',
  pl:'Wszystkie|Buty|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Zestawy z szortami|Elektronika|Pozostałe|Koszulki sportowe',
  pt:'Todos|Calçado|Sweatshirts|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Conjuntos com calções|Eletrónica|Outros artigos|Camisolas desportivas',
  ro:'Toate|Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Seturi cu șort|Electronice|Altele|Tricouri sportive',
  sv:'Alla|Skor|Sweatshirts|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Shortsset|Elektronik|Övrigt|Matchtröjor',
  nl:'Alles|Schoenen|Sweatshirts|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sets met shorts|Elektronica|Overige artikelen|Sportshirts',
  da:'Alle|Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sæt med shorts|Elektronik|Andet|Sportstrøjer',
  fi:'Kaikki|Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Shortsiasut|Elektroniikka|Muut tuotteet|Pelipaidat',
  el:'Όλα|Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Σετ με σορτς|Ηλεκτρονικά|Διάφορα|Αθλητικές φανέλες',
  cs:'Vše|Boty|Mikiny|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Soupravy se šortkami|Elektronika|Ostatní|Dresy',
  hu:'Összes|Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Sapkák és kalapok|Kiegészítők|Rövidnadrágos szettek|Elektronika|Egyéb termékek|Sportmezek',
  bg:'Всички|Обувки|Суитшърти|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Комплекти с шорти|Електроника|Други артикули|Спортни фланелки',
  sk:'Všetky|Topánky|Mikiny|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Súpravy so šortkami|Elektronika|Ostatné|Dresy',
  hr:'Sve|Obuća|Dukserice|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Kape i šeširi|Dodaci|Kompleti s kratkim hlačama|Elektronika|Ostalo|Dresovi',
  sl:'Vse|Obutev|Puloverji|Majice s kratkimi rokavi|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Kompleti s kratkimi hlačami|Elektronika|Drugo|Športni dresi',
  lt:'Visos|Avalynė|Megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Aksesuarai|Komplektai su šortais|Elektronika|Kitos prekės|Sportiniai marškinėliai',
  lv:'Visas|Apavi|Sporta džemperi|T krekli|Jakas|Bikses un šorti|Galvassegas|Aksesuāri|Komplekti ar šortiem|Elektronika|Citas preces|Sporta krekli',
  et:'Kõik|Jalanõud|Dressipluusid|T-särgid|Joped|Püksid ja lühikesed püksid|Peakatted|Aksessuaarid|Lühikeste pükstega komplektid|Elektroonika|Muud tooted|Spordisärgid',
  ga:'Uile|Bróga|Geansaithe spóirt|T-léinte|Seaicéid|Brístí agus brístí gearra|Clúdaigh chinn|Oiriúintí|Tacair le brístí gearra|Leictreonaic|Earraí eile|Geansaithe foirne',
  mt:'Kollha|Żraben|Ġerżijiet sportivi|Flokkijiet|Ġkieket|Qliezet u xorts|Kpiepel|Aċċessorji|Settijiet bix-xorts|Elettronika|Oġġetti oħra|Flokkijiet sportivi'
};
export function getCategoryLabels(lang) {
  const labels = categoryRows[lang]?.split('|');
  return Object.fromEntries(localText.slice(1,13).map(([en,zh],i) => [en,labels?.[i] ?? (lang === 'zh' ? zh : en)]));
}

export const shellText = {
en:['English','JoyaGoo Spreadsheet','Browse the CNFansSP catalog and open the featured product on JoyaGoo.','Categories','Register','Search','Browse products','Buy on JoyaGoo','Product details','View all','Loading products…','The catalog is temporarily unavailable.'],
zh:['简体中文','JoyaGoo 商品目录','浏览 CNFansSP 商品目录，在 JoyaGoo 打开精选商品。','商品分类','注册','搜索','浏览商品','在 JoyaGoo 购买','商品详情','查看全部','正在加载商品…','暂时无法加载商品目录。'],
de:['Deutsch','JoyaGoo-Produktkatalog','Durchsuche CNFansSP und öffne das vorgestellte Produkt auf JoyaGoo.','Kategorien','Registrieren','Suchen','Produkte entdecken','Bei JoyaGoo kaufen','Produktdetails','Alle anzeigen','Produkte werden geladen…','Der Katalog ist vorübergehend nicht verfügbar.'],
es:['Español','Catálogo de JoyaGoo','Explora CNFansSP y abre el producto destacado en JoyaGoo.','Categorías','Registrarse','Buscar','Explorar productos','Comprar en JoyaGoo','Detalles del producto','Ver todo','Cargando productos…','El catálogo no está disponible temporalmente.'],
fr:['Français','Catalogue JoyaGoo','Parcourez CNFansSP et ouvrez le produit à la une sur JoyaGoo.','Catégories','S’inscrire','Rechercher','Parcourir les produits','Acheter sur JoyaGoo','Détails du produit','Tout afficher','Chargement des produits…','Le catalogue est temporairement indisponible.'],
it:['Italiano','Catalogo JoyaGoo','Sfoglia CNFansSP e apri il prodotto in evidenza su JoyaGoo.','Categorie','Registrati','Cerca','Sfoglia i prodotti','Acquista su JoyaGoo','Dettagli del prodotto','Vedi tutto','Caricamento dei prodotti…','Il catalogo è temporaneamente indisponibile.'],
pl:['Polski','Katalog JoyaGoo','Przeglądaj CNFansSP i otwórz wyróżniony produkt w JoyaGoo.','Kategorie','Zarejestruj się','Szukaj','Przeglądaj produkty','Kup w JoyaGoo','Szczegóły produktu','Zobacz wszystkie','Wczytywanie produktów…','Katalog jest chwilowo niedostępny.'],
pt:['Português','Catálogo JoyaGoo','Explore a CNFansSP e abra o produto em destaque na JoyaGoo.','Categorias','Registar','Pesquisar','Explorar produtos','Comprar na JoyaGoo','Detalhes do produto','Ver tudo','A carregar produtos…','O catálogo está temporariamente indisponível.'],
ro:['Română','Catalog JoyaGoo','Explorează CNFansSP și deschide produsul recomandat pe JoyaGoo.','Categorii','Înregistrare','Caută','Răsfoiește produsele','Cumpără pe JoyaGoo','Detalii produs','Vezi toate','Se încarcă produsele…','Catalogul este temporar indisponibil.'],
sv:['Svenska','JoyaGoos produktkatalog','Utforska CNFansSP och öppna den utvalda produkten på JoyaGoo.','Kategorier','Registrera dig','Sök','Bläddra bland produkter','Köp på JoyaGoo','Produktdetaljer','Visa alla','Laddar produkter…','Katalogen är tillfälligt otillgänglig.'],
nl:['Nederlands','JoyaGoo-catalogus','Bekijk CNFansSP en open het uitgelichte product op JoyaGoo.','Categorieën','Registreren','Zoeken','Producten bekijken','Koop op JoyaGoo','Productdetails','Alles bekijken','Producten laden…','De catalogus is tijdelijk niet beschikbaar.'],
da:['Dansk','JoyaGoo-produktkatalog','Gennemse CNFansSP og åbn det fremhævede produkt på JoyaGoo.','Kategorier','Tilmeld dig','Søg','Se produkter','Køb på JoyaGoo','Produktdetaljer','Se alle','Indlæser produkter…','Kataloget er midlertidigt utilgængeligt.'],
fi:['Suomi','JoyaGoo-tuoteluettelo','Selaa CNFansSP:tä ja avaa esittelytuote JoyaGoossa.','Kategoriat','Rekisteröidy','Hae','Selaa tuotteita','Osta JoyaGoossa','Tuotetiedot','Näytä kaikki','Ladataan tuotteita…','Luettelo ei ole tilapäisesti saatavilla.'],
el:['Ελληνικά','Κατάλογος JoyaGoo','Περιηγηθείτε στο CNFansSP και ανοίξτε το επιλεγμένο προϊόν στο JoyaGoo.','Κατηγορίες','Εγγραφή','Αναζήτηση','Περιήγηση προϊόντων','Αγορά στο JoyaGoo','Στοιχεία προϊόντος','Προβολή όλων','Φόρτωση προϊόντων…','Ο κατάλογος δεν είναι προσωρινά διαθέσιμος.'],
cs:['Čeština','Katalog JoyaGoo','Procházejte CNFansSP a otevřete vybraný produkt na JoyaGoo.','Kategorie','Registrace','Hledat','Procházet produkty','Koupit na JoyaGoo','Podrobnosti produktu','Zobrazit vše','Načítání produktů…','Katalog je dočasně nedostupný.'],
hu:['Magyar','JoyaGoo-termékkatalógus','Böngéssz a CNFansSP-n, és nyisd meg a kiemelt terméket a JoyaGoo-n.','Kategóriák','Regisztráció','Keresés','Termékek böngészése','Vásárlás a JoyaGoo-n','Termékadatok','Összes megtekintése','Termékek betöltése…','A katalógus átmenetileg nem érhető el.'],
bg:['Български','Каталог на JoyaGoo','Разгледайте CNFansSP и отворете избрания продукт в JoyaGoo.','Категории','Регистрация','Търсене','Разгледайте продуктите','Купете в JoyaGoo','Детайли за продукта','Вижте всички','Зареждане на продукти…','Каталогът е временно недостъпен.'],
sk:['Slovenčina','Katalóg JoyaGoo','Prehliadajte CNFansSP a otvorte vybraný produkt na JoyaGoo.','Kategórie','Registrácia','Hľadať','Prehliadať produkty','Kúpiť na JoyaGoo','Podrobnosti produktu','Zobraziť všetko','Načítavajú sa produkty…','Katalóg je dočasne nedostupný.'],
hr:['Hrvatski','Katalog JoyaGoo','Pregledajte CNFansSP i otvorite istaknuti proizvod na JoyaGoo.','Kategorije','Registracija','Pretraži','Pregledaj proizvode','Kupi na JoyaGoo','Detalji proizvoda','Pogledaj sve','Učitavanje proizvoda…','Katalog privremeno nije dostupan.'],
sl:['Slovenščina','Katalog JoyaGoo','Prebrskajte CNFansSP in odprite izpostavljeni izdelek na JoyaGoo.','Kategorije','Registracija','Išči','Brskaj po izdelkih','Kupi na JoyaGoo','Podrobnosti izdelka','Prikaži vse','Nalaganje izdelkov…','Katalog začasno ni na voljo.'],
lt:['Lietuvių','JoyaGoo katalogas','Naršykite CNFansSP ir atidarykite pasirinktą prekę JoyaGoo.','Kategorijos','Registruotis','Ieškoti','Naršyti prekes','Pirkti per JoyaGoo','Prekės informacija','Rodyti visas','Įkeliamos prekės…','Katalogas laikinai nepasiekiamas.'],
lv:['Latviešu','JoyaGoo katalogs','Pārlūkojiet CNFansSP un atveriet izcelto preci JoyaGoo.','Kategorijas','Reģistrēties','Meklēt','Pārlūkot preces','Pirkt JoyaGoo','Preces informācija','Skatīt visu','Notiek preču ielāde…','Katalogs pagaidām nav pieejams.'],
et:['Eesti','JoyaGoo tootekataloog','Sirvi CNFansSP kataloogi ja ava esiletõstetud toode JoyaGoos.','Kategooriad','Registreeru','Otsi','Sirvi tooteid','Osta JoyaGoos','Toote üksikasjad','Vaata kõiki','Toodete laadimine…','Kataloog pole ajutiselt saadaval.'],
ga:['Gaeilge','Catalóg JoyaGoo','Brabhsáil CNFansSP agus oscail an táirge faoi thrácht ar JoyaGoo.','Catagóirí','Cláraigh','Cuardaigh','Brabhsáil táirgí','Ceannaigh ar JoyaGoo','Sonraí táirge','Féach ar gach ceann','Táirgí á lódáil…','Níl an chatalóg ar fáil faoi láthair.'],
mt:['Malti','Katalgu JoyaGoo','Ibbrawżja CNFansSP u iftaħ il-prodott magħżul fuq JoyaGoo.','Kategoriji','Irreġistra','Fittex','Ibbrawżja l-prodotti','Ixtri fuq JoyaGoo','Dettalji tal-prodott','Ara kollox','Il-prodotti qed jitgħabbew…','Il-katalgu mhuwiex disponibbli bħalissa.']
};
