const keys = 'home catalog categories faq register search browse allCats latest allProducts intro loading unavailable buy language source q1 a1 q2 a2 q3 a3'.split(' ');

const rows = {
en: ['English','Home|Spreadsheet|Categories|FAQ|Register|Search products|Browse spreadsheet|All categories|Latest products|All products|Browse listings from CNFansSP and open your finds in EastMallBuy.|Loading products…|The live catalogue is temporarily unavailable.|Buy on EastMallBuy|Language|Open CNFansSP|Where do the products come from?|The catalogue, images and prices come from CNFansSP.|Where can I view the original listing?|Select a product to open its CNFansSP page and find the seller link.|How do I buy through EastMallBuy?|Open the EastMallBuy link when available and sign in to use the service.'],
'zh-CN': ['简体中文','首页|商品目录|商品分类|常见问题|注册|搜索商品|浏览商品目录|所有分类|最新商品|全部商品|浏览 CNFansSP 的商品，并通过 EastMallBuy 查看购买入口。|正在加载商品…|实时商品目录暂时无法访问。|在 EastMallBuy 购买|语言|打开 CNFansSP|商品数据来自哪里？|商品、图片和价格均来自 CNFansSP。|在哪里查看原商品？|打开商品的 CNFansSP 详情页即可找到卖家链接。|如何通过 EastMallBuy 购买？|点击可用的 EastMallBuy 链接，登录后即可使用代购服务。'],
'zh-TW': ['繁體中文','首頁|商品目錄|商品分類|常見問題|註冊|搜尋商品|瀏覽商品目錄|所有分類|最新商品|全部商品|瀏覽 CNFansSP 的商品，並透過 EastMallBuy 查看購買入口。|正在載入商品…|即時商品目錄暫時無法存取。|在 EastMallBuy 購買|語言|開啟 CNFansSP|商品資料來自哪裡？|商品、圖片與價格均來自 CNFansSP。|在哪裡查看原商品？|開啟 CNFansSP 商品詳情頁即可找到賣家連結。|如何透過 EastMallBuy 購買？|點選可用的 EastMallBuy 連結並登入，即可使用代購服務。'],
es: ['Español','Inicio|Catálogo|Categorías|Preguntas frecuentes|Registrarse|Buscar productos|Explorar catálogo|Todas las categorías|Últimos productos|Todos los productos|Explora los artículos de CNFansSP y ábrelos en EastMallBuy.|Cargando productos…|El catálogo en directo no está disponible temporalmente.|Comprar en EastMallBuy|Idioma|Abrir CNFansSP|¿De dónde proceden los productos?|El catálogo, las imágenes y los precios proceden de CNFansSP.|¿Dónde está la ficha original?|Abre el producto en CNFansSP para encontrar el enlace del vendedor.|¿Cómo compro con EastMallBuy?|Abre el enlace de EastMallBuy si está disponible e inicia sesión.'],
fr: ['Français','Accueil|Catalogue|Catégories|Questions fréquentes|Inscription|Chercher des produits|Parcourir le catalogue|Toutes les catégories|Derniers produits|Tous les produits|Parcourez les articles de CNFansSP et ouvrez-les dans EastMallBuy.|Chargement des produits…|Le catalogue en direct est temporairement indisponible.|Acheter sur EastMallBuy|Langue|Ouvrir CNFansSP|D’où viennent les produits ?|Le catalogue, les images et les prix proviennent de CNFansSP.|Où voir l’annonce originale ?|Ouvrez le produit sur CNFansSP pour trouver le lien du vendeur.|Comment acheter via EastMallBuy ?|Ouvrez le lien EastMallBuy lorsqu’il est disponible et connectez-vous.'],
de: ['Deutsch','Startseite|Katalog|Kategorien|Häufige Fragen|Registrieren|Produkte suchen|Katalog durchsuchen|Alle Kategorien|Neueste Produkte|Alle Produkte|Durchsuche CNFansSP-Angebote und öffne deine Funde bei EastMallBuy.|Produkte werden geladen…|Der Live-Katalog ist vorübergehend nicht verfügbar.|Bei EastMallBuy kaufen|Sprache|CNFansSP öffnen|Woher kommen die Produkte?|Katalog, Bilder und Preise stammen von CNFansSP.|Wo finde ich das Originalangebot?|Öffne das Produkt auf CNFansSP, um den Händlerlink zu finden.|Wie kaufe ich über EastMallBuy?|Öffne den verfügbaren EastMallBuy-Link und melde dich an.'],
it: ['Italiano','Home|Catalogo|Categorie|Domande frequenti|Registrati|Cerca prodotti|Sfoglia il catalogo|Tutte le categorie|Ultimi prodotti|Tutti i prodotti|Esplora gli articoli di CNFansSP e aprili su EastMallBuy.|Caricamento prodotti…|Il catalogo in tempo reale non è disponibile al momento.|Compra su EastMallBuy|Lingua|Apri CNFansSP|Da dove provengono i prodotti?|Catalogo, immagini e prezzi provengono da CNFansSP.|Dov’è l’inserzione originale?|Apri il prodotto su CNFansSP per trovare il link del venditore.|Come acquisto tramite EastMallBuy?|Apri il link EastMallBuy se disponibile e accedi.'],
pt: ['Português','Início|Catálogo|Categorias|Perguntas frequentes|Registar|Pesquisar produtos|Explorar catálogo|Todas as categorias|Produtos recentes|Todos os produtos|Explore artigos da CNFansSP e abra-os na EastMallBuy.|A carregar produtos…|O catálogo em direto está temporariamente indisponível.|Comprar na EastMallBuy|Idioma|Abrir CNFansSP|De onde vêm os produtos?|O catálogo, as imagens e os preços vêm da CNFansSP.|Onde vejo o anúncio original?|Abra o produto na CNFansSP para encontrar o link do vendedor.|Como compro pela EastMallBuy?|Abra o link da EastMallBuy, se disponível, e inicie sessão.'],
nl: ['Nederlands','Startpagina|Catalogus|Categorieën|Veelgestelde vragen|Registreren|Producten zoeken|Catalogus bekijken|Alle categorieën|Nieuwste producten|Alle producten|Bekijk CNFansSP-artikelen en open je vondsten op EastMallBuy.|Producten laden…|De livecatalogus is tijdelijk niet beschikbaar.|Kopen op EastMallBuy|Taal|CNFansSP openen|Waar komen de producten vandaan?|De catalogus, afbeeldingen en prijzen komen van CNFansSP.|Waar vind ik de oorspronkelijke aanbieding?|Open het product op CNFansSP voor de link van de verkoper.|Hoe koop ik via EastMallBuy?|Open de beschikbare EastMallBuy-link en log in.'],
pl: ['Polski','Strona główna|Katalog|Kategorie|Częste pytania|Zarejestruj się|Szukaj produktów|Przeglądaj katalog|Wszystkie kategorie|Najnowsze produkty|Wszystkie produkty|Przeglądaj oferty CNFansSP i otwieraj je w EastMallBuy.|Wczytywanie produktów…|Katalog na żywo jest chwilowo niedostępny.|Kup w EastMallBuy|Język|Otwórz CNFansSP|Skąd pochodzą produkty?|Katalog, zdjęcia i ceny pochodzą z CNFansSP.|Gdzie jest oryginalna oferta?|Otwórz produkt w CNFansSP, aby znaleźć link do sprzedawcy.|Jak kupić przez EastMallBuy?|Otwórz dostępny link do EastMallBuy i zaloguj się.'],
ro: ['Română','Acasă|Catalog|Categorii|Întrebări frecvente|Înregistrare|Caută produse|Răsfoiește catalogul|Toate categoriile|Produse recente|Toate produsele|Explorează produsele CNFansSP și deschide-le în EastMallBuy.|Se încarcă produsele…|Catalogul live este temporar indisponibil.|Cumpără pe EastMallBuy|Limbă|Deschide CNFansSP|De unde provin produsele?|Catalogul, imaginile și prețurile provin din CNFansSP.|Unde văd oferta originală?|Deschide produsul în CNFansSP pentru linkul vânzătorului.|Cum cumpăr prin EastMallBuy?|Deschide linkul EastMallBuy, dacă este disponibil, și autentifică-te.'],
sv: ['Svenska','Hem|Katalog|Kategorier|Vanliga frågor|Registrera dig|Sök produkter|Bläddra i katalogen|Alla kategorier|Senaste produkter|Alla produkter|Bläddra bland CNFansSP-annonser och öppna dina fynd i EastMallBuy.|Läser in produkter…|Livekatalogen är tillfälligt otillgänglig.|Köp på EastMallBuy|Språk|Öppna CNFansSP|Varifrån kommer produkterna?|Katalogen, bilderna och priserna kommer från CNFansSP.|Var finns originalannonsen?|Öppna produkten på CNFansSP för säljarens länk.|Hur köper jag via EastMallBuy?|Öppna EastMallBuy-länken när den finns och logga in.'],
da: ['Dansk','Forside|Katalog|Kategorier|Ofte stillede spørgsmål|Tilmeld dig|Søg produkter|Se kataloget|Alle kategorier|Nyeste produkter|Alle produkter|Se varer fra CNFansSP og åbn dine fund i EastMallBuy.|Indlæser produkter…|Livekataloget er midlertidigt utilgængeligt.|Køb på EastMallBuy|Sprog|Åbn CNFansSP|Hvor kommer produkterne fra?|Katalog, billeder og priser kommer fra CNFansSP.|Hvor finder jeg det oprindelige opslag?|Åbn produktet på CNFansSP for at finde sælgerens link.|Hvordan køber jeg via EastMallBuy?|Åbn det tilgængelige EastMallBuy-link, og log ind.'],
fi: ['Suomi','Etusivu|Tuoteluettelo|Kategoriat|Usein kysytyt kysymykset|Rekisteröidy|Etsi tuotteita|Selaa tuoteluetteloa|Kaikki kategoriat|Uusimmat tuotteet|Kaikki tuotteet|Selaa CNFansSP:n tuotteita ja avaa löytösi EastMallBuyssa.|Ladataan tuotteita…|Reaaliaikainen tuoteluettelo ei ole juuri nyt käytettävissä.|Osta EastMallBuyssa|Kieli|Avaa CNFansSP|Mistä tuotteet tulevat?|Luettelo, kuvat ja hinnat tulevat CNFansSP:stä.|Mistä löydän alkuperäisen ilmoituksen?|Avaa tuote CNFansSP:ssä, niin löydät myyjän linkin.|Miten ostan EastMallBuyn kautta?|Avaa saatavilla oleva EastMallBuy-linkki ja kirjaudu sisään.'],
cs: ['Čeština','Domů|Katalog|Kategorie|Časté otázky|Registrace|Hledat produkty|Prohlédnout katalog|Všechny kategorie|Nejnovější produkty|Všechny produkty|Procházejte nabídky CNFansSP a otevřete je v EastMallBuy.|Načítání produktů…|Živý katalog je dočasně nedostupný.|Koupit na EastMallBuy|Jazyk|Otevřít CNFansSP|Odkud pocházejí produkty?|Katalog, obrázky a ceny pocházejí z CNFansSP.|Kde najdu původní nabídku?|Otevřete produkt na CNFansSP a najděte odkaz na prodejce.|Jak nakoupím přes EastMallBuy?|Otevřete dostupný odkaz EastMallBuy a přihlaste se.'],
hu: ['Magyar','Kezdőlap|Katalógus|Kategóriák|Gyakori kérdések|Regisztráció|Termékkeresés|Katalógus böngészése|Összes kategória|Legújabb termékek|Összes termék|Böngéssz a CNFansSP kínálatában, és nyisd meg a termékeket a EastMallBuyon.|Termékek betöltése…|Az élő katalógus átmenetileg nem érhető el.|Vásárlás a EastMallBuyon|Nyelv|CNFansSP megnyitása|Honnan származnak a termékek?|A katalógus, a képek és az árak a CNFansSP-ről származnak.|Hol találom az eredeti hirdetést?|Nyisd meg a terméket a CNFansSP-n az eladó linkjéhez.|Hogyan vásárolhatok a EastMallBuyon?|Nyisd meg az elérhető EastMallBuy-linket és jelentkezz be.'],
el: ['Ελληνικά','Αρχική|Κατάλογος|Κατηγορίες|Συχνές ερωτήσεις|Εγγραφή|Αναζήτηση προϊόντων|Περιήγηση στον κατάλογο|Όλες οι κατηγορίες|Νέα προϊόντα|Όλα τα προϊόντα|Δες προϊόντα από το CNFansSP και άνοιξέ τα στο EastMallBuy.|Φόρτωση προϊόντων…|Ο ζωντανός κατάλογος δεν είναι διαθέσιμος προσωρινά.|Αγορά στο EastMallBuy|Γλώσσα|Άνοιγμα CNFansSP|Από πού προέρχονται τα προϊόντα;|Ο κατάλογος, οι εικόνες και οι τιμές προέρχονται από το CNFansSP.|Πού βρίσκεται η αρχική καταχώριση;|Άνοιξε το προϊόν στο CNFansSP για τον σύνδεσμο του πωλητή.|Πώς αγοράζω μέσω EastMallBuy;|Άνοιξε τον σύνδεσμο του EastMallBuy, εφόσον υπάρχει, και συνδέσου.'],
tr: ['Türkçe','Ana sayfa|Katalog|Kategoriler|Sık sorulan sorular|Kaydol|Ürün ara|Kataloğa göz at|Tüm kategoriler|Yeni ürünler|Tüm ürünler|CNFansSP ürünlerine göz at ve bulduklarını EastMallBuy’da aç.|Ürünler yükleniyor…|Canlı katalog geçici olarak kullanılamıyor.|EastMallBuy’da satın al|Dil|CNFansSP’yi aç|Ürünler nereden geliyor?|Katalog, görseller ve fiyatlar CNFansSP’den gelir.|Orijinal ilanı nerede bulurum?|Satıcı bağlantısını bulmak için ürünü CNFansSP’de aç.|EastMallBuy üzerinden nasıl satın alırım?|Varsa EastMallBuy bağlantısını aç ve giriş yap.'],
ja: ['日本語','ホーム|商品カタログ|カテゴリー|よくある質問|登録|商品を検索|カタログを見る|すべてのカテゴリー|新着商品|すべての商品|CNFansSP の商品を探し、見つけた商品を EastMallBuy で開けます。|商品を読み込み中…|現在、最新のカタログを取得できません。|EastMallBuy で購入|言語|CNFansSP を開く|商品データの出典は？|商品一覧、画像、価格は CNFansSP のものです。|出品元はどこで確認できますか？|商品の CNFansSP ページを開くと販売元のリンクが見つかります。|EastMallBuy で購入するには？|利用可能な EastMallBuy リンクを開き、ログインしてください。'],
ko: ['한국어','홈|상품 목록|카테고리|자주 묻는 질문|가입|상품 검색|상품 목록 보기|모든 카테고리|최신 상품|전체 상품|CNFansSP에서 상품을 둘러보고 원하는 상품을 EastMallBuy에서 여세요.|상품을 불러오는 중…|현재 상품 목록을 불러올 수 없습니다.|EastMallBuy에서 구매|언어|CNFansSP 열기|상품 정보는 어디에서 오나요?|상품 목록, 이미지, 가격은 CNFansSP에서 가져옵니다.|판매자 페이지는 어디에서 찾나요?|CNFansSP의 상품 페이지에서 판매자 링크를 찾을 수 있습니다.|EastMallBuy에서 어떻게 구매하나요?|사용 가능한 EastMallBuy 링크를 열고 로그인하세요.'],
id: ['Bahasa Indonesia','Beranda|Katalog|Kategori|Pertanyaan umum|Daftar|Cari produk|Jelajahi katalog|Semua kategori|Produk terbaru|Semua produk|Jelajahi produk CNFansSP dan buka temuan Anda di EastMallBuy.|Memuat produk…|Katalog langsung sementara tidak tersedia.|Beli di EastMallBuy|Bahasa|Buka CNFansSP|Dari mana asal produk?|Katalog, gambar, dan harga berasal dari CNFansSP.|Di mana melihat produk asli?|Buka produk di CNFansSP untuk menemukan tautan penjual.|Bagaimana cara membeli melalui EastMallBuy?|Buka tautan EastMallBuy jika tersedia, lalu masuk.'],
vi: ['Tiếng Việt','Trang chủ|Danh mục sản phẩm|Nhóm sản phẩm|Câu hỏi thường gặp|Đăng ký|Tìm sản phẩm|Xem danh mục|Tất cả nhóm sản phẩm|Sản phẩm mới nhất|Tất cả sản phẩm|Xem sản phẩm từ CNFansSP và mở các lựa chọn trên EastMallBuy.|Đang tải sản phẩm…|Danh mục trực tuyến tạm thời không khả dụng.|Mua trên EastMallBuy|Ngôn ngữ|Mở CNFansSP|Sản phẩm đến từ đâu?|Danh mục, hình ảnh và giá lấy từ CNFansSP.|Xem trang gốc ở đâu?|Mở sản phẩm trên CNFansSP để tìm liên kết của người bán.|Mua qua EastMallBuy như thế nào?|Mở liên kết EastMallBuy nếu có và đăng nhập.'],
};

export const languages = Object.entries(rows).map(([code,[name]])=>[code,name]);
export const dictionary = Object.fromEntries(Object.entries(rows).map(([code,[,line]])=>[
  code,Object.fromEntries(keys.map((key,index)=>[key,line.split('|')[index]])),
]));

const categoryRows = {
en:'Shoes|T-shirts|Hoodies & sweatshirts|Jackets|Pants & shorts|Accessories',
'zh-CN':'鞋类|T 恤|连帽衫与卫衣|夹克|长裤与短裤|配饰',
'zh-TW':'鞋類|T 恤|連帽衫與大學 T|外套|長褲與短褲|配飾',
es:'Calzado|Camisetas|Sudaderas|Chaquetas|Pantalones y shorts|Accesorios',
fr:'Chaussures|T-shirts|Sweats|Vestes|Pantalons et shorts|Accessoires',
de:'Schuhe|T-Shirts|Hoodies und Sweatshirts|Jacken|Hosen und Shorts|Accessoires',
it:'Scarpe|Magliette|Felpe|Giacche|Pantaloni e shorts|Accessori',
pt:'Calçado|T-shirts|Camisolas e sweatshirts|Casacos|Calças e calções|Acessórios',
nl:'Schoenen|T-shirts|Hoodies en sweaters|Jassen|Broeken en shorts|Accessoires',
pl:'Buty|Koszulki|Bluzy|Kurtki|Spodnie i szorty|Akcesoria',
ro:'Încălțăminte|Tricouri|Hanorace și bluze|Geci|Pantaloni lungi și scurți|Accesorii',
sv:'Skor|T-shirts|Huvtröjor och sweatshirts|Jackor|Byxor och shorts|Accessoarer',
da:'Sko|T-shirts|Hættetrøjer og sweatshirts|Jakker|Bukser og shorts|Tilbehør',
fi:'Kengät|T-paidat|Hupparit ja collegepaidat|Takit|Housut ja shortsit|Asusteet',
cs:'Obuv|Trička|Mikiny|Bundy|Kalhoty a šortky|Doplňky',
hu:'Cipők|Pólók|Kapucnis felsők|Dzsekik|Nadrágok és rövidnadrágok|Kiegészítők',
el:'Παπούτσια|Μπλουζάκια|Φούτερ και φούτερ με κουκούλα|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ',
tr:'Ayakkabılar|Tişörtler|Kapuçonlular ve sweatshirtler|Ceketler|Pantolon ve şortlar|Aksesuarlar',
ja:'靴|Tシャツ|パーカー・スウェット|ジャケット|パンツ・ショートパンツ|アクセサリー',
ko:'신발|티셔츠|후디와 맨투맨|재킷|바지와 반바지|액세서리',
id:'Sepatu|Kaus|Hoodie dan sweter|Jaket|Celana panjang dan pendek|Aksesori',
vi:'Giày|Áo thun|Áo hoodie và áo nỉ|Áo khoác|Quần dài và quần ngắn|Phụ kiện'
};
export const categoryLabels = Object.fromEntries(Object.entries(categoryRows).map(([code,row])=>[code,row.split('|')]));

const editorialLabels = {
en:['Guides','Latest guides','Latest FAQ','Sources','English article','Previous','Next'],
'zh-CN':['攻略','最新攻略','最新常见问题','参考来源','英文文章','上一页','下一页'],
'zh-TW':['攻略','最新攻略','最新常見問題','參考來源','英文文章','上一頁','下一頁'],
es:['Guías','Últimas guías','Preguntas recientes','Fuentes','Artículo en inglés','Anterior','Siguiente'],
fr:['Guides','Guides récents','Questions récentes','Sources','Article en anglais','Précédent','Suivant'],
de:['Ratgeber','Neueste Ratgeber','Neueste Fragen','Quellen','Englischer Artikel','Zurück','Weiter'],
it:['Guide','Ultime guide','Ultime domande','Fonti','Articolo in inglese','Indietro','Avanti'],
pt:['Guias','Guias recentes','Perguntas recentes','Fontes','Artigo em inglês','Anterior','Seguinte'],
nl:['Gidsen','Nieuwste gidsen','Nieuwste vragen','Bronnen','Engels artikel','Vorige','Volgende'],
pl:['Poradniki','Najnowsze poradniki','Najnowsze pytania','Źródła','Artykuł po angielsku','Wstecz','Dalej'],
ro:['Ghiduri','Ghiduri recente','Întrebări recente','Surse','Articol în engleză','Anterior','Următor'],
sv:['Guider','Senaste guiderna','Senaste frågorna','Källor','Engelsk artikel','Föregående','Nästa'],
da:['Guider','Nyeste guider','Nyeste spørgsmål','Kilder','Engelsk artikel','Forrige','Næste'],
fi:['Oppaat','Uusimmat oppaat','Uusimmat kysymykset','Lähteet','Englanninkielinen artikkeli','Edellinen','Seuraava'],
cs:['Průvodci','Nejnovější průvodci','Nedávné otázky','Zdroje','Anglický článek','Předchozí','Další'],
hu:['Útmutatók','Legújabb útmutatók','Legújabb kérdések','Források','Angol nyelvű cikk','Előző','Következő'],
el:['Οδηγοί','Νεότεροι οδηγοί','Νεότερες ερωτήσεις','Πηγές','Άρθρο στα αγγλικά','Προηγούμενο','Επόμενο'],
tr:['Rehberler','Yeni rehberler','Yeni sorular','Kaynaklar','İngilizce makale','Önceki','Sonraki'],
ja:['ガイド','最新ガイド','新着の質問','出典','英語の記事','前へ','次へ'],
ko:['가이드','최신 가이드','최신 질문','출처','영어 기사','이전','다음'],
id:['Panduan','Panduan terbaru','Pertanyaan terbaru','Sumber','Artikel bahasa Inggris','Sebelumnya','Berikutnya'],
vi:['Hướng dẫn','Hướng dẫn mới nhất','Câu hỏi mới nhất','Nguồn','Bài viết tiếng Anh','Trước','Tiếp theo']
};
for (const [locale,values] of Object.entries(editorialLabels)) {
  ['guides','latestGuides','latestFAQ','references','englishArticle','previous','next'].forEach((key,index)=>{
    dictionary[locale][key]=values[index];
  });
}

const extraCategories = {
en:'Headwear|Short sets|Electronics|Other items|Jerseys',
'zh-CN':'帽饰|短装套装|电子产品|其他商品|球衣',
'zh-TW':'帽飾|短裝套裝|電子產品|其他商品|球衣',
es:'Gorras y sombreros|Conjuntos cortos|Electrónica|Otros artículos|Camisetas deportivas',
fr:'Chapeaux et casquettes|Ensembles courts|Électronique|Autres articles|Maillots',
de:'Kopfbedeckungen|Kurze Sets|Elektronik|Sonstige Artikel|Trikots',
it:'Cappelli|Completi corti|Elettronica|Altri articoli|Maglie sportive',
pt:'Chapéus e bonés|Conjuntos curtos|Eletrónica|Outros artigos|Camisolas desportivas',
nl:'Hoofddeksels|Korte sets|Elektronica|Overige artikelen|Sportshirts',
pl:'Nakrycia głowy|Krótkie komplety|Elektronika|Inne produkty|Koszulki sportowe',
ro:'Pălării și șepci|Seturi scurte|Electronice|Alte articole|Tricouri sportive',
sv:'Huvudbonader|Korta set|Elektronik|Övriga produkter|Matchtröjor',
da:'Hovedbeklædning|Korte sæt|Elektronik|Andre varer|Sportstrøjer',
fi:'Päähineet|Lyhyet asukokonaisuudet|Elektroniikka|Muut tuotteet|Pelipaidat',
cs:'Pokrývky hlavy|Krátké soupravy|Elektronika|Ostatní zboží|Dresy',
hu:'Fejfedők|Rövid szettek|Elektronika|Egyéb termékek|Sportmezek',
el:'Καπέλα|Κοντά σετ|Ηλεκτρονικά|Άλλα είδη|Αθλητικές φανέλες',
tr:'Baş giyim|Kısa takımlar|Elektronik|Diğer ürünler|Formalar',
ja:'帽子|ショートセット|電子機器|その他の商品|ユニフォーム',
ko:'모자|반바지 세트|전자제품|기타 상품|유니폼',
id:'Penutup kepala|Setelan pendek|Elektronik|Barang lainnya|Jersi',
vi:'Mũ nón|Bộ đồ ngắn|Đồ điện tử|Mặt hàng khác|Áo đấu'
};
for (const [locale,row] of Object.entries(extraCategories)) categoryLabels[locale].push(...row.split('|'));

const translationStatus={
en:['Translating…','Retry translation'],
'zh-CN':['正在翻译…','重试翻译'],
'zh-TW':['正在翻譯…','重新翻譯'],
es:['Traduciendo…','Reintentar traducción'],
fr:['Traduction en cours…','Réessayer la traduction'],
de:['Übersetzung läuft…','Übersetzung erneut versuchen'],
it:['Traduzione in corso…','Riprova la traduzione'],
pt:['A traduzir…','Tentar traduzir novamente'],
nl:['Vertalen…','Vertaling opnieuw proberen'],
pl:['Trwa tłumaczenie…','Ponów tłumaczenie'],
ro:['Se traduce…','Reîncearcă traducerea'],
sv:['Översätter…','Försök översätta igen'],
da:['Oversætter…','Prøv oversættelsen igen'],
fi:['Käännetään…','Yritä kääntää uudelleen'],
cs:['Překládá se…','Zkusit překlad znovu'],
hu:['Fordítás folyamatban…','Fordítás újrapróbálása'],
el:['Γίνεται μετάφραση…','Δοκιμή μετάφρασης ξανά'],
tr:['Çevriliyor…','Çeviriyi yeniden dene'],
ja:['翻訳中…','翻訳を再試行'],
ko:['번역 중…','번역 다시 시도'],
id:['Menerjemahkan…','Coba terjemahkan lagi'],
vi:['Đang dịch…','Thử dịch lại'],
};
for(const [locale,[translating,retryTranslation]] of Object.entries(translationStatus)){
  Object.assign(dictionary[locale],{translating,retryTranslation});
}
