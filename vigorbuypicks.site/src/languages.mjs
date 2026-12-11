const keys = 'catalog categories latest register title intro search placeholder details buy all source sample shoes hoodies tees jackets pants hats accessories'.split(' ');

const rows = {
en: 'Catalog|Categories|Latest finds|Register|Find your next pick.|Browse the CNFansSP catalog and open seller listings through VigorBuy.|Search|Search shoes, jerseys and more|View details|Buy on VigorBuy|View all products|Product data from CNFansSP|Featured product|Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Headwear|Accessories',
'zh-CN': '商品目录|分类|最新商品|注册|找到你的下一件好物|浏览 CNFansSP 商品目录，通过 VigorBuy 打开微店商品。|搜索|搜索鞋子、球衣等|查看详情|在 VigorBuy 购买|查看全部商品|商品数据来自 CNFansSP|精选商品|鞋子|连帽衫和毛衣|T 恤|夹克|长裤和短裤|帽子|配饰',
de: 'Katalog|Kategorien|Neueste Funde|Registrieren|Finde dein nächstes Lieblingsstück.|Stöbere im CNFansSP-Katalog und öffne Angebote über VigorBuy.|Suchen|Schuhe, Trikots und mehr suchen|Details ansehen|Bei VigorBuy kaufen|Alle Produkte ansehen|Produktdaten von CNFansSP|Ausgewähltes Produkt|Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires',
es: 'Catálogo|Categorías|Últimos hallazgos|Registrarse|Encuentra tu próxima compra.|Explora el catálogo de CNFansSP y abre los anuncios con VigorBuy.|Buscar|Busca calzado, camisetas deportivas y más|Ver detalles|Comprar en VigorBuy|Ver todos los productos|Datos de CNFansSP|Producto destacado|Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorros y sombreros|Accesorios',
fr: 'Catalogue|Catégories|Dernières trouvailles|S’inscrire|Trouvez votre prochaine trouvaille.|Explorez le catalogue CNFansSP et ouvrez les annonces via VigorBuy.|Rechercher|Chaussures, maillots et plus|Voir les détails|Acheter sur VigorBuy|Voir tous les produits|Données produits de CNFansSP|Produit à la une|Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires',
it: 'Catalogo|Categorie|Ultimi arrivi|Registrati|Trova il tuo prossimo acquisto.|Sfoglia il catalogo CNFansSP e apri le inserzioni tramite VigorBuy.|Cerca|Cerca scarpe, maglie e altro|Vedi dettagli|Acquista su VigorBuy|Vedi tutti i prodotti|Dati dei prodotti da CNFansSP|Prodotto in evidenza|Scarpe|Felpe e maglioni|Magliette|Giacche|Pantaloni e shorts|Cappelli|Accessori',
pt: 'Catálogo|Categorias|Novidades|Criar conta|Encontre a sua próxima compra.|Explore o catálogo da CNFansSP e abra os anúncios através da VigorBuy.|Pesquisar|Pesquise calçado, camisolas e mais|Ver detalhes|Comprar na VigorBuy|Ver todos os produtos|Dados de produtos da CNFansSP|Produto em destaque|Calçado|Sweatshirts e camisolas|T-shirts|Casacos|Calças e calções|Chapéus e bonés|Acessórios',
nl: 'Catalogus|Categorieën|Nieuwste vondsten|Registreren|Vind je volgende favoriet.|Blader door de CNFansSP-catalogus en open aanbiedingen via VigorBuy.|Zoeken|Zoek schoenen, sportshirts en meer|Bekijk details|Koop via VigorBuy|Bekijk alle producten|Productgegevens van CNFansSP|Uitgelicht product|Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires',
pl: 'Katalog|Kategorie|Najnowsze znaleziska|Zarejestruj się|Znajdź coś dla siebie.|Przeglądaj katalog CNFansSP i otwieraj oferty przez VigorBuy.|Szukaj|Szukaj butów, koszulek sportowych i innych|Zobacz szczegóły|Kup przez VigorBuy|Zobacz wszystkie produkty|Dane produktów z CNFansSP|Polecany produkt|Buty|Bluzy i swetry|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria',
sv: 'Katalog|Kategorier|Senaste fynden|Registrera dig|Hitta ditt nästa fynd.|Bläddra i CNFansSP:s katalog och öppna annonser via VigorBuy.|Sök|Sök skor, matchtröjor och mer|Visa detaljer|Köp via VigorBuy|Visa alla produkter|Produktdata från CNFansSP|Utvald produkt|Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer',
da: 'Katalog|Kategorier|Seneste fund|Opret konto|Find dit næste fund.|Gennemse CNFansSP-kataloget og åbn annoncer via VigorBuy.|Søg|Søg efter sko, trøjer og mere|Se detaljer|Køb via VigorBuy|Se alle produkter|Produktdata fra CNFansSP|Udvalgt produkt|Sko|Hættetrøjer og strik|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør',
fi: 'Tuoteluettelo|Kategoriat|Uusimmat löydöt|Rekisteröidy|Tee seuraava löytösi.|Selaa CNFansSP:n tuoteluetteloa ja avaa myynti-ilmoitukset VigorBuyn kautta.|Hae|Hae kenkiä, pelipaitoja ja muita tuotteita|Katso tiedot|Osta VigorBuyn kautta|Näytä kaikki tuotteet|Tuotetiedot CNFansSP:ltä|Poiminta|Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet',
el: 'Κατάλογος|Κατηγορίες|Νεότερα ευρήματα|Εγγραφή|Βρείτε το επόμενο αγαπημένο σας προϊόν.|Δείτε τον κατάλογο του CNFansSP και ανοίξτε αγγελίες μέσω του VigorBuy.|Αναζήτηση|Αναζητήστε παπούτσια, φανέλες και άλλα|Δείτε λεπτομέρειες|Αγορά μέσω VigorBuy|Δείτε όλα τα προϊόντα|Δεδομένα προϊόντων από το CNFansSP|Επιλεγμένο προϊόν|Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ',
ro: 'Catalog|Categorii|Cele mai noi produse|Înregistrare|Găsește următorul tău favorit.|Răsfoiește catalogul CNFansSP și deschide ofertele prin VigorBuy.|Caută|Caută pantofi, echipamente sportive și altele|Vezi detalii|Cumpără prin VigorBuy|Vezi toate produsele|Date despre produse de la CNFansSP|Produs recomandat|Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și pantaloni scurți|Pălării și șepci|Accesorii',
cs: 'Katalog|Kategorie|Nejnovější úlovky|Registrace|Najděte svůj další oblíbený kousek.|Procházejte katalog CNFansSP a otevírejte nabídky přes VigorBuy.|Hledat|Hledejte boty, dresy a další|Zobrazit podrobnosti|Koupit přes VigorBuy|Zobrazit všechny produkty|Údaje o produktech z CNFansSP|Vybraný produkt|Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky',
hu: 'Katalógus|Kategóriák|Legújabb találatok|Regisztráció|Találd meg a következő kedvenced.|Böngéssz a CNFansSP katalógusában, és nyisd meg a hirdetéseket a VigorBuyon.|Keresés|Keresés cipőkre, mezekre és egyebekre|Részletek|Vásárlás a VigorBuyon|Összes termék|Termékadatok a CNFansSP-től|Kiemelt termék|Cipők|Kapucnis felsők és pulóverek|Pólók|Kabátok|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők',
sk: 'Katalóg|Kategórie|Najnovšie úlovky|Registrácia|Objavte svoj ďalší obľúbený kúsok.|Prezerajte si katalóg CNFansSP a otvárajte ponuky cez VigorBuy.|Hľadať|Hľadajte obuv, dresy a ďalšie|Zobraziť podrobnosti|Kúpiť cez VigorBuy|Zobraziť všetky produkty|Údaje o produktoch z CNFansSP|Vybraný produkt|Obuv|Mikiny a svetre|Tričká|Bundy|Nohavice a šortky|Pokrývky hlavy|Doplnky',
hr: 'Katalog|Kategorije|Najnoviji proizvodi|Registracija|Pronađite svoj sljedeći favorit.|Pregledajte katalog CNFansSP i otvorite oglase putem VigorBuya.|Pretraži|Pretražite obuću, dresove i ostalo|Pogledaj detalje|Kupi putem VigorBuya|Pogledaj sve proizvode|Podaci o proizvodima s CNFansSP-a|Istaknuti proizvod|Obuća|Majice s kapuljačom i puloveri|Majice|Jakne|Hlače i kratke hlače|Pokrivala za glavu|Dodaci',
bg: 'Каталог|Категории|Най-нови предложения|Регистрация|Открийте следващата си находка.|Разгледайте каталога на CNFansSP и отворете обявите чрез VigorBuy.|Търсене|Търсете обувки, екипи и още|Вижте подробности|Купете чрез VigorBuy|Вижте всички продукти|Данни за продуктите от CNFansSP|Избран продукт|Обувки|Суитшърти и пуловери|Тениски|Якета|Панталони и шорти|Шапки|Аксесоари',
tr: 'Katalog|Kategoriler|Yeni ürünler|Kayıt ol|Bir sonraki favorini bul.|CNFansSP kataloğuna göz at ve ilanları VigorBuy üzerinden aç.|Ara|Ayakkabı, forma ve daha fazlasını ara|Ayrıntıları gör|VigorBuy üzerinden satın al|Tüm ürünleri gör|Ürün verileri CNFansSP’den|Öne çıkan ürün|Ayakkabılar|Kapüşonlular ve kazaklar|Tişörtler|Ceketler|Pantolonlar ve şortlar|Şapkalar|Aksesuarlar',
ja: '商品一覧|カテゴリー|新着商品|登録|次のお気に入りを見つけよう|CNFansSP の商品を閲覧し、VigorBuy で出品ページを開けます。|検索|靴やユニフォームなどを検索|詳細を見る|VigorBuy で購入|すべての商品を見る|商品データ提供元 CNFansSP|注目商品|靴|パーカーとセーター|Tシャツ|ジャケット|パンツとショートパンツ|帽子|アクセサリー',
ko: '상품 목록|카테고리|최신 상품|가입|다음에 살 상품을 찾아보세요|CNFansSP 상품 목록을 둘러보고 VigorBuy에서 판매 페이지를 열어보세요.|검색|신발, 유니폼 등을 검색|상세 보기|VigorBuy에서 구매|모든 상품 보기|상품 데이터 제공 CNFansSP|추천 상품|신발|후드티와 스웨터|티셔츠|재킷|바지와 반바지|모자|액세서리',
};

export const messages = Object.fromEntries(Object.entries(rows).map(([locale, row]) => {
  const labels = row.split('|');
  if (labels.length !== keys.length) throw new Error(`Incomplete translation: ${locale}`);
  return [locale, Object.fromEntries(keys.map((key, index) => [key, labels[index]]))];
}));

export const languages = Object.keys(rows).map(code => [
  code, new Intl.DisplayNames([code], { type: 'language' }).of(code),
]);

// Short interface labels and the localized name of the jerseys in the CNFansSP feed.
const additionalLabels = {
  en: ['Jersey', 'FAQ', 'Source'],
  'zh-CN': ['球衣', '常见问题', '来源'],
  de: ['Trikot', 'Häufige Fragen', 'Quelle'],
  es: ['Camiseta deportiva', 'Preguntas frecuentes', 'Fuente'],
  fr: ['Maillot', 'Questions fréquentes', 'Source'],
  it: ['Maglia sportiva', 'Domande frequenti', 'Fonte'],
  pt: ['Camisola desportiva', 'Perguntas frequentes', 'Fonte'],
  nl: ['Sportshirt', 'Veelgestelde vragen', 'Bron'],
  pl: ['Koszulka sportowa', 'Częste pytania', 'Źródło'],
  sv: ['Matchtröja', 'Vanliga frågor', 'Källa'],
  da: ['Spillertrøje', 'Ofte stillede spørgsmål', 'Kilde'],
  fi: ['Pelipaita', 'Usein kysyttyä', 'Lähde'],
  el: ['Αθλητική φανέλα', 'Συχνές ερωτήσεις', 'Πηγή'],
  ro: ['Tricou sportiv', 'Întrebări frecvente', 'Sursă'],
  cs: ['Dres', 'Časté dotazy', 'Zdroj'],
  hu: ['Mez', 'Gyakori kérdések', 'Forrás'],
  sk: ['Dres', 'Časté otázky', 'Zdroj'],
  hr: ['Dres', 'Česta pitanja', 'Izvor'],
  bg: ['Спортна фланелка', 'Чести въпроси', 'Източник'],
  tr: ['Forma', 'Sık sorulan sorular', 'Kaynak'],
  ja: ['ユニフォーム', 'よくある質問', '出典'],
  ko: ['유니폼', '자주 묻는 질문', '출처'],
};

for (const [code] of languages) {
  const [jersey, faqNav, referenceLabel] = additionalLabels[code];
  Object.assign(messages[code], { jersey, faqNav, referenceLabel });
}

export function localizedProductName(name, copy) {
  return name.replace(/^Jersey-(\d+)$/i, (_, number) => `${copy.jersey}-${number}`);
}
