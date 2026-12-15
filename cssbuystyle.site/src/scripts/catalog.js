const keys = 'brand categories latest register headline accent lead placeholder search all featured buy source details shoes sweats tees jackets bottoms caps accessories jerseys unavailable language'.split(' ');
const translations = {
  en: 'English|Spreadsheet|Categories|Latest products|Register|Find your next|CSSBuy find.|Browse the CNFansSP catalog, check the original listing, and open a Weidian item on CSSBuy.|Try jerseys, sneakers, or hoodies|Search|Browse all products|Featured listing|Open in CSSBuy|Product listings and images from CNFansSP.|View details|Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Jerseys|Live catalog unavailable.|Language',
  zh: '简体中文|商品目录|商品分类|最新商品|注册|发现你的下一件|CSSBuy 好物。|浏览 CNFansSP 商品目录，核对原始商品信息，再到 CSSBuy 打开微店商品。|试试球衣、运动鞋或连帽衫|搜索|浏览全部商品|精选商品|在 CSSBuy 打开|商品和图片来自 CNFansSP。|查看详情|鞋类|卫衣与毛衣|T 恤|夹克|裤子与短裤|帽饰|配饰|球衣|暂时无法更新。|语言',
  es: 'Español|Catálogo|Categorías|Últimos productos|Registrarse|Descubre tu próximo|hallazgo en CSSBuy.|Explora CNFansSP, revisa la ficha original y abre el producto de Weidian en CSSBuy.|Prueba camisetas, zapatillas o sudaderas|Buscar|Ver todos los productos|Producto destacado|Abrir en CSSBuy|Productos e imágenes de CNFansSP.|Ver detalles|Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Catálogo en directo no disponible.|Idioma',
  fr: 'Français|Catalogue|Catégories|Derniers produits|S’inscrire|Trouvez votre prochaine|trouvaille sur CSSBuy.|Parcourez CNFansSP, consultez la fiche d’origine et ouvrez l’article Weidian dans CSSBuy.|Essayez maillots, baskets ou sweats|Rechercher|Voir tous les produits|Article à la une|Ouvrir dans CSSBuy|Produits et images de CNFansSP.|Voir les détails|Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Catalogue en direct indisponible.|Langue',
  de: 'Deutsch|Katalog|Kategorien|Neueste Produkte|Registrieren|Entdecke deinen nächsten|Fund bei CSSBuy.|Durchsuche CNFansSP, prüfe das Originalangebot und öffne den Weidian-Artikel in CSSBuy.|Suche nach Trikots, Sneakern oder Hoodies|Suchen|Alle Produkte ansehen|Empfohlener Artikel|In CSSBuy öffnen|Produkte und Bilder von CNFansSP.|Details ansehen|Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Trikots|Live-Katalog nicht verfügbar.|Sprache',
  pt: 'Português|Catálogo|Categorias|Produtos recentes|Cadastrar-se|Encontre o seu próximo|achado no CSSBuy.|Explore o CNFansSP, confira o anúncio original e abra o produto do Weidian no CSSBuy.|Tente camisas de time, tênis ou moletons|Buscar|Ver todos os produtos|Produto em destaque|Abrir no CSSBuy|Produtos e imagens do CNFansSP.|Ver detalhes|Calçados|Moletons e blusas|Camisetas|Jaquetas|Calças e shorts|Bonés e chapéus|Acessórios|Camisas de time|Catálogo ao vivo indisponível.|Idioma',
  it: 'Italiano|Catalogo|Categorie|Ultimi prodotti|Registrati|Scopri il tuo prossimo|acquisto su CSSBuy.|Esplora CNFansSP, consulta l’inserzione originale e apri l’articolo Weidian su CSSBuy.|Prova maglie, sneakers o felpe|Cerca|Vedi tutti i prodotti|Articolo in evidenza|Apri su CSSBuy|Prodotti e immagini di CNFansSP.|Vedi dettagli|Scarpe|Felpe e maglioni|T-shirt|Giacche|Pantaloni e shorts|Cappelli|Accessori|Maglie sportive|Catalogo in tempo reale non disponibile.|Lingua',
  pl: 'Polski|Katalog|Kategorie|Najnowsze produkty|Zarejestruj się|Znajdź kolejną|okazję na CSSBuy.|Przejrzyj CNFansSP, sprawdź oryginalną ofertę i otwórz produkt Weidian w CSSBuy.|Wypróbuj koszulki sportowe, sneakersy lub bluzy|Szukaj|Zobacz wszystkie produkty|Polecana oferta|Otwórz w CSSBuy|Produkty i zdjęcia z CNFansSP.|Zobacz szczegóły|Buty|Bluzy i swetry|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Katalog na żywo jest niedostępny.|Język',
  ro: 'Română|Catalog|Categorii|Produse noi|Înregistrare|Descoperă următoarea|ofertă pe CSSBuy.|Explorează CNFansSP, verifică anunțul original și deschide produsul Weidian în CSSBuy.|Încearcă tricouri de sport, adidași sau hanorace|Caută|Vezi toate produsele|Produs recomandat|Deschide în CSSBuy|Produse și imagini de pe CNFansSP.|Vezi detalii|Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri de sport|Catalogul live nu este disponibil.|Limbă',
  nl: 'Nederlands|Catalogus|Categorieën|Nieuwste producten|Registreren|Vind je volgende|aanwinst op CSSBuy.|Blader door CNFansSP, bekijk de originele aanbieding en open het Weidian-product in CSSBuy.|Probeer sportshirts, sneakers of hoodies|Zoeken|Bekijk alle producten|Uitgelicht product|Open in CSSBuy|Producten en afbeeldingen van CNFansSP.|Bekijk details|Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Petten en hoeden|Accessoires|Sportshirts|De livecatalogus is niet beschikbaar.|Taal',
  sv: 'Svenska|Katalog|Kategorier|Senaste produkter|Registrera dig|Hitta ditt nästa|fynd på CSSBuy.|Bläddra i CNFansSP, kontrollera originalannonsen och öppna Weidian-varan i CSSBuy.|Prova matchtröjor, sneakers eller huvtröjor|Sök|Se alla produkter|Utvald produkt|Öppna i CSSBuy|Produkter och bilder från CNFansSP.|Visa detaljer|Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Livekatalogen är otillgänglig.|Språk',
  da: 'Dansk|Katalog|Kategorier|Nyeste produkter|Registrer dig|Find dit næste|fund på CSSBuy.|Gennemse CNFansSP, tjek det oprindelige opslag, og åbn Weidian-varen i CSSBuy.|Prøv sportstrøjer, sneakers eller hættetrøjer|Søg|Se alle produkter|Udvalgt produkt|Åbn i CSSBuy|Produkter og billeder fra CNFansSP.|Se detaljer|Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Livekataloget er utilgængeligt.|Sprog',
  fi: 'Suomi|Tuoteluettelo|Kategoriat|Uusimmat tuotteet|Rekisteröidy|Tee seuraava|löytösi CSSBuyssa.|Selaa CNFansSP:tä, tarkista alkuperäinen ilmoitus ja avaa Weidian-tuote CSSBuyssa.|Hae pelipaitoja, tennareita tai huppareita|Hae|Katso kaikki tuotteet|Suositeltu tuote|Avaa CSSBuyssa|Tuotteet ja kuvat ovat CNFansSP:stä.|Katso tiedot|Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Reaaliaikainen luettelo ei ole saatavilla.|Kieli',
  el: 'Ελληνικά|Κατάλογος|Κατηγορίες|Νεότερα προϊόντα|Εγγραφή|Ανακάλυψε την επόμενη|αγορά σου στο CSSBuy.|Περιηγήσου στο CNFansSP, έλεγξε την αρχική καταχώριση και άνοιξε το προϊόν Weidian στο CSSBuy.|Δοκίμασε φανέλες, αθλητικά παπούτσια ή φούτερ|Αναζήτηση|Δες όλα τα προϊόντα|Επιλεγμένο προϊόν|Άνοιγμα στο CSSBuy|Προϊόντα και εικόνες από το CNFansSP.|Λεπτομέρειες|Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Φανέλες|Ο ζωντανός κατάλογος δεν είναι διαθέσιμος.|Γλώσσα',
  cs: 'Čeština|Katalog|Kategorie|Nejnovější produkty|Registrovat se|Najdi svůj další|úlovek na CSSBuy.|Prohlédni si CNFansSP, ověř původní nabídku a otevři zboží z Weidianu na CSSBuy.|Zkus dresy, tenisky nebo mikiny|Hledat|Zobrazit všechny produkty|Vybraný produkt|Otevřít na CSSBuy|Produkty a obrázky z CNFansSP.|Zobrazit podrobnosti|Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Živý katalog není dostupný.|Jazyk',
  hu: 'Magyar|Katalógus|Kategóriák|Legújabb termékek|Regisztráció|Találd meg a következő|kedvenced a CSSBuyon.|Böngéssz a CNFansSP-n, nézd meg az eredeti hirdetést, majd nyisd meg a Weidian-terméket a CSSBuyon.|Próbáld ki: mezek, sportcipők vagy pulóverek|Keresés|Összes termék|Kiemelt termék|Megnyitás a CSSBuyon|Termékek és képek a CNFansSP-ről.|Részletek|Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Mezek|Az élő katalógus nem érhető el.|Nyelv',
  tr: 'Türkçe|Katalog|Kategoriler|En yeni ürünler|Kayıt ol|Sıradaki favorini|CSSBuy’da keşfet.|CNFansSP kataloğuna göz at, orijinal ilanı kontrol et ve Weidian ürününü CSSBuy’da aç.|Forma, spor ayakkabı veya kapüşonlu üst ara|Ara|Tüm ürünlere göz at|Öne çıkan ürün|CSSBuy’da aç|Ürünler ve görseller CNFansSP’den alınır.|Ayrıntıları gör|Ayakkabı|Kapüşonlu üstler ve kazaklar|Tişörtler|Ceketler|Pantolon ve şortlar|Şapkalar|Aksesuarlar|Formalar|Canlı kataloğa erişilemiyor.|Dil',
  ru: 'Русский|Каталог|Категории|Новые товары|Регистрация|Найдите следующую|покупку на CSSBuy.|Просмотрите CNFansSP, проверьте исходное объявление и откройте товар Weidian на CSSBuy.|Попробуйте поискать форму, кроссовки или худи|Поиск|Смотреть все товары|Рекомендуемый товар|Открыть на CSSBuy|Товары и изображения с CNFansSP.|Подробнее|Обувь|Худи и свитеры|Футболки|Куртки|Брюки и шорты|Головные уборы|Аксессуары|Спортивная форма|Каталог в реальном времени недоступен.|Язык',
  uk: 'Українська|Каталог|Категорії|Нові товари|Реєстрація|Знайдіть наступну|покупку на CSSBuy.|Перегляньте CNFansSP, перевірте оригінальне оголошення й відкрийте товар Weidian на CSSBuy.|Спробуйте пошукати форму, кросівки чи худі|Пошук|Усі товари|Рекомендований товар|Відкрити на CSSBuy|Товари й зображення з CNFansSP.|Докладніше|Взуття|Худі та светри|Футболки|Куртки|Штани й шорти|Головні убори|Аксесуари|Спортивна форма|Каталог у реальному часі недоступний.|Мова',
  ja: '日本語|商品カタログ|カテゴリー|新着商品|登録|次に欲しい商品を|CSSBuy で見つけよう。|CNFansSP のカタログで出品情報を確認し、Weidian の商品を CSSBuy で開けます。|ユニフォーム、スニーカー、パーカーなど|検索|すべての商品を見る|注目商品|CSSBuy で開く|商品情報と画像は CNFansSP から取得しています。|詳細を見る|靴|パーカー・セーター|Tシャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ユニフォーム|カタログを更新できませんでした。|言語',
  ko: '한국어|상품 카탈로그|카테고리|최신 상품|가입|다음에 살 상품을|CSSBuy에서 찾아보세요.|CNFansSP 카탈로그에서 원본 판매 정보를 확인하고 Weidian 상품을 CSSBuy에서 열어보세요.|유니폼, 운동화 또는 후드티를 찾아보세요|검색|모든 상품 보기|추천 상품|CSSBuy에서 열기|상품 정보와 이미지는 CNFansSP에서 제공합니다.|상세 보기|신발|후드티 및 스웨터|티셔츠|재킷|바지 및 반바지|모자|액세서리|유니폼|실시간 목록을 불러올 수 없습니다.|언어',
  ar: 'العربية|دليل المنتجات|الفئات|أحدث المنتجات|التسجيل|اكتشف منتجك التالي|على CSSBuy.|تصفح دليل CNFansSP وتحقق من العرض الأصلي، ثم افتح منتج Weidian على CSSBuy.|جرّب قمصان الفرق أو الأحذية الرياضية أو السترات بغطاء رأس|بحث|تصفح كل المنتجات|منتج مميز|افتح في CSSBuy|المنتجات والصور من CNFansSP.|عرض التفاصيل|أحذية|كنزات وسترات بغطاء رأس|قمصان قصيرة الأكمام|سترات|سراويل طويلة وقصيرة|قبعات|إكسسوارات|قمصان الفرق|الدليل المباشر غير متاح.|اللغة'
};
const pageKeys = 'catalogNav faq guides allCategories allFaq allGuides registerOfficial registerText'.split(' ');
const pageTranslations = {
  en: 'Products|FAQ|Guides|All categories|All questions|All guides|Continue to CSSBuy|Create your account on the official CSSBuy website.',
  zh: '商品目录|常见问题|购物指南|全部分类|全部问题|全部指南|前往 CSSBuy 注册|请在 CSSBuy 官网创建账号。',
  es: 'Productos|Preguntas frecuentes|Guías|Todas las categorías|Todas las preguntas|Todas las guías|Continuar a CSSBuy|Crea tu cuenta en el sitio oficial de CSSBuy.',
  fr: 'Produits|FAQ|Guides|Toutes les catégories|Toutes les questions|Tous les guides|Accéder à CSSBuy|Créez votre compte sur le site officiel de CSSBuy.',
  de: 'Produkte|FAQ|Ratgeber|Alle Kategorien|Alle Fragen|Alle Ratgeber|Weiter zu CSSBuy|Erstelle dein Konto auf der offiziellen CSSBuy-Website.',
  pt: 'Produtos|Perguntas frequentes|Guias|Todas as categorias|Todas as perguntas|Todos os guias|Continuar no CSSBuy|Crie sua conta no site oficial do CSSBuy.',
  it: 'Prodotti|FAQ|Guide|Tutte le categorie|Tutte le domande|Tutte le guide|Continua su CSSBuy|Crea un account sul sito ufficiale di CSSBuy.',
  pl: 'Produkty|Częste pytania|Poradniki|Wszystkie kategorie|Wszystkie pytania|Wszystkie poradniki|Przejdź do CSSBuy|Utwórz konto w oficjalnej witrynie CSSBuy.',
  ro: 'Produse|Întrebări frecvente|Ghiduri|Toate categoriile|Toate întrebările|Toate ghidurile|Continuă la CSSBuy|Creează un cont pe site-ul oficial CSSBuy.',
  nl: 'Producten|Veelgestelde vragen|Gidsen|Alle categorieën|Alle vragen|Alle gidsen|Ga naar CSSBuy|Maak een account aan op de officiële website van CSSBuy.',
  sv: 'Produkter|Vanliga frågor|Guider|Alla kategorier|Alla frågor|Alla guider|Fortsätt till CSSBuy|Skapa ett konto på CSSBuys officiella webbplats.',
  da: 'Produkter|Ofte stillede spørgsmål|Vejledninger|Alle kategorier|Alle spørgsmål|Alle vejledninger|Fortsæt til CSSBuy|Opret en konto på CSSBuys officielle websted.',
  fi: 'Tuotteet|Usein kysytyt kysymykset|Oppaat|Kaikki kategoriat|Kaikki kysymykset|Kaikki oppaat|Jatka CSSBuyhin|Luo tili CSSBuyn virallisella verkkosivustolla.',
  el: 'Προϊόντα|Συχνές ερωτήσεις|Οδηγοί|Όλες οι κατηγορίες|Όλες οι ερωτήσεις|Όλοι οι οδηγοί|Συνέχεια στο CSSBuy|Δημιούργησε λογαριασμό στον επίσημο ιστότοπο CSSBuy.',
  cs: 'Produkty|Časté dotazy|Průvodci|Všechny kategorie|Všechny dotazy|Všichni průvodci|Přejít na CSSBuy|Vytvoř si účet na oficiálním webu CSSBuy.',
  hu: 'Termékek|Gyakori kérdések|Útmutatók|Összes kategória|Összes kérdés|Összes útmutató|Tovább a CSSBuyra|Hozz létre fiókot a CSSBuy hivatalos weboldalán.',
  tr: 'Ürünler|Sık sorulan sorular|Rehberler|Tüm kategoriler|Tüm sorular|Tüm rehberler|CSSBuy’a devam et|Resmî CSSBuy sitesinde bir hesap oluştur.',
  ru: 'Товары|Частые вопросы|Руководства|Все категории|Все вопросы|Все руководства|Перейти на CSSBuy|Создайте аккаунт на официальном сайте CSSBuy.',
  uk: 'Товари|Поширені запитання|Посібники|Усі категорії|Усі запитання|Усі посібники|Перейти на CSSBuy|Створіть обліковий запис на офіційному сайті CSSBuy.',
  ja: '商品|よくある質問|ガイド|すべてのカテゴリー|すべての質問|すべてのガイド|CSSBuy へ進む|CSSBuy の公式サイトでアカウントを作成できます。',
  ko: '상품|자주 묻는 질문|가이드|모든 카테고리|모든 질문|모든 가이드|CSSBuy로 이동|CSSBuy 공식 웹사이트에서 계정을 만드세요.',
  ar: 'المنتجات|الأسئلة الشائعة|الأدلة|جميع الفئات|جميع الأسئلة|جميع الأدلة|تابع إلى CSSBuy|أنشئ حسابك على موقع CSSBuy الرسمي.'
};
const categoryLabels = {
  en: ['Electronics', 'Other products'], zh: ['电子产品', '其他商品'],
  es: ['Electrónica', 'Otros productos'], fr: ['Électronique', 'Autres produits'],
  de: ['Elektronik', 'Weitere Produkte'], pt: ['Eletrônicos', 'Outros produtos'],
  it: ['Elettronica', 'Altri prodotti'], pl: ['Elektronika', 'Pozostałe produkty'],
  ro: ['Electronice', 'Alte produse'], nl: ['Elektronica', 'Overige producten'],
  sv: ['Elektronik', 'Övriga produkter'], da: ['Elektronik', 'Andre produkter'],
  fi: ['Elektroniikka', 'Muut tuotteet'], el: ['Ηλεκτρονικά', 'Άλλα προϊόντα'],
  cs: ['Elektronika', 'Ostatní produkty'], hu: ['Elektronika', 'Egyéb termékek'],
  tr: ['Elektronik', 'Diğer ürünler'], ru: ['Электроника', 'Другие товары'],
  uk: ['Електроніка', 'Інші товари'], ja: ['電子機器', 'その他の商品'],
  ko: ['전자제품', '기타 상품'], ar: ['إلكترونيات', 'منتجات أخرى']
};
const extraTranslations = {
  en: ['Jersey', 'Weidian', 'Could not load the selected language. Try again.'],
  zh: ['球衣', '微店', '暂时无法加载所选语言，请重试。'],
  es: ['Camiseta deportiva', 'Weidian', 'No se pudo cargar el idioma seleccionado. Inténtalo de nuevo.'],
  fr: ['Maillot', 'Weidian', 'Impossible de charger la langue sélectionnée. Réessayez.'],
  de: ['Trikot', 'Weidian', 'Die ausgewählte Sprache konnte nicht geladen werden. Bitte versuche es erneut.'],
  pt: ['Camisa de time', 'Weidian', 'Não foi possível carregar o idioma selecionado. Tente novamente.'],
  it: ['Maglia sportiva', 'Weidian', 'Impossibile caricare la lingua selezionata. Riprova.'],
  pl: ['Koszulka sportowa', 'Weidian', 'Nie udało się wczytać wybranego języka. Spróbuj ponownie.'],
  ro: ['Tricou sportiv', 'Weidian', 'Limba selectată nu a putut fi încărcată. Încearcă din nou.'],
  nl: ['Sportshirt', 'Weidian', 'De geselecteerde taal kon niet worden geladen. Probeer het opnieuw.'],
  sv: ['Matchtröja', 'Weidian', 'Det gick inte att läsa in det valda språket. Försök igen.'],
  da: ['Sportstrøje', 'Weidian', 'Det valgte sprog kunne ikke indlæses. Prøv igen.'],
  fi: ['Pelipaita', 'Weidian', 'Valittua kieltä ei voitu ladata. Yritä uudelleen.'],
  el: ['Φανέλα', 'Weidian', 'Δεν ήταν δυνατή η φόρτωση της επιλεγμένης γλώσσας. Δοκιμάστε ξανά.'],
  cs: ['Dres', 'Weidian', 'Vybraný jazyk se nepodařilo načíst. Zkuste to znovu.'],
  hu: ['Mez', 'Weidian', 'A kiválasztott nyelvet nem sikerült betölteni. Próbáld újra.'],
  tr: ['Forma', 'Weidian', 'Seçilen dil yüklenemedi. Tekrar deneyin.'],
  ru: ['Спортивная форма', 'Вэйдянь', 'Не удалось загрузить выбранный язык. Попробуйте ещё раз.'],
  uk: ['Спортивна форма', 'Вейдянь', 'Не вдалося завантажити вибрану мову. Спробуйте ще раз.'],
  ja: ['ユニフォーム', '微店', '選択した言語を読み込めませんでした。もう一度お試しください。'],
  ko: ['유니폼', '웨이뎬', '선택한 언어를 불러오지 못했습니다. 다시 시도해 주세요.'],
  ar: ['قميص رياضي', 'ويديان', 'تعذّر تحميل اللغة المحددة. حاول مجددًا.']
};
const editorialLoaders = import.meta.glob('../locales/*.json', {import: 'default'});
const numberedProductTypes = {
  jersey: 'jersey', shoes: 'shoes', sweatshirts: 'sweats', 't-shirts': 'tees',
  jackets: 'jackets', 'pants/shorts': 'bottoms', shorts: 'bottoms',
  headwear: 'caps', accessories: 'accessories', electronics: 'electronics', 'other stuff': 'other'
};
const localeText = Object.fromEntries(Object.entries(translations).map(([code, row]) => {
  const [name, ...values] = row.split('|');
  const pageValues = pageTranslations[code].split('|');
  const [jersey, marketplace, languageUnavailable] = extraTranslations[code];
  return [code, {
    name, jersey, marketplace, languageUnavailable,
    electronics: categoryLabels[code][0],
    other: categoryLabels[code][1],
    ...Object.fromEntries(keys.map((key, index) => [key, values[index]])),
    ...Object.fromEntries(pageKeys.map((key, index) => [key, pageValues[index]]))
  }];
}));
const select = document.querySelector('#language');
const status = document.querySelector('#catalog-status');
const searchBoxes = document.querySelectorAll('[data-search]');
let language = 'en';
let requestedLanguage = language;
const editorialDictionaries = new Map();
const translatableText = [...document.querySelectorAll('[data-en][data-zh]')];
const translatableLabels = [...document.querySelectorAll('[data-en-label][data-zh-label]')];
const languageStatus = document.querySelector('#language-status');
select.replaceChildren(...Object.entries(localeText).map(([code, words]) => new Option(words.name, code)));

function translateInterface() {
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = localeText[language][element.dataset.t];
  }
  for (const element of document.querySelectorAll('[data-product-name]')) {
    const original = element.dataset.productName;
    const parts = original.match(/^([a-z/ -]+)-(\d+)$/i);
    const type = parts && numberedProductTypes[parts[1].toLowerCase()];
    element.textContent = language !== 'en' && type
      ? localeText[language][type] + '-' + parts[2]
      : original;
  }
}

async function setLanguage(code) {
  requestedLanguage = code;
  select.value = code;
  languageStatus.hidden = true;
  const words = localeText[code];
  let dictionary;
  try {
    if (code !== 'en' && code !== 'zh') {
      dictionary = editorialDictionaries.get(code);
      if (!dictionary) {
        dictionary = await editorialLoaders['../locales/' + code + '.json']();
        const keys = [
          ...translatableText.map(element => element.dataset.en),
          ...translatableLabels.map(element => element.dataset.enLabel)
        ];
        if (keys.some(key => typeof dictionary[key] !== 'string' || !dictionary[key].trim())) {
          throw new Error('Incomplete locale');
        }
        editorialDictionaries.set(code, dictionary);
      }
    }
  } catch {
    if (requestedLanguage === code) {
      select.value = language;
      languageStatus.hidden = false;
      languageStatus.textContent = localeText[language].languageUnavailable;
    }
    return;
  }
  if (requestedLanguage !== code) return;

  language = code;
  document.documentElement.lang = code === 'zh' ? 'zh-CN' : code;
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr';
  select.setAttribute('aria-label', words.language);
  for (const search of searchBoxes) {
    search.elements.keywords.placeholder = words.placeholder;
    search.elements.keywords.setAttribute('aria-label', words.search);
  }
  for (const element of translatableText) {
    element.textContent = dictionary ? dictionary[element.dataset.en] : element.dataset[code];
    element.removeAttribute('lang');
    element.removeAttribute('dir');
  }
  for (const element of translatableLabels) {
    element.setAttribute('aria-label', dictionary
      ? dictionary[element.dataset.enLabel]
      : code === 'zh' ? element.dataset.zhLabel : element.dataset.enLabel);
  }
  translateInterface();
  try { localStorage.setItem('cssbuy-language', code); } catch {}
}
select.addEventListener('change', () => setLanguage(select.value));
function openFocusedQuestion() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener('hashchange', openFocusedQuestion);
openFocusedQuestion();
try {
  const saved = localStorage.getItem('cssbuy-language');
  if (Object.hasOwn(localeText, saved)) requestedLanguage = saved;
} catch {}
setLanguage(requestedLanguage);

const origin = 'https://www.cnfanssp.com';
const featureImage = document.querySelector('#feature-image');
if (featureImage) {
  const hideMissingImage = () => { featureImage.hidden = true; };
  featureImage.addEventListener('error', hideMissingImage);
  if (featureImage.complete && !featureImage.naturalWidth) hideMissingImage();
}
function mainURL(value) {
  if (!value) return null;
  try {
    const url = new URL(value, origin);
    if (url.protocol === 'https:' && ['www.cnfanssp.com', 'cnfanssp.com'].includes(url.hostname)) return url;
  } catch {}
  return null;
}

function readProducts(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const found = new Map();
  for (const anchor of template.content.querySelectorAll('a[href]')) {
    const link = mainURL(anchor.getAttribute('href'));
    if (!link || !/^\/[a-z][\w-]*\/\d+\.html$/i.test(link.pathname)) continue;
    if (found.has(link.pathname)) continue;
    const productCard = anchor.closest('.product-card');
    let card = productCard || anchor;
    for (let depth = 0; !productCard && depth < 5 && card.parentElement; depth += 1) {
      if (card.querySelector('img') && card.querySelector('h2,h3,h4,h5,.product-title')) break;
      const parent = card.parentElement;
      const links = [...parent.querySelectorAll('a[href]')];
      if (links.some((entry) => {
        const href = mainURL(entry.getAttribute('href'));
        return href && /\/\d+\.html$/.test(href.pathname) && href.pathname !== link.pathname;
      })) break;
      card = parent;
    }
    const img = card.querySelector('img');
    const image = mainURL(img?.getAttribute('data-src') || img?.getAttribute('data-original') || img?.getAttribute('src'));
    const name = (card.querySelector('h2,h3,h4,h5,.product-title')?.textContent || img?.getAttribute('alt') || anchor.textContent).trim();
    if (!name || /^(view details|check the details)$/i.test(name)) continue;
    const priceText = card.querySelector('[class*="price"]')?.textContent || card.textContent.replace(name, '');
    const price = priceText.match(/\d+(?:\.\d+)?/)?.[0];
    found.set(link.pathname, {href: link.href, name, image: image?.href, price});
    if (found.size === 12) break;
  }
  return [...found.values()];
}

function productElement(item) {
  const card = document.createElement('article');
  card.className = 'product';
  const link = document.createElement('a');
  link.className = 'product-link';
  link.href = item.href;
  if (item.image) {
    const image = document.createElement('img');
    image.src = item.image;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => image.hidden = true, {once:true});
    link.append(image);
  }
  const info = document.createElement('div');
  const name = document.createElement('h3');
  name.dataset.productName = item.name;
  name.textContent = item.name;
  info.append(name);
  if (item.price) {
    const price = document.createElement('strong');
    price.textContent = '¥' + item.price;
    info.append(price);
  }
  const details = document.createElement('span');
  details.className = 'detail';
  details.dataset.t = 'details';
  link.append(info, details);
  card.append(link);
  return card;
}

async function refreshCatalog() {
  const products = document.querySelector('#products');
  if (!products) return;
  try {
    const response = await fetch('/catalog-source');
    if (!response.ok) throw new Error('Catalog request failed');
    const items = readProducts(await response.text());
    if (!items.length) throw new Error('Catalog returned no readable listings');
    products.replaceChildren(...items.slice(0, Number(products.dataset.limit)).map(productElement));
    const featured = items.find((item) => new URL(item.href).pathname === '/AllProducts/6667.html');
    const featurePrice = document.querySelector('#featured-price');
    if (featured?.image && featureImage && featureImage.src !== featured.image) {
      featureImage.hidden = false;
      featureImage.src = featured.image;
    }
    if (featured?.price && featurePrice) {
      featurePrice.textContent = '¥' + featured.price;
      featurePrice.hidden = false;
    }
  } catch {
    status.hidden = false;
    status.dataset.t = 'unavailable';
  }
  translateInterface();
}
refreshCatalog();
