const labels = ['catalog','categories','register','title','intro','placeholder','search','listing','details','buy','all','loading','unavailable','source','shoe','hoodie','shirt','jacket','pants','accessory','jersey','electronics'];
const languages = {
  en: ['English','Catalog|Categories|Register|Find products for CSSBuy|Browse CNFansSP and open the original listing before ordering.|Search by name or ID|Search|Sample listing|View details|Open CSSBuy|View all|Loading from CNFansSP…|CNFansSP could not load the catalog. Try opening it directly.|Product source|Shoes|Hoodies|T-shirts|Jackets|Pants and shorts|Accessories|Jerseys|Electronics'],
  'zh-CN': ['简体中文','商品目录|分类|注册|在 CSSBuy 找商品|浏览 CNFansSP，下单前查看原商品详情。|按名称或商品 ID 搜索|搜索|样例商品|查看详情|打开 CSSBuy|查看全部|正在读取 CNFansSP…|暂时无法读取 CNFansSP 商品目录，可直接打开主站查看。|商品来源|鞋类|卫衣|T 恤|夹克|裤子和短裤|配饰|球衣|电子产品'],
  es: ['Español','Catálogo|Categorías|Registrarse|Encuentra productos para CSSBuy|Explora CNFansSP y abre la ficha original antes de comprar.|Busca por nombre o ID|Buscar|Producto de ejemplo|Ver detalles|Abrir CSSBuy|Ver todos|Cargando desde CNFansSP…|No se pudo cargar el catálogo. Ábrelo en CNFansSP.|Origen|Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Accesorios|Camisetas deportivas|Electrónica'],
  fr: ['Français','Catalogue|Catégories|Inscription|Trouvez des produits pour CSSBuy|Parcourez CNFansSP et ouvrez la fiche d’origine avant de commander.|Rechercher par nom ou ID|Rechercher|Produit exemple|Voir la fiche|Ouvrir CSSBuy|Tout voir|Chargement depuis CNFansSP…|Catalogue indisponible. Ouvrez directement CNFansSP.|Source|Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Accessoires|Maillots|Électronique'],
  de: ['Deutsch','Katalog|Kategorien|Registrieren|Produkte für CSSBuy finden|Durchsuche CNFansSP und öffne das Originalangebot vor der Bestellung.|Nach Name oder ID suchen|Suchen|Beispielprodukt|Details ansehen|CSSBuy öffnen|Alle ansehen|Wird von CNFansSP geladen…|Der Katalog ist nicht verfügbar. Öffne CNFansSP direkt.|Produktquelle|Schuhe|Hoodies|T-Shirts|Jacken|Hosen und Shorts|Accessoires|Trikots|Elektronik'],
  it: ['Italiano','Catalogo|Categorie|Registrati|Trova prodotti per CSSBuy|Sfoglia CNFansSP e apri la scheda originale prima di ordinare.|Cerca per nome o ID|Cerca|Prodotto di esempio|Vedi dettagli|Apri CSSBuy|Vedi tutti|Caricamento da CNFansSP…|Catalogo non disponibile. Apri CNFansSP direttamente.|Fonte|Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Accessori|Maglie sportive|Elettronica'],
  pt: ['Português','Catálogo|Categorias|Criar conta|Encontre produtos para CSSBuy|Explore o CNFansSP e abra a página original antes de encomendar.|Pesquise por nome ou ID|Pesquisar|Produto de exemplo|Ver detalhes|Abrir CSSBuy|Ver todos|A carregar do CNFansSP…|Catálogo indisponível. Abra o CNFansSP diretamente.|Origem|Calçado|Camisolas com capuz|T-shirts|Casacos|Calças e calções|Acessórios|Camisolas desportivas|Eletrónica'],
  pl: ['Polski','Katalog|Kategorie|Zarejestruj się|Znajdź produkty dla CSSBuy|Przeglądaj CNFansSP i otwórz oryginalną ofertę przed zamówieniem.|Szukaj po nazwie lub ID|Szukaj|Przykładowy produkt|Zobacz szczegóły|Otwórz CSSBuy|Pokaż wszystko|Ładowanie z CNFansSP…|Katalog niedostępny. Otwórz CNFansSP bezpośrednio.|Źródło|Buty|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Akcesoria|Koszulki sportowe|Elektronika'],
  nl: ['Nederlands','Catalogus|Categorieën|Registreren|Vind producten voor CSSBuy|Bekijk CNFansSP en open de oorspronkelijke aanbieding vóór je bestelt.|Zoek op naam of ID|Zoeken|Voorbeeldproduct|Details bekijken|CSSBuy openen|Alles bekijken|Laden vanaf CNFansSP…|Catalogus niet beschikbaar. Open CNFansSP rechtstreeks.|Bron|Schoenen|Hoodies|T-shirts|Jassen|Broeken en shorts|Accessoires|Sportshirts|Elektronica'],
  sv: ['Svenska','Katalog|Kategorier|Registrera dig|Hitta produkter för CSSBuy|Bläddra på CNFansSP och öppna originalannonsen innan du beställer.|Sök på namn eller ID|Sök|Exempelprodukt|Visa detaljer|Öppna CSSBuy|Visa alla|Läser in från CNFansSP…|Katalogen är inte tillgänglig. Öppna CNFansSP direkt.|Källa|Skor|Huvtröjor|T-shirts|Jackor|Byxor och shorts|Accessoarer|Matchtröjor|Elektronik'],
  da: ['Dansk','Katalog|Kategorier|Opret konto|Find produkter til CSSBuy|Se CNFansSP og åbn den originale vare før bestilling.|Søg efter navn eller id|Søg|Eksempelvare|Se detaljer|Åbn CSSBuy|Se alle|Indlæser fra CNFansSP…|Kataloget er utilgængeligt. Åbn CNFansSP direkte.|Kilde|Sko|Hættetrøjer|T-shirts|Jakker|Bukser og shorts|Tilbehør|Sportstrøjer|Elektronik'],
  fi: ['Suomi','Tuoteluettelo|Kategoriat|Rekisteröidy|Etsi tuotteita CSSBuyta varten|Selaa CNFansSP:tä ja avaa alkuperäinen ilmoitus ennen tilaamista.|Hae nimellä tai tunnuksella|Hae|Esimerkkituote|Katso tiedot|Avaa CSSBuy|Näytä kaikki|Ladataan CNFansSP:stä…|Luettelo ei ole saatavilla. Avaa CNFansSP suoraan.|Lähde|Kengät|Hupparit|T-paidat|Takit|Housut ja shortsit|Asusteet|Pelipaidat|Elektroniikka'],
  ro: ['Română','Catalog|Categorii|Înregistrare|Găsește produse pentru CSSBuy|Explorează CNFansSP și deschide oferta originală înainte să comanzi.|Caută după nume sau ID|Caută|Produs exemplu|Vezi detalii|Deschide CSSBuy|Vezi toate|Se încarcă din CNFansSP…|Catalog indisponibil. Deschide direct CNFansSP.|Sursă|Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Accesorii|Tricouri sport|Electronice'],
  cs: ['Čeština','Katalog|Kategorie|Registrace|Najděte produkty pro CSSBuy|Prohlédněte si CNFansSP a před objednáním otevřete původní nabídku.|Hledat podle názvu nebo ID|Hledat|Ukázkový produkt|Zobrazit podrobnosti|Otevřít CSSBuy|Zobrazit vše|Načítání z CNFansSP…|Katalog není dostupný. Otevřete přímo CNFansSP.|Zdroj|Boty|Mikiny|Trička|Bundy|Kalhoty a šortky|Doplňky|Dresy|Elektronika'],
  hu: ['Magyar','Katalógus|Kategóriák|Regisztráció|Keress termékeket a CSSBuyhoz|Böngészd a CNFansSP-t, és rendelés előtt nyisd meg az eredeti ajánlatot.|Keresés név vagy azonosító alapján|Keresés|Példatermék|Részletek|CSSBuy megnyitása|Összes megtekintése|Betöltés a CNFansSP-ről…|A katalógus nem elérhető. Nyisd meg közvetlenül a CNFansSP-t.|Forrás|Cipők|Kapucnis pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Kiegészítők|Mezek|Elektronika'],
  el: ['Ελληνικά','Κατάλογος|Κατηγορίες|Εγγραφή|Βρείτε προϊόντα για το CSSBuy|Περιηγηθείτε στο CNFansSP και ανοίξτε την αρχική καταχώριση πριν παραγγείλετε.|Αναζήτηση με όνομα ή ID|Αναζήτηση|Ενδεικτικό προϊόν|Λεπτομέρειες|Άνοιγμα CSSBuy|Προβολή όλων|Φόρτωση από το CNFansSP…|Ο κατάλογος δεν είναι διαθέσιμος. Ανοίξτε το CNFansSP.|Πηγή|Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Αξεσουάρ|Αθλητικές φανέλες|Ηλεκτρονικά'],
  sk: ['Slovenčina','Katalóg|Kategórie|Registrácia|Nájdite produkty pre CSSBuy|Prehliadajte CNFansSP a pred objednávkou otvorte pôvodnú ponuku.|Hľadať podľa názvu alebo ID|Hľadať|Ukážkový produkt|Zobraziť podrobnosti|Otvoriť CSSBuy|Zobraziť všetko|Načítava sa z CNFansSP…|Katalóg nie je dostupný. Otvorte priamo CNFansSP.|Zdroj|Obuv|Mikiny|Tričká|Bundy|Nohavice a šortky|Doplnky|Dresy|Elektronika'],
  hr: ['Hrvatski','Katalog|Kategorije|Registracija|Pronađite proizvode za CSSBuy|Pregledajte CNFansSP i otvorite izvorni oglas prije narudžbe.|Pretraži po nazivu ili ID-u|Traži|Primjer proizvoda|Pogledaj detalje|Otvori CSSBuy|Pogledaj sve|Učitavanje s CNFansSP-a…|Katalog nije dostupan. Otvorite CNFansSP izravno.|Izvor|Obuća|Majice s kapuljačom|Majice|Jakne|Hlače i kratke hlače|Dodaci|Dresovi|Elektronika'],
  ja: ['日本語','商品一覧|カテゴリー|登録|CSSBuy 向けの商品を探す|CNFansSP を見て、注文前に元の商品ページを確認できます。|商品名または ID で検索|検索|サンプル商品|詳細を見る|CSSBuy を開く|すべて見る|CNFansSP から読み込み中…|商品一覧を読み込めません。CNFansSP を直接開いてください。|商品データの出典|シューズ|パーカー|Tシャツ|ジャケット|パンツ・ショーツ|アクセサリー|ユニフォーム|電子機器'],
  ko: ['한국어','상품 목록|카테고리|가입|CSSBuy에서 구매할 상품 찾기|CNFansSP에서 상품을 둘러보고 주문 전에 원본 페이지를 확인하세요.|상품명 또는 ID로 검색|검색|예시 상품|상세 보기|CSSBuy 열기|전체 보기|CNFansSP에서 불러오는 중…|목록을 불러올 수 없습니다. CNFansSP를 직접 열어 보세요.|상품 출처|신발|후드티|티셔츠|재킷|바지 및 반바지|액세서리|유니폼|전자제품'],
  tr: ['Türkçe','Katalog|Kategoriler|Kayıt ol|CSSBuy için ürün bul|CNFansSP kataloğuna göz at ve siparişten önce orijinal ilanı aç.|Ada veya ürün kimliğine göre ara|Ara|Örnek ürün|Ayrıntıları göster|CSSBuy’u aç|Tümünü göster|CNFansSP’den yükleniyor…|Katalog yüklenemedi. CNFansSP’yi doğrudan aç.|Kaynak|Ayakkabı|Kapüşonlu üstler|Tişörtler|Ceketler|Pantolon ve şort|Aksesuarlar|Formalar|Elektronik'],
  vi: ['Tiếng Việt','Danh mục|Phân loại|Đăng ký|Tìm sản phẩm cho CSSBuy|Duyệt CNFansSP và mở trang gốc trước khi đặt hàng.|Tìm theo tên hoặc mã sản phẩm|Tìm kiếm|Sản phẩm mẫu|Xem chi tiết|Mở CSSBuy|Xem tất cả|Đang tải từ CNFansSP…|Không tải được danh mục. Hãy mở trực tiếp CNFansSP.|Nguồn sản phẩm|Giày|Áo hoodie|Áo thun|Áo khoác|Quần dài và quần short|Phụ kiện|Áo thể thao|Đồ điện tử']
};
const guideLabels = ['Buying guides','购物指南','Guías de compra','Guides d’achat','Kaufratgeber','Guide all’acquisto','Guias de compra','Poradniki zakupowe','Koopgidsen','Köpguider','Købsguides','Osto-oppaat','Ghiduri de cumpărare','Nákupní průvodci','Vásárlási útmutatók','Οδηγοί αγοράς','Nákupné príručky','Vodiči za kupnju','購入ガイド','구매 가이드','Alışveriş rehberleri','Hướng dẫn mua hàng'];
const referenceLabels = ['References','参考资料','Fuentes','Sources','Quellen','Fonti','Fontes','Źródła','Bronnen','Källor','Kilder','Lähteet','Surse','Zdroje','Források','Πηγές','Zdroje','Izvori','参考資料','출처','Kaynaklar','Nguồn'];
const faqLabels = ['FAQ','常见问题','Preguntas frecuentes','FAQ','Häufige Fragen','Domande frequenti','Perguntas frequentes','Najczęstsze pytania','Veelgestelde vragen','Vanliga frågor','Ofte stillede spørgsmål','Usein kysytyt kysymykset','Întrebări frecvente','Časté dotazy','Gyakori kérdések','Συχνές ερωτήσεις','Časté otázky','Česta pitanja','よくある質問','자주 묻는 질문','Sık sorulan sorular','Câu hỏi thường gặp'];
const extraLabels = [
'Home|Headwear|Other items|Previous|Next|Independent shopping guide',
'首页|帽子|其他商品|上一页|下一页|独立购物指南',
'Inicio|Sombreros|Otros artículos|Anterior|Siguiente|Guía de compra independiente',
'Accueil|Couvre-chefs|Autres articles|Précédent|Suivant|Guide d’achat indépendant',
'Startseite|Kopfbedeckungen|Sonstige Artikel|Zurück|Weiter|Unabhängiger Kaufratgeber',
'Home|Copricapi|Altri articoli|Precedente|Successivo|Guida all’acquisto indipendente',
'Início|Chapéus|Outros artigos|Anterior|Seguinte|Guia de compra independente',
'Strona główna|Nakrycia głowy|Inne artykuły|Poprzednia|Następna|Niezależny poradnik zakupowy',
'Home|Hoofddeksels|Andere artikelen|Vorige|Volgende|Onafhankelijke koopgids',
'Hem|Huvudbonader|Övriga artiklar|Föregående|Nästa|Oberoende köpguide',
'Forside|Hovedbeklædning|Andre varer|Forrige|Næste|Uafhængig købsguide',
'Etusivu|Päähineet|Muut tuotteet|Edellinen|Seuraava|Riippumaton osto-opas',
'Acasă|Articole pentru cap|Alte produse|Anterior|Următor|Ghid de cumpărare independent',
'Domů|Pokrývky hlavy|Ostatní zboží|Předchozí|Další|Nezávislý nákupní průvodce',
'Kezdőlap|Fejfedők|Egyéb termékek|Előző|Következő|Független vásárlási útmutató',
'Αρχική|Καπέλα|Άλλα είδη|Προηγούμενο|Επόμενο|Ανεξάρτητος οδηγός αγοράς',
'Domov|Pokrývky hlavy|Ostatný tovar|Predchádzajúca|Ďalšia|Nezávislá nákupná príručka',
'Početna|Pokrivala za glavu|Ostali artikli|Prethodna|Sljedeća|Neovisan vodič za kupnju',
'ホーム|帽子|その他の商品|前へ|次へ|独立した購入ガイド',
'홈|모자|기타 상품|이전|다음|독립 쇼핑 가이드',
'Ana sayfa|Şapkalar|Diğer ürünler|Önceki|Sonraki|Bağımsız alışveriş rehberi',
'Trang chủ|Mũ|Sản phẩm khác|Trước|Sau|Hướng dẫn mua hàng độc lập'
];
const extraKeys=['home','headwear','other','previous','next','independent'];
const refKeys=['CSSBuy Buy For Me','CSSBuy Expert Buy','CSSBuy Ship For Me','CSSBuy Warehouse Inspection','CSSBuy Cost Calculator','Pandaback · CSSBuy Weidian Link Converter'];
const refLabels=[
'Buy For Me|Expert Buy|Ship For Me|Warehouse Inspection|Cost Calculator|Weidian Link Converter',
'代购服务|人工代购|包裹转运|仓库验货|费用计算器|微店链接转换器',
'Compra por encargo|Compra asistida|Reenvío de paquetes|Inspección de almacén|Calculadora de costes|Conversor de enlaces de Weidian',
'Achat pour vous|Achat assisté|Réexpédition de colis|Contrôle en entrepôt|Calculateur de coûts|Convertisseur de liens Weidian',
'Einkaufsservice|Manueller Einkaufsservice|Paketweiterleitung|Lagerprüfung|Kostenrechner|Weidian-Link-Konverter',
'Acquisto per conto tuo|Acquisto assistito|Inoltro pacchi|Controllo in magazzino|Calcolatore dei costi|Convertitore di link Weidian',
'Compra por encomenda|Compra assistida|Reencaminhamento de encomendas|Inspeção no armazém|Calculadora de custos|Conversor de links Weidian',
'Zakupy na zlecenie|Zakupy wspomagane|Przekazywanie paczek|Kontrola w magazynie|Kalkulator kosztów|Konwerter linków Weidian',
'Aankoopservice|Handmatige aankoopservice|Pakket doorsturen|Magazijncontrole|Kostencalculator|Weidian-linkconverter',
'Inköpstjänst|Assisterade inköp|Paketvidarebefordran|Lagerkontroll|Kostnadskalkylator|Weidian-länkomvandlare',
'Indkøbsservice|Assisteret indkøb|Videresendelse af pakker|Lagerkontrol|Omkostningsberegner|Weidian-linkkonverter',
'Ostopalvelu|Avustettu osto|Pakettien välitys|Varastotarkastus|Kustannuslaskuri|Weidian-linkin muunnin',
'Serviciu de cumpărare|Cumpărare asistată|Redirecționare colete|Inspecție în depozit|Calculator de costuri|Convertor de linkuri Weidian',
'Nákupní služba|Asistovaný nákup|Přeposílání zásilek|Kontrola ve skladu|Kalkulačka nákladů|Převodník odkazů Weidian',
'Beszerzési szolgáltatás|Segített vásárlás|Csomagtovábbítás|Raktári ellenőrzés|Költségkalkulátor|Weidian-linkátalakító',
'Υπηρεσία αγοράς|Υποβοηθούμενη αγορά|Προώθηση δεμάτων|Έλεγχος αποθήκης|Υπολογιστής κόστους|Μετατροπέας συνδέσμων Weidian',
'Nákupná služba|Asistovaný nákup|Preposielanie zásielok|Kontrola v sklade|Kalkulačka nákladov|Konvertor odkazov Weidian',
'Usluga kupnje|Potpomognuta kupnja|Prosljeđivanje paketa|Skladišna provjera|Kalkulator troškova|Pretvarač poveznica Weidian',
'購入代行|手動購入代行|荷物転送|倉庫検品|費用計算ツール|微店リンク変換ツール',
'구매 대행|수동 구매 대행|소포 배송 대행|창고 검수|비용 계산기|웨이디엔 링크 변환기',
'Satın alma hizmeti|Destekli satın alma|Paket yönlendirme|Depo kontrolü|Maliyet hesaplayıcı|Weidian bağlantı dönüştürücü',
'Dịch vụ mua hộ|Mua hàng hỗ trợ|Chuyển tiếp kiện hàng|Kiểm tra tại kho|Công cụ tính chi phí|Công cụ chuyển đổi liên kết Weidian'
];
const productTypes={'jersey':'jersey','jerseys':'jersey','shoes':'shoe','shoe':'shoe','sneakers':'shoe','sweatshirts':'sweatshirt','sweatshirt':'sweatshirt','hoodies':'hoodie','hoodie':'hoodie','t-shirts':'shirt','t-shirt':'shirt','jackets':'jacket','jacket':'jacket','pants/shorts':'pants','pants & shorts':'pants','pants':'pants','shorts':'shorts','accessories':'accessory','electronics':'electronics','other stuff':'other','other':'other','headwear':'headwear','hats':'headwear'};
const supplemental = [
'Weidian|Sweatshirts|Shorts|Language',
'微店|圆领卫衣|短裤|语言',
'Weidian|Sudaderas|Pantalones cortos|Idioma',
'Weidian|Sweats|Shorts|Langue',
'Weidian|Sweatshirts|Kurze Hosen|Sprache',
'Weidian|Felpe|Pantaloncini|Lingua',
'Weidian|Camisolas|Calções|Idioma',
'Weidian|Bluzy|Krótkie spodenki|Język',
'Weidian|Sweatshirts|Korte broeken|Taal',
'Weidian|Tröjor|Shorts|Språk',
'Weidian|Sweatshirts|Korte bukser|Sprog',
'Weidian|Collegepaidat|Shortsit|Kieli',
'Weidian|Hanorace fără glugă|Pantaloni scurți|Limbă',
'Weidian|Mikiny|Kraťasy|Jazyk',
'Weidian|Pulóverek|Rövidnadrágok|Nyelv',
'Weidian|Μπλούζες φούτερ|Σορτς|Γλώσσα',
'Weidian|Mikiny|Krátke nohavice|Jazyk',
'Weidian|Majice dugih rukava|Kratke hlače|Jezik',
'微店|スウェット|ショートパンツ|言語',
'웨이디엔|맨투맨|반바지|언어',
'Weidian|Sweatshirtler|Şortlar|Dil',
'Weidian|Áo nỉ|Quần short|Ngôn ngữ'
];
let currentDictionary = {};
function productTitle(name) {
  const m=/^(.+?)(?:[\s_]*[-–—][\s_]*)(\d+)$/.exec(name.trim());
  if(!m)return name;
  const key=productTypes[m[1].toLowerCase().trim()];
  return key && currentDictionary[key] ? currentDictionary[key]+'-'+m[2] : name;
}

const base = 'https://www.cnfanssp.com/';
const routes = {shoe:'shoes/',hoodie:'hoodies-sweaters/',shirt:'t-shirts/',jacket:'jackets/',pants:'pants-shorts/',accessory:'accessories/',jersey:'Jersey/',electronics:'electronics/',headwear:'headwear/',other:'other-stuff/'};
const select = document.querySelector('#language');
for (const [code,[name]] of Object.entries(languages)) select.add(new Option(name+' · '+code.toUpperCase(),code));
for (const [label, path] of Object.entries(routes)) {
  const link = document.createElement('a');
  link.className = 'category';
  link.href = new URL(path,base);
  link.dataset.t = label;
  document.querySelector('#category-links')?.append(link);
}
const root = document.documentElement;
const description = document.querySelector('meta[name="description"]');
const defaultDescription = description?.content;
const editorial = [...document.querySelectorAll('.localized')].map(wrapper => ({
  wrapper,
  en: wrapper.querySelector('.local-en').textContent,
  zh: wrapper.querySelector('.local-zh').textContent
}));
let activeLanguage = 'en';

function changeLanguage(code) {
  if (!Object.hasOwn(languages,code)) return;
  const copy = EDITORIAL_LOCALES[code];
  // UI dictionary and editorial text are synchronously applied together.
  translate(code);
  const ref = refLabels[Object.keys(languages).indexOf(code)].split('|');
  for (const {wrapper,en,zh} of editorial) {
    let text = code === 'zh-CN' ? zh : code === 'en' ? en : copy[en];
    const index = refKeys.indexOf(en);
    if (code!=='en' && index>=0) text=(index===5?'Pandaback · CSSBuy ':'CSSBuy ')+ref[index];
    if (code!=='en') text=text.replace(/Jersey-60/gi,productTitle('Jersey-60'));
    wrapper.textContent = text;
    wrapper.lang = code;
  }
  if (description) description.content = code === 'zh-CN' ? description.dataset.descriptionZh : copy?.[defaultDescription] ?? defaultDescription;
  activeLanguage = code;
  const heading=document.querySelector('h1');
  if(heading)document.title=heading.textContent.trim()+' · CSSBuy';
  select.value = code;
  try{localStorage.setItem('cssbuy485-preview-language',code);}catch{}
}

function translate(code) {
  const [name, words] = languages[code];
  const values = words.split('|');
  const dictionary = Object.fromEntries(labels.map((key, i) => [key, values[i]]));
  const index = Object.keys(languages).indexOf(code);
  dictionary.guides = guideLabels[index];
  dictionary.faq = faqLabels[index];
  dictionary.references = referenceLabels[index];
  extraLabels[index].split('|').forEach((v,i)=>dictionary[extraKeys[i]]=v);
  supplemental[index].split('|').forEach((v,i)=>dictionary[['weidian','sweatshirt','shorts','language'][i]]=v);
  currentDictionary = dictionary;
  root.lang = code;
  const heading = document.querySelector('h1');
  select.setAttribute('aria-label',dictionary.language);
  select.title=dictionary.language;
  document.querySelectorAll('[data-t]').forEach(el => {if(dictionary[el.dataset.t])el.textContent = dictionary[el.dataset.t];});
  document.querySelectorAll('[data-placeholder]').forEach(el => {
    el.placeholder = dictionary[el.dataset.placeholder];
    el.setAttribute('aria-label',el.placeholder);
  });
  document.querySelectorAll('[data-original-name]').forEach(el=>el.textContent=productTitle(el.dataset.originalName));
  if (heading) document.title = heading.textContent.trim() + ' · CSSBuy';
}
let stored;try{stored=localStorage.getItem('cssbuy485-preview-language');}catch{}
select.addEventListener('change',() => changeLanguage(select.value));
changeLanguage(Object.hasOwn(languages,stored)?stored:'en');

async function load() {
  const status = document.querySelector('#catalog-state');
  try {
    const response = await fetch('/catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    const items = await response.json();
    for (const item of items) {
      const link = document.createElement('a');
      link.className = 'product';
      link.href = item.url;
      if (item.image) {
        const image = new Image();
        image.loading = 'lazy';
        image.alt = '';
        image.addEventListener('error',() => image.remove(),{once:true});
        image.src = item.image;
        link.append(image);
      }
      const title = document.createElement('span');
      title.className='product-title';title.dataset.originalName=item.name;title.textContent=productTitle(item.name);
      const action=document.createElement('span');action.className='product-action';action.dataset.t='details';action.textContent=currentDictionary.details||'View details';
      link.append(title,action);
      document.querySelector('#products').append(link);
    }
    status.hidden = true;
    document.querySelector('#catalog-sample')?.setAttribute('hidden','');
  } catch {
    status.dataset.t = 'unavailable';
    document.querySelector('#catalog-sample')?.removeAttribute('hidden');
    translate(activeLanguage);
  }
}
function ownPhoto(image) {
  if (!image) return;
  image.addEventListener('error', () => image.remove(), {once:true});
  if (image.complete && !image.naturalWidth) image.remove();
}
ownPhoto(document.querySelector('#sample-image'));
ownPhoto(document.querySelector('#catalog-sample img'));
if (document.querySelector('#catalog-state')) load();

const nav = document.querySelectorAll('nav a');
for(const link of nav) {
  const path=new URL(link.href,location.origin).pathname;
  if(path===location.pathname||(path==='/guides/'&&location.pathname.startsWith(path)))link.setAttribute('aria-current','page');
}
const questions=[...document.querySelectorAll('.faq-grid details')];
const pagesize=8;
let faqPage=0;
const pager=document.querySelector('#faq-pagination');
function showFAQPage(page){
  if(!pager)return;
  const last=Math.ceil(questions.length/pagesize)-1;
  faqPage=Math.max(0,Math.min(last,page));
  questions.forEach((q,i)=>{q.hidden=Math.floor(i/pagesize)!==faqPage;if(q.hidden)q.open=false;});
  document.querySelector('#faq-position').textContent=(faqPage+1)+' / '+(last+1);
  document.querySelector('#faq-prev').disabled=faqPage===0;
  document.querySelector('#faq-next').disabled=faqPage===last;
  pager.hidden=false;
}
function revealFAQ(){
  const id=location.hash.slice(1),idx=questions.findIndex(q=>q.id===id);
  if(idx>=0){showFAQPage(Math.floor(idx/pagesize));questions[idx].open=true;requestAnimationFrame(()=>questions[idx].scrollIntoView({block:'nearest'}));}
}
if(pager){
  showFAQPage(0);
  document.querySelector('#faq-prev').addEventListener('click',()=>{showFAQPage(faqPage-1);document.querySelector('.faq-grid').scrollIntoView({block:'start'});});
  document.querySelector('#faq-next').addEventListener('click',()=>{showFAQPage(faqPage+1);document.querySelector('.faq-grid').scrollIntoView({block:'start'});});
  questions.forEach(q=>q.addEventListener('toggle',()=>{if(q.open){questions.forEach(other=>{if(other!==q)other.open=false;});}}));
  revealFAQ();
  window.addEventListener('hashchange',revealFAQ);
}
