const keys = ['spreadsheet','categories','latest','register','intro','placeholder','search','browse','buy','viewAll','loading','unavailable','source','language'];
const rows = {
  en: ['English','Spreadsheet|Categories|Latest finds|Register|Find products and seller listings from the CNFansSP catalog.|Search shoes, jerseys and more|Search|Browse all products|Buy on VigorBuy|View all|Loading catalog…|CNFansSP is temporarily unavailable.|Catalog source: CNFansSP|Language','Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Jerseys|Electronics|Other'],
  'zh-CN': ['简体中文','商品清单|商品分类|最新商品|注册|浏览 CNFansSP 的商品和卖家链接。|搜索鞋子、球衣等商品|搜索|浏览全部商品|在 VigorBuy 购买|查看全部|正在加载商品…|暂时无法读取 CNFansSP 商品。|商品来源：CNFansSP|语言','鞋类|卫衣与毛衣|T 恤|夹克|长裤与短裤|帽饰|配件|球衣|电子产品|其他'],
  de: ['Deutsch','Produktliste|Kategorien|Neue Artikel|Registrieren|Entdecke Produkte und Händlerangebote aus dem CNFansSP-Katalog.|Schuhe, Trikots und mehr suchen|Suchen|Alle Produkte ansehen|Bei VigorBuy kaufen|Alle anzeigen|Katalog wird geladen…|CNFansSP ist vorübergehend nicht verfügbar.|Katalogquelle: CNFansSP|Sprache','Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges'],
  es: ['Español','Catálogo|Categorías|Últimos productos|Registrarse|Encuentra productos y ofertas de vendedores del catálogo de CNFansSP.|Busca zapatos, camisetas deportivas y más|Buscar|Ver todos los productos|Comprar en VigorBuy|Ver todo|Cargando catálogo…|CNFansSP no está disponible temporalmente.|Fuente del catálogo: CNFansSP|Idioma','Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros'],
  fr: ['Français','Catalogue|Catégories|Derniers articles|Inscription|Retrouvez les produits et les annonces des vendeurs du catalogue CNFansSP.|Rechercher chaussures, maillots et plus|Rechercher|Voir tous les produits|Acheter sur VigorBuy|Tout voir|Chargement du catalogue…|CNFansSP est temporairement indisponible.|Source du catalogue : CNFansSP|Langue','Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Électronique|Autres'],
  it: ['Italiano','Catalogo|Categorie|Ultimi arrivi|Registrati|Trova prodotti e inserzioni dei venditori nel catalogo CNFansSP.|Cerca scarpe, maglie e altro|Cerca|Sfoglia tutti i prodotti|Acquista su VigorBuy|Vedi tutto|Caricamento catalogo…|CNFansSP non è disponibile al momento.|Fonte del catalogo: CNFansSP|Lingua','Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Copricapi|Accessori|Maglie sportive|Elettronica|Altro'],
  pt: ['Português','Catálogo|Categorias|Novidades|Registar|Encontre produtos e anúncios de vendedores no catálogo da CNFansSP.|Pesquise calçado, camisolas e mais|Pesquisar|Ver todos os produtos|Comprar na VigorBuy|Ver tudo|A carregar o catálogo…|A CNFansSP está temporariamente indisponível.|Fonte do catálogo: CNFansSP|Idioma','Calçado|Sweatshirts e camisolas|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Camisolas desportivas|Eletrónica|Outros'],
  pl: ['Polski','Katalog|Kategorie|Najnowsze produkty|Zarejestruj się|Znajdź produkty i oferty sprzedawców w katalogu CNFansSP.|Szukaj butów, koszulek sportowych i nie tylko|Szukaj|Zobacz wszystkie produkty|Kup w VigorBuy|Zobacz wszystko|Wczytywanie katalogu…|CNFansSP jest chwilowo niedostępny.|Źródło katalogu: CNFansSP|Język','Buty|Bluzy i swetry|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne'],
  nl: ['Nederlands','Catalogus|Categorieën|Nieuwste artikelen|Registreren|Vind producten en aanbiedingen van verkopers in de CNFansSP-catalogus.|Zoek schoenen, sportshirts en meer|Zoeken|Bekijk alle producten|Kopen op VigorBuy|Alles bekijken|Catalogus laden…|CNFansSP is tijdelijk niet beschikbaar.|Catalogusbron: CNFansSP|Taal','Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig'],
  sv: ['Svenska','Katalog|Kategorier|Senaste fynden|Registrera dig|Hitta produkter och säljarannonser i CNFansSP:s katalog.|Sök skor, matchtröjor och mer|Sök|Bläddra bland alla produkter|Köp på VigorBuy|Visa alla|Läser in katalogen…|CNFansSP är tillfälligt otillgänglig.|Katalogkälla: CNFansSP|Språk','Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt'],
  da: ['Dansk','Katalog|Kategorier|Nyeste varer|Tilmeld dig|Find produkter og sælgerannoncer i CNFansSP-kataloget.|Søg efter sko, trøjer og mere|Søg|Se alle produkter|Køb på VigorBuy|Se alle|Indlæser katalog…|CNFansSP er midlertidigt utilgængelig.|Katalogkilde: CNFansSP|Sprog','Sko|Hættetrøjer og strik|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Elektronik|Andet'],
  fi: ['Suomi','Tuoteluettelo|Kategoriat|Uusimmat tuotteet|Rekisteröidy|Löydä tuotteita ja myyjien ilmoituksia CNFansSP:n luettelosta.|Hae kenkiä, pelipaitoja ja muuta|Hae|Selaa kaikkia tuotteita|Osta VigorBuysta|Näytä kaikki|Luettelo latautuu…|CNFansSP ei ole tilapäisesti käytettävissä.|Luettelon lähde: CNFansSP|Kieli','Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut'],
  ro: ['Română','Catalog|Categorii|Produse noi|Înregistrare|Găsește produse și oferte ale vânzătorilor în catalogul CNFansSP.|Caută pantofi, tricouri sportive și altele|Caută|Vezi toate produsele|Cumpără pe VigorBuy|Vezi toate|Se încarcă catalogul…|CNFansSP este temporar indisponibil.|Sursa catalogului: CNFansSP|Limbă','Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și pantaloni scurți|Articole pentru cap|Accesorii|Tricouri sportive|Electronice|Altele'],
  el: ['Ελληνικά','Κατάλογος|Κατηγορίες|Νέα προϊόντα|Εγγραφή|Βρες προϊόντα και καταχωρίσεις πωλητών στον κατάλογο του CNFansSP.|Αναζήτησε παπούτσια, φανέλες και άλλα|Αναζήτηση|Όλα τα προϊόντα|Αγορά στο VigorBuy|Προβολή όλων|Φόρτωση καταλόγου…|Το CNFansSP δεν είναι προσωρινά διαθέσιμο.|Πηγή καταλόγου: CNFansSP|Γλώσσα','Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά|Άλλα'],
  cs: ['Čeština','Katalog|Kategorie|Nejnovější zboží|Registrovat se|Najděte produkty a nabídky prodejců v katalogu CNFansSP.|Hledejte boty, dresy a další|Hledat|Procházet všechny produkty|Koupit na VigorBuy|Zobrazit vše|Načítání katalogu…|CNFansSP je dočasně nedostupný.|Zdroj katalogu: CNFansSP|Jazyk','Boty|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní'],
  hu: ['Magyar','Katalógus|Kategóriák|Legújabb termékek|Regisztráció|Találj termékeket és eladói ajánlatokat a CNFansSP katalógusában.|Keress cipőket, mezeket és egyebeket|Keresés|Összes termék böngészése|Vásárlás a VigorBuy-on|Összes megtekintése|Katalógus betöltése…|A CNFansSP átmenetileg nem elérhető.|Katalógus forrása: CNFansSP|Nyelv','Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Mezek|Elektronika|Egyéb'],
  sk: ['Slovenčina','Katalóg|Kategórie|Najnovšie produkty|Registrovať sa|Nájdite produkty a ponuky predajcov v katalógu CNFansSP.|Hľadajte obuv, dresy a ďalší tovar|Hľadať|Prehliadať všetky produkty|Kúpiť na VigorBuy|Zobraziť všetky|Načítava sa katalóg…|CNFansSP je dočasne nedostupný.|Zdroj katalógu: CNFansSP|Jazyk','Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky|Dresy|Elektronika|Ostatné'],
  hr: ['Hrvatski','Katalog|Kategorije|Najnoviji proizvodi|Registracija|Pronađite proizvode i oglase prodavača u katalogu CNFansSP.|Pretražite obuću, dresove i ostalo|Pretraži|Pregledaj sve proizvode|Kupi na VigorBuyu|Prikaži sve|Učitava se katalog…|CNFansSP je privremeno nedostupan.|Izvor kataloga: CNFansSP|Jezik','Obuća|Hudice i puloveri|Majice|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci|Dresovi|Elektronika|Ostalo'],
  sl: ['Slovenščina','Katalog|Kategorije|Najnovejši izdelki|Registracija|Poiščite izdelke in oglase prodajalcev v katalogu CNFansSP.|Poiščite čevlje, drese in več|Išči|Prebrskaj vse izdelke|Kupi na VigorBuy|Poglej vse|Nalaganje kataloga…|CNFansSP je začasno nedosegljiv.|Vir kataloga: CNFansSP|Jezik','Čevlji|Puloverji in jopice|Majice|Jakne|Hlače in kratke hlače|Pokrivala|Dodatki|Dresi|Elektronika|Drugo'],
  lt: ['Lietuvių','Katalogas|Kategorijos|Naujausios prekės|Registruotis|Raskite prekes ir pardavėjų skelbimus CNFansSP kataloge.|Ieškokite batų, sportinių marškinėlių ir kitų prekių|Ieškoti|Naršyti visas prekes|Pirkti per VigorBuy|Rodyti viską|Įkeliamas katalogas…|CNFansSP laikinai nepasiekiamas.|Katalogo šaltinis: CNFansSP|Kalba','Batai|Džemperiai ir megztiniai|Marškinėliai|Striukės|Kelnės ir šortai|Galvos apdangalai|Aksesuarai|Sportiniai marškinėliai|Elektronika|Kita'],
  ja: ['日本語','商品カタログ|カテゴリー|新着商品|登録|CNFansSPの商品カタログで商品と販売ページを探せます。|靴やユニフォームなどを検索|検索|すべての商品を見る|VigorBuyで購入|すべて表示|カタログを読み込み中…|CNFansSPに一時的に接続できません。|カタログ提供元：CNFansSP|言語','靴|パーカー・セーター|Tシャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ユニフォーム|電子機器|その他'],
  ko: ['한국어','상품 목록|카테고리|최신 상품|가입|CNFansSP 카탈로그에서 상품과 판매자 링크를 찾아보세요.|신발, 유니폼 등 검색|검색|모든 상품 찾아보기|VigorBuy에서 구매|모두 보기|카탈로그 불러오는 중…|CNFansSP에 일시적으로 접속할 수 없습니다.|카탈로그 출처: CNFansSP|언어','신발|후드티와 스웨터|티셔츠|재킷|바지와 반바지|모자|액세서리|유니폼|전자제품|기타'],
};
const categoryPaths = ['/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/jersey/','/electronics/','/other-stuff/'];

export const languages = Object.fromEntries(Object.entries(rows).map(([code,[name,copy,categories]])=>[
  code,{
    name,
    copy:Object.fromEntries(keys.map((key,index)=>[key,copy.split('|')[index]])),
    categories:Object.fromEntries(categoryPaths.map((path,index)=>[path,categories.split('|')[index]])),
  },
]));

const editorialLabels = {
  en:['FAQ','Guides','Sources','VigorBuy Help Center'],
  'zh-CN':['常见问题','购买指南','参考来源','VigorBuy 帮助中心'],
  de:['Häufige Fragen','Ratgeber','Quellen','VigorBuy-Hilfe'],
  es:['Preguntas frecuentes','Guías','Fuentes','Ayuda de VigorBuy'],
  fr:['Questions fréquentes','Guides','Sources','Aide VigorBuy'],
  it:['Domande frequenti','Guide','Fonti','Assistenza VigorBuy'],
  pt:['Perguntas frequentes','Guias','Fontes','Ajuda da VigorBuy'],
  pl:['Częste pytania','Poradniki','Źródła','Pomoc VigorBuy'],
  nl:['Veelgestelde vragen','Handleidingen','Bronnen','VigorBuy-helpcentrum'],
  sv:['Vanliga frågor','Guider','Källor','VigorBuys hjälpcenter'],
  da:['Ofte stillede spørgsmål','Vejledninger','Kilder','VigorBuys hjælpecenter'],
  fi:['Usein kysytyt kysymykset','Oppaat','Lähteet','VigorBuyn ohjekeskus'],
  ro:['Întrebări frecvente','Ghiduri','Surse','Centrul de ajutor VigorBuy'],
  el:['Συχνές ερωτήσεις','Οδηγοί','Πηγές','Βοήθεια VigorBuy'],
  cs:['Časté dotazy','Průvodci','Zdroje','Nápověda VigorBuy'],
  hu:['Gyakori kérdések','Útmutatók','Források','VigorBuy súgó'],
  sk:['Časté otázky','Sprievodcovia','Zdroje','Centrum pomoci VigorBuy'],
  hr:['Česta pitanja','Vodiči','Izvori','Centar za pomoć VigorBuy'],
  sl:['Pogosta vprašanja','Vodniki','Viri','Pomoč VigorBuy'],
  lt:['Dažnai užduodami klausimai','Vadovai','Šaltiniai','VigorBuy pagalbos centras'],
  ja:['よくある質問','購入ガイド','参考資料','VigorBuy ヘルプセンター'],
  ko:['자주 묻는 질문','구매 가이드','출처','VigorBuy 도움말 센터'],
};
for (const [code,[faq,guides,references,support]] of Object.entries(editorialLabels)) {
  Object.assign(languages[code].copy,{faq,guides,references,support});
}
