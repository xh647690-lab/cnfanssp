const phrases = [
  'home', 'catalog', 'categories', 'faq', 'register', 'headline', 'subtitle',
  'search', 'placeholder', 'featured', 'view', 'buy', 'latest', 'all', 'source',
  'seller', 'price', 'howSearch', 'howBuy', 'howSource', 'sourceAnswer', 'language',
];

const translations = {
  en: 'Home|Catalog|Categories|FAQ|Sign up|Find your next pick.|Browse the CNFansSP catalog, review listing photos and open your finds in VigorBuy.|Search|Try shoes, jerseys or accessories|Featured listing|View details|Open in VigorBuy|Latest listings|All products|Source catalog|Original listing|Listed price|How do I find a product?|How do I open an item in VigorBuy?|Where do the listings come from?|Product names, images and listed prices come from CNFansSP. Check the current price and available options on the ordering page.|Language',
  'zh-CN': '首页|商品目录|分类|常见问题|注册|找到下一件心仪商品。|浏览 CNFansSP 商品目录，查看商品图片，再前往 VigorBuy。|搜索|试试鞋子、球衣或配饰|精选商品|查看详情|在 VigorBuy 打开|最新商品|全部商品|来源目录|卖家原链接|来源标价|怎样查找商品？|怎样在 VigorBuy 打开商品？|商品数据来自哪里？|商品名称、图片和标价均来自 CNFansSP。请在下单页面核对当前价格和可选规格。|语言',
  de: 'Start|Katalog|Kategorien|FAQ|Registrieren|Entdecke deinen nächsten Favoriten.|Durchsuche CNFansSP, sieh dir Produktfotos an und öffne deine Funde in VigorBuy.|Suchen|Schuhe, Trikots oder Accessoires|Ausgewähltes Produkt|Details ansehen|In VigorBuy öffnen|Neueste Angebote|Alle Produkte|Quellkatalog|Originalangebot|Angegebener Preis|Wie finde ich ein Produkt?|Wie öffne ich ein Produkt in VigorBuy?|Woher stammen die Angebote?|Produktnamen, Bilder und Preise stammen von CNFansSP. Prüfe aktuelle Preise und Varianten auf der Bestellseite.|Sprache',
  es: 'Inicio|Catálogo|Categorías|Preguntas frecuentes|Registrarse|Encuentra tu próximo favorito.|Explora el catálogo de CNFansSP, consulta las fotos y abre tus hallazgos en VigorBuy.|Buscar|Prueba zapatos, camisetas o accesorios|Producto destacado|Ver detalles|Abrir en VigorBuy|Últimos productos|Todos los productos|Catálogo de origen|Anuncio original|Precio publicado|¿Cómo encuentro un producto?|¿Cómo abro un producto en VigorBuy?|¿De dónde proceden los anuncios?|Los nombres, las imágenes y los precios vienen de CNFansSP. Confirma el precio actual y las opciones en la página de pedido.|Idioma',
  fr: 'Accueil|Catalogue|Catégories|FAQ|Inscription|Trouvez votre prochain coup de cœur.|Parcourez le catalogue CNFansSP, consultez les photos et ouvrez vos trouvailles dans VigorBuy.|Rechercher|Chaussures, maillots ou accessoires|Produit en vedette|Voir les détails|Ouvrir dans VigorBuy|Dernières annonces|Tous les produits|Catalogue source|Annonce d’origine|Prix affiché|Comment trouver un produit ?|Comment ouvrir un produit dans VigorBuy ?|D’où viennent les annonces ?|Les noms, images et prix proviennent de CNFansSP. Vérifiez le prix actuel et les options sur la page de commande.|Langue',
  it: 'Home|Catalogo|Categorie|Domande frequenti|Registrati|Trova il tuo prossimo preferito.|Esplora il catalogo CNFansSP, guarda le foto e apri i tuoi preferiti in VigorBuy.|Cerca|Scarpe, maglie o accessori|Prodotto in evidenza|Vedi dettagli|Apri in VigorBuy|Ultimi prodotti|Tutti i prodotti|Catalogo di origine|Inserzione originale|Prezzo indicato|Come trovo un prodotto?|Come apro un prodotto in VigorBuy?|Da dove provengono le inserzioni?|Nomi, immagini e prezzi provengono da CNFansSP. Controlla il prezzo corrente e le varianti nella pagina dell’ordine.|Lingua',
  pt: 'Início|Catálogo|Categorias|Perguntas frequentes|Registar|Encontre o seu próximo favorito.|Explore o catálogo CNFansSP, veja as fotografias e abra os seus achados no VigorBuy.|Pesquisar|Sapatos, camisolas ou acessórios|Produto em destaque|Ver detalhes|Abrir no VigorBuy|Produtos recentes|Todos os produtos|Catálogo de origem|Anúncio original|Preço anunciado|Como encontro um produto?|Como abro um produto no VigorBuy?|De onde vêm os anúncios?|Os nomes, as imagens e os preços vêm do CNFansSP. Confirme o preço atual e as opções na página de encomenda.|Idioma',
  nl: 'Home|Catalogus|Categorieën|Veelgestelde vragen|Registreren|Vind je volgende favoriet.|Blader door CNFansSP, bekijk productfoto’s en open je vondsten in VigorBuy.|Zoeken|Schoenen, shirts of accessoires|Uitgelicht product|Details bekijken|Openen in VigorBuy|Nieuwste producten|Alle producten|Broncatalogus|Originele advertentie|Vermelde prijs|Hoe vind ik een product?|Hoe open ik een product in VigorBuy?|Waar komen de producten vandaan?|Namen, foto’s en prijzen komen van CNFansSP. Controleer de actuele prijs en opties op de bestelpagina.|Taal',
  pl: 'Start|Katalog|Kategorie|FAQ|Zarejestruj się|Znajdź swój następny ulubiony produkt.|Przeglądaj katalog CNFansSP, sprawdzaj zdjęcia i otwieraj znaleziska w VigorBuy.|Szukaj|Buty, koszulki lub akcesoria|Polecany produkt|Zobacz szczegóły|Otwórz w VigorBuy|Najnowsze produkty|Wszystkie produkty|Katalog źródłowy|Oryginalna oferta|Podana cena|Jak znaleźć produkt?|Jak otworzyć produkt w VigorBuy?|Skąd pochodzą oferty?|Nazwy, obrazy i ceny pochodzą z CNFansSP. Sprawdź aktualną cenę i opcje na stronie zamówienia.|Język',
  ro: 'Acasă|Catalog|Categorii|Întrebări frecvente|Înregistrare|Descoperă următorul tău produs preferat.|Explorează catalogul CNFansSP, consultă fotografiile și deschide produsele în VigorBuy.|Caută|Pantofi, tricouri sau accesorii|Produs recomandat|Vezi detalii|Deschide în VigorBuy|Produse recente|Toate produsele|Catalog sursă|Anunțul original|Preț afișat|Cum găsesc un produs?|Cum deschid un produs în VigorBuy?|De unde provin anunțurile?|Numele, imaginile și prețurile provin din CNFansSP. Verifică prețul actual și opțiunile în pagina de comandă.|Limbă',
  sv: 'Hem|Katalog|Kategorier|Vanliga frågor|Registrera dig|Hitta din nästa favorit.|Bläddra i CNFansSP, titta på produktbilder och öppna dina fynd i VigorBuy.|Sök|Skor, matchtröjor eller accessoarer|Utvald produkt|Visa detaljer|Öppna i VigorBuy|Senaste produkterna|Alla produkter|Källkatalog|Originalannons|Angivet pris|Hur hittar jag en produkt?|Hur öppnar jag en produkt i VigorBuy?|Varifrån kommer annonserna?|Namn, bilder och priser kommer från CNFansSP. Kontrollera aktuellt pris och alternativ på beställningssidan.|Språk',
  da: 'Forside|Katalog|Kategorier|Ofte stillede spørgsmål|Opret konto|Find din næste favorit.|Gennemse CNFansSP, se produktbilleder og åbn dine fund i VigorBuy.|Søg|Sko, spillertrøjer eller tilbehør|Fremhævet produkt|Se detaljer|Åbn i VigorBuy|Seneste produkter|Alle produkter|Kildekatalog|Original annonce|Anført pris|Hvordan finder jeg et produkt?|Hvordan åbner jeg et produkt i VigorBuy?|Hvor kommer annoncerne fra?|Navne, billeder og priser kommer fra CNFansSP. Se aktuel pris og valgmuligheder på bestillingssiden.|Sprog',
  nb: 'Hjem|Katalog|Kategorier|Vanlige spørsmål|Registrer deg|Finn din neste favoritt.|Bla i CNFansSP, se produktbilder og åpne funnene dine i VigorBuy.|Søk|Sko, drakter eller tilbehør|Utvalgt produkt|Se detaljer|Åpne i VigorBuy|Nyeste produkter|Alle produkter|Kildekatalog|Original annonse|Oppgitt pris|Hvordan finner jeg et produkt?|Hvordan åpner jeg et produkt i VigorBuy?|Hvor kommer annonsene fra?|Navn, bilder og priser kommer fra CNFansSP. Sjekk gjeldende pris og alternativer på bestillingssiden.|Språk',
  fi: 'Etusivu|Luettelo|Kategoriat|Usein kysytyt kysymykset|Rekisteröidy|Löydä seuraava suosikkisi.|Selaa CNFansSP-luetteloa, katso tuotekuvia ja avaa löytösi VigorBuyssa.|Hae|Kengät, pelipaidat tai asusteet|Poimittu tuote|Katso tiedot|Avaa VigorBuyssa|Uusimmat tuotteet|Kaikki tuotteet|Lähdeluettelo|Alkuperäinen ilmoitus|Ilmoitettu hinta|Miten löydän tuotteen?|Miten avaan tuotteen VigorBuyssa?|Mistä ilmoitukset tulevat?|Nimet, kuvat ja hinnat tulevat CNFansSP:stä. Tarkista ajantasainen hinta ja vaihtoehdot tilaussivulta.|Kieli',
  cs: 'Domů|Katalog|Kategorie|Časté dotazy|Registrace|Najděte si další oblíbený kousek.|Projděte katalog CNFansSP, prohlédněte si fotografie a otevřete produkty ve VigorBuy.|Hledat|Boty, dresy nebo doplňky|Vybraný produkt|Zobrazit podrobnosti|Otevřít ve VigorBuy|Nejnovější produkty|Všechny produkty|Zdrojový katalog|Původní nabídka|Uvedená cena|Jak najdu produkt?|Jak otevřu produkt ve VigorBuy?|Odkud nabídky pocházejí?|Názvy, obrázky a ceny pocházejí z CNFansSP. Aktuální cenu a varianty ověřte na objednávkové stránce.|Jazyk',
  hu: 'Kezdőlap|Katalógus|Kategóriák|Gyakori kérdések|Regisztráció|Találd meg a következő kedvenced.|Böngészd a CNFansSP katalógusát, nézd meg a képeket, és nyisd meg a termékeket a VigorBuyban.|Keresés|Cipők, mezek vagy kiegészítők|Kiemelt termék|Részletek|Megnyitás a VigorBuyban|Legújabb termékek|Összes termék|Forráskatalógus|Eredeti hirdetés|Feltüntetett ár|Hogyan találok terméket?|Hogyan nyitok meg terméket a VigorBuyban?|Honnan származnak a hirdetések?|A nevek, képek és árak a CNFansSP-ről származnak. Ellenőrizd az aktuális árat és a változatokat a rendelési oldalon.|Nyelv',
  tr: 'Ana sayfa|Katalog|Kategoriler|Sık sorulan sorular|Kaydol|Yeni favorini keşfet.|CNFansSP kataloğuna göz at, ürün fotoğraflarını incele ve VigorBuy’da aç.|Ara|Ayakkabı, forma veya aksesuar|Öne çıkan ürün|Detayları gör|VigorBuy’da aç|Son eklenen ürünler|Tüm ürünler|Kaynak katalog|Orijinal ilan|Listelenen fiyat|Bir ürünü nasıl bulurum?|Bir ürünü VigorBuy’da nasıl açarım?|İlanlar nereden geliyor?|Adlar, görseller ve fiyatlar CNFansSP’den alınır. Güncel fiyatı ve seçenekleri sipariş sayfasından kontrol et.|Dil',
  ja: 'ホーム|商品一覧|カテゴリー|よくある質問|新規登録|次のお気に入りを見つけよう。|CNFansSPの商品一覧で写真を確認し、気になる商品をVigorBuyで開けます。|検索|靴、ユニフォーム、アクセサリーなど|注目商品|詳細を見る|VigorBuyで開く|新着商品|すべての商品|参照カタログ|販売元の商品ページ|掲載価格|商品を探すには？|VigorBuyで商品を開くには？|商品情報はどこから取得していますか？|商品名、画像、掲載価格はCNFansSPから取得しています。最新の価格と選択肢は注文ページで確認してください。|言語',
  ko: '홈|상품 목록|카테고리|자주 묻는 질문|가입|다음으로 마음에 드는 상품을 찾아보세요.|CNFansSP 목록에서 사진을 확인하고 마음에 드는 상품을 VigorBuy에서 열 수 있습니다.|검색|신발, 유니폼 또는 액세서리|추천 상품|상세 보기|VigorBuy에서 열기|최신 상품|모든 상품|원본 카탈로그|판매자 상품 페이지|표시 가격|상품은 어떻게 찾나요?|VigorBuy에서 상품을 어떻게 열 수 있나요?|상품 정보는 어디에서 가져오나요?|상품명, 이미지 및 가격은 CNFansSP에서 가져옵니다. 현재 가격과 옵션은 주문 페이지에서 확인하세요.|언어',
  id: 'Beranda|Katalog|Kategori|Tanya jawab|Daftar|Temukan pilihan favorit berikutnya.|Jelajahi katalog CNFansSP, lihat foto produk, dan buka pilihan Anda di VigorBuy.|Cari|Sepatu, jersi, atau aksesori|Produk unggulan|Lihat detail|Buka di VigorBuy|Produk terbaru|Semua produk|Katalog sumber|Tautan penjual asli|Harga tercantum|Bagaimana cara mencari produk?|Bagaimana cara membuka produk di VigorBuy?|Dari mana daftar produk berasal?|Nama, gambar, dan harga berasal dari CNFansSP. Periksa harga dan opsi terbaru di halaman pemesanan.|Bahasa',
  vi: 'Trang chủ|Danh mục|Phân loại|Câu hỏi thường gặp|Đăng ký|Tìm món đồ yêu thích tiếp theo.|Duyệt danh mục CNFansSP, xem ảnh sản phẩm và mở món đồ bạn chọn trong VigorBuy.|Tìm kiếm|Giày, áo đấu hoặc phụ kiện|Sản phẩm nổi bật|Xem chi tiết|Mở trong VigorBuy|Sản phẩm mới nhất|Tất cả sản phẩm|Danh mục nguồn|Trang gốc của người bán|Giá niêm yết|Làm thế nào để tìm sản phẩm?|Làm thế nào để mở sản phẩm trong VigorBuy?|Thông tin sản phẩm đến từ đâu?|Tên, hình ảnh và giá lấy từ CNFansSP. Hãy kiểm tra giá hiện tại và các tùy chọn trên trang đặt hàng.|Ngôn ngữ',
  th: 'หน้าหลัก|แค็ตตาล็อก|หมวดหมู่|คำถามที่พบบ่อย|สมัครสมาชิก|ค้นหาสินค้าชิ้นโปรดชิ้นต่อไป|ดูรายการและรูปสินค้าจาก CNFansSP แล้วเปิดสินค้าที่สนใจใน VigorBuy|ค้นหา|รองเท้า เสื้อกีฬา หรือเครื่องประดับ|สินค้าแนะนำ|ดูรายละเอียด|เปิดใน VigorBuy|สินค้าล่าสุด|สินค้าทั้งหมด|แค็ตตาล็อกต้นทาง|ลิงก์ร้านค้าต้นทาง|ราคาที่แสดง|จะค้นหาสินค้าได้อย่างไร?|จะเปิดสินค้าใน VigorBuy ได้อย่างไร?|ข้อมูลสินค้ามาจากไหน?|ชื่อ รูปภาพ และราคามาจาก CNFansSP โปรดตรวจสอบราคาและตัวเลือกปัจจุบันในหน้าสั่งซื้อ|ภาษา',
};

export const copy = Object.fromEntries(Object.entries(translations).map(([locale, row]) => {
  const values = row.split('|');
  if (values.length !== phrases.length) throw new Error('Incomplete UI translation: ' + locale);
  return [locale, Object.fromEntries(phrases.map((phrase, index) => [phrase, values[index]]))];
}));

const categoryNames = {
  en: 'Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Jerseys|Electronics|Other',
  'zh-CN': '鞋子|连帽衫与毛衣|T 恤|夹克|长裤与短裤|帽子|配饰|球衣|电子产品|其他',
  de: 'Schuhe|Hoodies & Pullover|T-Shirts|Jacken|Hosen & Shorts|Kopfbedeckungen|Accessoires|Trikots|Elektronik|Sonstiges',
  es: 'Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Electrónica|Otros',
  fr: 'Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Casquettes et chapeaux|Accessoires|Maillots|Électronique|Autres',
  it: 'Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Cappelli|Accessori|Maglie sportive|Elettronica|Altro',
  pt: 'Calçado|Sweatshirts e camisolas|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios|Camisolas de jogo|Eletrónica|Outros',
  nl: 'Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Sportshirts|Elektronica|Overig',
  pl: 'Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Elektronika|Inne',
  ro: 'Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri sportive|Electronice|Altele',
  sv: 'Skor|Huvtröjor och tröjor|T-shirtar|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Elektronik|Övrigt',
  da: 'Sko|Hættetrøjer og sweatre|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Spillertrøjer|Elektronik|Andet',
  nb: 'Sko|Hettegensere og gensere|T-skjorter|Jakker|Bukser og shorts|Hodeplagg|Tilbehør|Drakter|Elektronikk|Annet',
  fi: 'Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Elektroniikka|Muut',
  cs: 'Boty|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Elektronika|Ostatní',
  hu: 'Cipők|Kapucnis pulóverek és felsők|Pólók|Kabátok|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Mezek|Elektronika|Egyéb',
  tr: 'Ayakkabı|Kapüşonlular ve kazaklar|Tişörtler|Ceketler|Pantolon ve şortlar|Şapkalar|Aksesuarlar|Formalar|Elektronik|Diğer',
  ja: '靴|パーカー・セーター|Tシャツ|ジャケット|パンツ・ショートパンツ|帽子|アクセサリー|ユニフォーム|電子機器|その他',
  ko: '신발|후드와 스웨터|티셔츠|재킷|바지와 반바지|모자|액세서리|유니폼|전자제품|기타',
  id: 'Sepatu|Hoodie dan sweter|Kaos|Jaket|Celana panjang dan pendek|Topi|Aksesori|Jersi|Elektronik|Lainnya',
  vi: 'Giày|Áo hoodie và áo len|Áo thun|Áo khoác|Quần dài và quần ngắn|Mũ|Phụ kiện|Áo đấu|Đồ điện tử|Khác',
  th: 'รองเท้า|เสื้อฮู้ดและเสื้อสเวตเตอร์|เสื้อยืด|เสื้อแจ็กเก็ต|กางเกงขายาวและขาสั้น|หมวก|เครื่องประดับ|เสื้อกีฬา|อุปกรณ์อิเล็กทรอนิกส์|อื่น ๆ',
};
const categorySlugs = ['/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/Jersey/','/electronics/','/other-stuff/'];
export function categoryName(locale, href, fallback) {
  return categoryNames[locale].split('|')[categorySlugs.indexOf(new URL(href).pathname)] ?? fallback;
}

const catalogLabels = {
  en: 'VigorBuy Spreadsheet|Weidian|Hoodie|Socks',
  'zh-CN': 'VigorBuy 商品目录|微店|连帽衫|袜子',
  de: 'VigorBuy-Produktkatalog|Weidian|Kapuzenpullover|Socken',
  es: 'Catálogo de VigorBuy|Weidian|Sudadera con capucha|Calcetines',
  fr: 'Catalogue VigorBuy|Weidian|Sweat à capuche|Chaussettes',
  it: 'Catalogo VigorBuy|Weidian|Felpa con cappuccio|Calzini',
  pt: 'Catálogo VigorBuy|Weidian|Sweatshirt com capuz|Meias',
  nl: 'VigorBuy-catalogus|Weidian|Hoodie|Sokken',
  pl: 'Katalog VigorBuy|Weidian|Bluza z kapturem|Skarpetki',
  ro: 'Catalogul VigorBuy|Weidian|Hanorac|Șosete',
  sv: 'VigorBuy-katalog|Weidian|Huvtröja|Strumpor',
  da: 'VigorBuy-katalog|Weidian|Hættetrøje|Strømper',
  nb: 'VigorBuy-katalog|Weidian|Hettegenser|Sokker',
  fi: 'VigorBuy-tuoteluettelo|Weidian|Huppari|Sukat',
  cs: 'Katalog VigorBuy|Weidian|Mikina s kapucí|Ponožky',
  hu: 'VigorBuy-termékkatalógus|Weidian|Kapucnis pulóver|Zoknik',
  tr: 'VigorBuy ürün kataloğu|Weidian|Kapüşonlu üst|Çorap',
  ja: 'VigorBuy 商品カタログ|微店|パーカー|靴下',
  ko: 'VigorBuy 상품 목록|웨이뎬|후드티|양말',
  id: 'Katalog VigorBuy|Weidian|Hoodie|Kaus kaki',
  vi: 'Danh mục VigorBuy|Weidian|Áo hoodie|Tất',
  th: 'แค็ตตาล็อก VigorBuy|เวยเตี้ยน|เสื้อฮู้ด|ถุงเท้า',
};
for (const [locale, row] of Object.entries(catalogLabels)) {
  const [siteName, weidian, hoodie, socks] = row.split('|');
  Object.assign(copy[locale], { siteName, weidian, hoodie, socks });
}

const categoriesByProductPrefix = {
  shoe: 0, shoes: 0, sneakers: 0,
  sweatshirt: 1, sweaters: 1,
  't-shirt': 2, 't-shirts': 2,
  jacket: 3, jackets: 3,
  pants: 4, shorts: 4, 'pants/shorts': 4,
  headwear: 5, accessories: 6, jersey: 7, jerseys: 7, electronics: 8, 'other stuff': 9,
};

export function productName(locale, original) {
  if (locale === 'en') return original;
  const match = /^(.+?)(\s*-\s*\d+)$/u.exec(original);
  if (!match) return original;
  const [, prefix, suffix] = match;
  const key = prefix.toLowerCase();
  const productType = key === 'hoodie' || key === 'hoodies'
    ? copy[locale].hoodie
    : key === 'socks' || key === 'socsks'
      ? copy[locale].socks
      : categoryNames[locale].split('|')[categoriesByProductPrefix[key]];
  return productType ? productType + suffix : original;
}
