const main = 'https://www.cnfanssp.com';
const keys = 'browse categories register title description placeholder search source featured buy latest all loading unavailable detail language'.split(' ');
const categories = ['Shoes', 'Hoodies', 'T-Shirts', 'Jackets', 'Pants & shorts', 'Headwear', 'Accessories', 'Jerseys', 'Electronics', 'Other'];
const categoryPaths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
const locales = {
en: ['English','Browse products|Categories|Sign up|Find your next pick.|Browse the CNFansSP catalog and open the original listing when you find something you like.|Search by name or item ID|Search|Catalog source|Featured listing|Open BBDBuy|Latest products|All products|Loading listings from CNFansSP…|The catalog is temporarily unavailable. Open CNFansSP to browse products.|View details|Language',categories.join('|')],
zh: ['简体中文','浏览商品|商品分类|注册|找到下一件心仪好物|浏览 CNFansSP 商品目录，遇到喜欢的商品即可打开原始详情。|搜索商品名称或编号|搜索|商品来源|精选商品|打开 BBDBuy|最新商品|全部商品|正在从 CNFansSP 加载商品…|商品目录暂时无法加载，可打开 CNFansSP 继续浏览。|查看详情|语言','鞋履|连帽衫|T 恤|夹克|裤装|帽子|配饰|球衣|电子产品|其他'],
fr: ['Français','Voir les produits|Catégories|S’inscrire|Trouvez votre prochain coup de cœur.|Parcourez le catalogue CNFansSP et ouvrez la fiche d’origine si un produit vous plaît.|Nom ou référence du produit|Rechercher|Source du catalogue|Article à la une|Ouvrir BBDBuy|Derniers produits|Tous les produits|Chargement depuis CNFansSP…|Le catalogue est indisponible. Consultez CNFansSP pour voir les articles.|Voir la fiche|Langue','Chaussures|Sweats à capuche|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Électronique|Autres'],
de: ['Deutsch','Produkte entdecken|Kategorien|Registrieren|Finde dein nächstes Lieblingsstück.|Durchsuche den CNFansSP-Katalog und öffne das Originalangebot, wenn dir ein Artikel gefällt.|Nach Name oder Artikel-ID suchen|Suchen|Katalogquelle|Ausgewählter Artikel|BBDBuy öffnen|Neueste Produkte|Alle Produkte|Artikel von CNFansSP werden geladen…|Der Katalog ist vorübergehend nicht verfügbar. Öffne CNFansSP und stöbere dort.|Details ansehen|Sprache','Schuhe|Kapuzenpullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges'],
es: ['Español','Explorar productos|Categorías|Registrarse|Encuentra tu próximo favorito.|Explora el catálogo de CNFansSP y abre la ficha original cuando algo te guste.|Buscar por nombre o ID|Buscar|Fuente del catálogo|Producto destacado|Abrir BBDBuy|Últimos productos|Todos los productos|Cargando productos de CNFansSP…|El catálogo no está disponible temporalmente. Abre CNFansSP para ver los productos.|Ver detalles|Idioma','Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros'],
it: ['Italiano','Esplora i prodotti|Categorie|Registrati|Trova il tuo prossimo preferito.|Sfoglia il catalogo CNFansSP e apri la scheda originale quando trovi qualcosa che ti piace.|Cerca per nome o ID|Cerca|Fonte del catalogo|Articolo in evidenza|Apri BBDBuy|Ultimi prodotti|Tutti i prodotti|Caricamento articoli da CNFansSP…|Il catalogo è temporaneamente indisponibile. Apri CNFansSP per sfogliare gli articoli.|Vedi dettagli|Lingua','Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Maglie sportive|Elettronica|Altro'],
pt: ['Português','Explorar produtos|Categorias|Registar|Encontra o teu próximo favorito.|Explora o catálogo CNFansSP e abre o anúncio original quando encontrares algo de que gostes.|Pesquisa por nome ou ID|Pesquisar|Fonte do catálogo|Artigo em destaque|Abrir BBDBuy|Últimos produtos|Todos os produtos|A carregar artigos de CNFansSP…|O catálogo está temporariamente indisponível. Abre CNFansSP para veres os produtos.|Ver detalhes|Idioma','Calçado|Camisolas com capuz|T-shirts|Casacos|Calças e calções|Chapéus|Acessórios|Camisolas desportivas|Eletrónica|Outros'],
nl: ['Nederlands','Producten bekijken|Categorieën|Registreren|Vind je volgende favoriet.|Bekijk de CNFansSP-catalogus en open de originele productpagina als je iets leuks vindt.|Zoeken op naam of artikel-ID|Zoeken|Catalogusbron|Uitgelicht artikel|BBDBuy openen|Nieuwste producten|Alle producten|Producten worden geladen vanuit CNFansSP…|De catalogus is tijdelijk niet beschikbaar. Open CNFansSP om te bladeren.|Details bekijken|Taal','Schoenen|Hoodies|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig'],
pl: ['Polski','Przeglądaj produkty|Kategorie|Zarejestruj się|Znajdź coś dla siebie.|Przeglądaj katalog CNFansSP i otwórz oryginalną ofertę, gdy coś wpadnie Ci w oko.|Szukaj według nazwy lub ID|Szukaj|Źródło katalogu|Wyróżniony produkt|Otwórz BBDBuy|Najnowsze produkty|Wszystkie produkty|Ładowanie produktów z CNFansSP…|Katalog jest chwilowo niedostępny. Otwórz CNFansSP, aby przejrzeć produkty.|Zobacz szczegóły|Język','Buty|Bluzy z kapturem|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne'],
ro: ['Română','Explorează produsele|Categorii|Înregistrare|Alege următorul tău favorit.|Explorează catalogul CNFansSP și deschide oferta originală atunci când găsești ceva pe placul tău.|Caută după nume sau ID|Caută|Sursa catalogului|Produs recomandat|Deschide BBDBuy|Cele mai noi produse|Toate produsele|Se încarcă produsele din CNFansSP…|Catalogul este temporar indisponibil. Deschide CNFansSP pentru a vedea produsele.|Vezi detalii|Limbă','Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și pantaloni scurți|Articole pentru cap|Accesorii|Tricouri sportive|Electronice|Altele'],
sv: ['Svenska','Bläddra bland produkter|Kategorier|Registrera dig|Hitta din nästa favorit.|Bläddra i CNFansSP:s katalog och öppna originalannonsen när du hittar något du gillar.|Sök på namn eller artikel-ID|Sök|Katalogkälla|Utvald produkt|Öppna BBDBuy|Senaste produkter|Alla produkter|Läser in produkter från CNFansSP…|Katalogen är tillfälligt otillgänglig. Öppna CNFansSP för att se produkterna.|Visa detaljer|Språk','Skor|Huvtröjor|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt'],
da: ['Dansk','Se produkter|Kategorier|Opret konto|Find din næste favorit.|Gennemse CNFansSP-kataloget, og åbn den oprindelige annonce, når du finder noget, du kan lide.|Søg efter navn eller vare-ID|Søg|Katalogkilde|Udvalgt vare|Åbn BBDBuy|Nyeste produkter|Alle produkter|Henter produkter fra CNFansSP…|Kataloget er midlertidigt utilgængeligt. Åbn CNFansSP for at se produkterne.|Se detaljer|Sprog','Sko|Hættetrøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet'],
fi: ['Suomi','Selaa tuotteita|Kategoriat|Rekisteröidy|Löydä seuraava suosikkisi.|Selaa CNFansSP-luetteloa ja avaa alkuperäinen ilmoitus, kun löydät jotain mieleistä.|Hae nimellä tai tuotetunnuksella|Hae|Luettelon lähde|Poimittu tuote|Avaa BBDBuy|Uusimmat tuotteet|Kaikki tuotteet|Tuotteita ladataan CNFansSP:stä…|Luettelo on tilapäisesti poissa käytöstä. Selaa tuotteita CNFansSP:ssä.|Katso tiedot|Kieli','Kengät|Hupparit|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut'],
el: ['Ελληνικά','Περιήγηση στα προϊόντα|Κατηγορίες|Εγγραφή|Βρείτε το επόμενο αγαπημένο σας.|Περιηγηθείτε στον κατάλογο CNFansSP και ανοίξτε την αρχική καταχώριση όταν βρείτε κάτι που σας αρέσει.|Αναζήτηση με όνομα ή κωδικό|Αναζήτηση|Πηγή καταλόγου|Επιλεγμένο προϊόν|Άνοιγμα BBDBuy|Νεότερα προϊόντα|Όλα τα προϊόντα|Φόρτωση προϊόντων από το CNFansSP…|Ο κατάλογος δεν είναι προσωρινά διαθέσιμος. Ανοίξτε το CNFansSP για περιήγηση.|Δείτε λεπτομέρειες|Γλώσσα','Παπούτσια|Φούτερ με κουκούλα|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα'],
cs: ['Čeština','Procházet produkty|Kategorie|Registrace|Najděte si nového favorita.|Prohlédněte si katalog CNFansSP a otevřete původní nabídku, až vás něco zaujme.|Hledat podle názvu nebo ID|Hledat|Zdroj katalogu|Vybraný produkt|Otevřít BBDBuy|Nejnovější produkty|Všechny produkty|Načítají se produkty z CNFansSP…|Katalog je dočasně nedostupný. Produkty najdete na CNFansSP.|Zobrazit podrobnosti|Jazyk','Obuv|Mikiny s kapucí|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Sportovní dresy|Elektronika|Ostatní'],
hu: ['Magyar','Termékek böngészése|Kategóriák|Regisztráció|Találd meg a következő kedvenced.|Böngéssz a CNFansSP katalógusában, és nyisd meg az eredeti ajánlatot, ha valami megtetszik.|Keresés név vagy azonosító alapján|Keresés|A katalógus forrása|Kiemelt termék|BBDBuy megnyitása|Legújabb termékek|Összes termék|Termékek betöltése a CNFansSP oldaláról…|A katalógus átmenetileg nem érhető el. Böngéssz a CNFansSP oldalán.|Részletek|Nyelv','Cipők|Kapucnis pulóverek|Pólók|Kabátok|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Sportmezek|Elektronika|Egyéb'],
bg: ['Български','Разгледайте продуктите|Категории|Регистрация|Открийте следващия си фаворит.|Разгледайте каталога на CNFansSP и отворете оригиналната обява, когато нещо ви хареса.|Търсене по име или номер|Търсене|Източник на каталога|Избран продукт|Отворете BBDBuy|Най-нови продукти|Всички продукти|Зареждане на продукти от CNFansSP…|Каталогът временно не е достъпен. Отворете CNFansSP, за да разгледате продуктите.|Вижте подробности|Език','Обувки|Суитшърти с качулка|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари|Спортни фланелки|Електроника|Други'],
sk: ['Slovenčina','Prehliadať produkty|Kategórie|Registrácia|Nájdite si ďalšieho favorita.|Prezrite si katalóg CNFansSP a otvorte pôvodnú ponuku, keď vás niečo zaujme.|Hľadať podľa názvu alebo ID|Hľadať|Zdroj katalógu|Vybraný produkt|Otvoriť BBDBuy|Najnovšie produkty|Všetky produkty|Načítavajú sa produkty z CNFansSP…|Katalóg je dočasne nedostupný. Produkty si môžete pozrieť na CNFansSP.|Zobraziť podrobnosti|Jazyk','Obuv|Mikiny s kapucňou|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Športové dresy|Elektronika|Ostatné'],
hr: ['Hrvatski','Pregled proizvoda|Kategorije|Registracija|Pronađi svoj novi favorit.|Pregledaj katalog CNFansSP i otvori izvorni oglas kad pronađeš nešto što ti se sviđa.|Traži po nazivu ili ID-u|Pretraži|Izvor kataloga|Istaknuti proizvod|Otvori BBDBuy|Najnoviji proizvodi|Svi proizvodi|Učitavanje proizvoda s CNFansSP-a…|Katalog je privremeno nedostupan. Otvori CNFansSP za pregled proizvoda.|Prikaži detalje|Jezik','Obuća|Majice s kapuljačom|Majice kratkih rukava|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Sportski dresovi|Elektronika|Ostalo'],
sl: ['Slovenščina','Brskaj po izdelkih|Kategorije|Registracija|Najdi svoj naslednji najljubši izdelek.|Prebrskaj katalog CNFansSP in odpri izvorni oglas, ko najdeš nekaj, kar ti je všeč.|Išči po imenu ali ID-ju|Išči|Vir kataloga|Izpostavljeni izdelek|Odpri BBDBuy|Najnovejši izdelki|Vsi izdelki|Nalaganje izdelkov s CNFansSP…|Katalog začasno ni na voljo. Odpri CNFansSP za ogled izdelkov.|Poglej podrobnosti|Jezik','Obutev|Puloverji s kapuco|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Športni dresi|Elektronika|Drugo'],
ja: ['日本語','商品を見る|カテゴリー|登録|次のお気に入りを見つけよう。|CNFansSP のカタログを見て、気になる商品があれば元の商品ページを開けます。|商品名または商品番号で検索|検索|カタログ提供元|注目の商品|BBDBuy を開く|新着商品|すべての商品|CNFansSP から商品を読み込み中…|カタログを一時的に表示できません。CNFansSP で商品をご覧ください。|詳細を見る|言語','靴|パーカー|Tシャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ユニフォーム|電子機器|その他'],
ko: ['한국어','상품 둘러보기|카테고리|가입|다음 마음에 드는 상품을 찾아보세요.|CNFansSP 카탈로그에서 마음에 드는 상품을 찾은 뒤 원본 상품 페이지를 열어 보세요.|상품명 또는 상품 번호로 검색|검색|카탈로그 출처|추천 상품|BBDBuy 열기|최신 상품|모든 상품|CNFansSP에서 상품을 불러오는 중…|카탈로그를 일시적으로 사용할 수 없습니다. CNFansSP에서 상품을 확인하세요.|상세 보기|언어','신발|후드티|티셔츠|재킷|바지 및 반바지|모자|액세서리|유니폼|전자제품|기타']
};
const pageKeys = 'faq guides faqHeading guidesHeading allFaq allGuides allCategories backGuides references independent cached'.split(' ');
const pageLabels = {
  en: 'FAQ|Guides|Frequently asked questions|BBDBuy buying guides|All questions|All guides|All categories|All guides|Sources|Independent catalog|Showing recently verified CNFansSP links while live updates are unavailable.',
  zh: '常见问题|购买指南|常见问题|BBDBuy 购买指南|查看全部问题|查看全部指南|全部分类|返回指南|参考来源|独立商品目录|实时目录暂不可用，当前显示近期核对过的 CNFansSP 商品链接。',
  fr: 'FAQ|Guides|Questions fréquentes|Guides d’achat BBDBuy|Toutes les questions|Tous les guides|Toutes les catégories|Tous les guides|Sources|Catalogue indépendant|Liens CNFansSP récemment vérifiés. Les mises à jour en direct sont indisponibles.',
  de: 'FAQ|Ratgeber|Häufige Fragen|BBDBuy-Kaufratgeber|Alle Fragen|Alle Ratgeber|Alle Kategorien|Alle Ratgeber|Quellen|Unabhängiger Katalog|Zuletzt geprüfte CNFansSP-Links. Live-Aktualisierungen sind derzeit nicht verfügbar.',
  es: 'Preguntas frecuentes|Guías|Preguntas frecuentes|Guías de compra BBDBuy|Todas las preguntas|Todas las guías|Todas las categorías|Todas las guías|Fuentes|Catálogo independiente|Enlaces de CNFansSP verificados recientemente. Las actualizaciones en directo no están disponibles.',
  it: 'FAQ|Guide|Domande frequenti|Guide agli acquisti BBDBuy|Tutte le domande|Tutte le guide|Tutte le categorie|Tutte le guide|Fonti|Catalogo indipendente|Link CNFansSP verificati di recente. Gli aggiornamenti in tempo reale non sono disponibili.',
  pt: 'Perguntas frequentes|Guias|Perguntas frequentes|Guias de compra BBDBuy|Todas as perguntas|Todos os guias|Todas as categorias|Todos os guias|Fontes|Catálogo independente|Links da CNFansSP verificados recentemente. As atualizações em direto estão indisponíveis.',
  nl: 'Veelgestelde vragen|Gidsen|Veelgestelde vragen|BBDBuy-koopgidsen|Alle vragen|Alle gidsen|Alle categorieën|Alle gidsen|Bronnen|Onafhankelijke catalogus|Recent gecontroleerde CNFansSP-links. Live updates zijn tijdelijk niet beschikbaar.',
  pl: 'FAQ|Poradniki|Najczęstsze pytania|Poradniki zakupowe BBDBuy|Wszystkie pytania|Wszystkie poradniki|Wszystkie kategorie|Wszystkie poradniki|Źródła|Niezależny katalog|Ostatnio sprawdzone linki CNFansSP. Aktualizacje na żywo są niedostępne.',
  ro: 'Întrebări frecvente|Ghiduri|Întrebări frecvente|Ghiduri de cumpărare BBDBuy|Toate întrebările|Toate ghidurile|Toate categoriile|Toate ghidurile|Surse|Catalog independent|Linkuri CNFansSP verificate recent. Actualizările în direct nu sunt disponibile.',
  sv: 'Vanliga frågor|Guider|Vanliga frågor|BBDBuy-köpguider|Alla frågor|Alla guider|Alla kategorier|Alla guider|Källor|Oberoende katalog|Nyligen kontrollerade CNFansSP-länkar. Direktuppdateringar är inte tillgängliga.',
  da: 'Ofte stillede spørgsmål|Guider|Ofte stillede spørgsmål|BBDBuy-købsguider|Alle spørgsmål|Alle guider|Alle kategorier|Alle guider|Kilder|Uafhængigt katalog|Nyligt kontrollerede CNFansSP-links. Liveopdateringer er ikke tilgængelige.',
  fi: 'UKK|Oppaat|Usein kysytyt kysymykset|BBDBuy-osto-oppaat|Kaikki kysymykset|Kaikki oppaat|Kaikki kategoriat|Kaikki oppaat|Lähteet|Riippumaton luettelo|Viimeksi tarkistetut CNFansSP-linkit. Reaaliaikaiset päivitykset eivät ole käytössä.',
  el: 'Συχνές ερωτήσεις|Οδηγοί|Συχνές ερωτήσεις|Οδηγοί αγοράς BBDBuy|Όλες οι ερωτήσεις|Όλοι οι οδηγοί|Όλες οι κατηγορίες|Όλοι οι οδηγοί|Πηγές|Ανεξάρτητος κατάλογος|Πρόσφατα επαληθευμένοι σύνδεσμοι CNFansSP. Οι ζωντανές ενημερώσεις δεν είναι διαθέσιμες.',
  cs: 'Časté otázky|Průvodci|Často kladené otázky|Průvodci nákupem na BBDBuy|Všechny otázky|Všichni průvodci|Všechny kategorie|Všichni průvodci|Zdroje|Nezávislý katalog|Nedávno ověřené odkazy CNFansSP. Živé aktualizace nejsou dostupné.',
  hu: 'GYIK|Útmutatók|Gyakran ismételt kérdések|BBDBuy vásárlási útmutatók|Minden kérdés|Minden útmutató|Minden kategória|Minden útmutató|Források|Független katalógus|Nemrég ellenőrzött CNFansSP-linkek. Az élő frissítés nem érhető el.',
  bg: 'ЧЗВ|Ръководства|Често задавани въпроси|Ръководства за покупка в BBDBuy|Всички въпроси|Всички ръководства|Всички категории|Всички ръководства|Източници|Независим каталог|Наскоро проверени връзки от CNFansSP. Актуализации на живо не са налични.',
  sk: 'Časté otázky|Sprievodcovia|Často kladené otázky|Sprievodcovia nákupom cez BBDBuy|Všetky otázky|Všetci sprievodcovia|Všetky kategórie|Všetci sprievodcovia|Zdroje|Nezávislý katalóg|Nedávno overené odkazy CNFansSP. Živé aktualizácie nie sú dostupné.',
  hr: 'Česta pitanja|Vodiči|Često postavljana pitanja|Vodiči za kupnju na BBDBuy|Sva pitanja|Svi vodiči|Sve kategorije|Svi vodiči|Izvori|Neovisni katalog|Nedavno provjerene poveznice CNFansSP. Ažuriranja uživo nisu dostupna.',
  sl: 'Pogosta vprašanja|Vodniki|Pogosta vprašanja|Vodniki za nakup prek BBDBuy|Vsa vprašanja|Vsi vodniki|Vse kategorije|Vsi vodniki|Viri|Neodvisni katalog|Nedavno preverjene povezave CNFansSP. Posodobitve v živo niso na voljo.',
  ja: 'よくある質問|ガイド|よくある質問|BBDBuy 購入ガイド|すべての質問|すべてのガイド|すべてのカテゴリー|すべてのガイド|出典|独立商品カタログ|最近確認した CNFansSP のリンクを表示しています。現在リアルタイム更新は利用できません。',
  ko: '자주 묻는 질문|가이드|자주 묻는 질문|BBDBuy 구매 가이드|모든 질문|모든 가이드|모든 카테고리|모든 가이드|출처|독립 상품 카탈로그|최근 확인한 CNFansSP 링크를 표시합니다. 실시간 업데이트는 현재 사용할 수 없습니다.',
};
const selector = document.querySelector('#language');
const status = document.querySelector('#status');
const products = document.querySelector('#products');
const categoryLinks = document.querySelector('#category-links');
const languageStatus = document.querySelector('#language-status');
const title = document.querySelector('[data-content-title]');
const description = document.querySelector('[data-content-meta]');
const requiredKeys = [
  ...[...document.querySelectorAll('[data-content]')].map(element => Number(element.dataset.content)),
  ...title.dataset.contentTitle.split(',').map(Number),
  Number(description.dataset.contentMeta),
  Number(document.body.dataset.shortLabel),
];

const dictionaries = new Map();
let language = 'en';
let copy = null;
let switchRequest = 0;
let preferred = 'en';
try { preferred = localStorage.getItem('bbdbuy-language') || 'en'; } catch {}
if (!Object.hasOwn(locales, preferred)) preferred = 'en';

selector.replaceChildren(...Object.entries(locales).map(([code, [name]]) => new Option(name, code)));
selector.value = preferred;

function productName(name, categoryNames) {
  const match = /^(Electronics|Sweatshirts|Other Stuff|Shoes|Shorts|Pants\/Shorts|Jersey)-(\d+)$/i.exec(name);
  if (!match || language === 'en') return name;
  const categoryIndex = { electronics: 8, sweatshirts: 1, 'other stuff': 9, shoes: 0, 'pants/shorts': 4, jersey: 7 };
  const kind = match[1].toLowerCase();
  const label = kind === 'shorts' ? copy?.[Number(document.body.dataset.shortLabel)] : categoryNames[categoryIndex[kind]];
  return label ? label + ' ' + match[2] : name;
}

function applyLanguage() {
  const [, phrases, categoryList] = locales[language];
  const values = phrases.split('|').concat(pageLabels[language].split('|'));
  const labels = Object.fromEntries(keys.concat(pageKeys).map((key, index) => [key, values[index]]));
  const categoryNames = categoryList.split('|');
  document.documentElement.lang = language;
  selector.setAttribute('aria-label', labels.language);

  const keyword = document.querySelector('#keyword');
  if (keyword) keyword.placeholder = labels.placeholder;
  for (const element of document.querySelectorAll('[data-t]')) element.textContent = labels[element.dataset.t];
  if (copy) {
    for (const element of document.querySelectorAll('[data-content]')) element.textContent = copy[Number(element.dataset.content)];
    document.title = title.dataset.contentTitle.split(',').map(key => copy[Number(key)]).join(' | ');
    description.content = copy[Number(description.dataset.contentMeta)];
  }
  for (const element of document.querySelectorAll('[data-product-name]')) element.textContent = productName(element.dataset.productName, categoryNames);
  for (const element of document.querySelectorAll('[data-product-alt]')) element.alt = productName(element.dataset.productAlt, categoryNames);
  for (const element of document.querySelectorAll('[data-product-label]')) element.setAttribute('aria-label', productName(element.dataset.productLabel, categoryNames));

  if (categoryLinks && categoryLinks.dataset.language !== language) {
    categoryLinks.dataset.language = language;
    categoryLinks.replaceChildren(...categoryNames.map((name, index) => {
      const link = document.createElement('a');
      link.href = main + '/' + categoryPaths[index] + '/';
      link.textContent = name;
      return link;
    }));
  }
}

async function loadLanguage(code) {
  if (dictionaries.has(code)) return dictionaries.get(code);
  const response = await fetch('/locales/' + code + '.json', { signal: AbortSignal.timeout(8500) });
  if (!response.ok) throw new Error('Language unavailable');
  const dictionary = await response.json();
  if (!Array.isArray(dictionary) || requiredKeys.some(key => typeof dictionary[key] !== 'string' || !dictionary[key])) {
    throw new Error('Language incomplete');
  }
  dictionaries.set(code, dictionary);
  return dictionary;
}

async function setLanguage(code) {
  const request = ++switchRequest;
  selector.setAttribute('aria-busy', 'true');
  languageStatus.hidden = true;
  try {
    const dictionary = await loadLanguage(code);
    if (request !== switchRequest) return;
    language = code;
    copy = dictionary;
    applyLanguage();
    try { localStorage.setItem('bbdbuy-language', code); } catch {}
  } catch {
    if (request !== switchRequest) return;
    selector.value = language;
    languageStatus.hidden = false;
  } finally {
    if (request === switchRequest) selector.removeAttribute('aria-busy');
  }
}

selector.addEventListener('change', () => setLanguage(selector.value));
applyLanguage();
void setLanguage(preferred);

function productCard(item) {
  const card = document.createElement('article');
  card.className = 'product';
  const imageLink = document.createElement('a');
  imageLink.href = item.href;
  imageLink.dataset.productLabel = item.name;
  if (item.image) {
    const photo = document.createElement('img');
    photo.src = item.image;
    photo.alt = item.name;
    photo.dataset.productAlt = item.name;
    photo.loading = 'lazy';
    photo.addEventListener('error', () => imageLink.remove(), { once: true });
    imageLink.append(photo);
    card.append(imageLink);
  }
  const info = document.createElement('div');
  const name = document.createElement('h3');
  name.textContent = item.name;
  name.dataset.productName = item.name;
  const detail = document.createElement('a');
  detail.className = 'detail';
  detail.href = item.href;
  detail.dataset.t = 'detail';
  info.append(name, detail);
  card.append(info);
  return card;
}

function showLinkedAnswer() {
  const id = location.hash.slice(1);
  const answer = document.getElementById(id);
  if (answer?.tagName === 'DETAILS') answer.open = true;
}
showLinkedAnswer();
window.addEventListener('hashchange', showLinkedAnswer);

if (products) {
  try {
    const response = await fetch('/api/catalog', { signal: AbortSignal.timeout(11000) });
    if (!response.ok) throw new Error('Catalog unavailable');
    const { items, cached } = await response.json();
    if (!items.length) throw new Error('Catalog empty');
    const limit = Number(products.closest('[data-limit]').dataset.limit);
    products.replaceChildren(...items.slice(0, limit).map(productCard));
    status.hidden = !cached;
    if (cached) status.dataset.t = 'cached';
  } catch {
    status.dataset.t = 'unavailable';
  }
  applyLanguage();
}
