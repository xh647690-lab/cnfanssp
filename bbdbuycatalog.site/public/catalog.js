const keys = 'brand categories latest register headline accent lead placeholder search all featured buy source details shoes sweats tees jackets bottoms caps accessories jerseys unavailable language'.split(' ');
const translations = {
  en: 'English|Spreadsheet|Categories|Latest products|Register|Find your next|BBDBuy find.|Browse the CNFansSP catalog, check the original listing, and open a Weidian item on BBDBuy.|Try jerseys, sneakers, or hoodies|Search|Browse all products|Featured listing|Open in BBDBuy|Product listings and images from CNFansSP.|View details|Shoes|Hoodies & sweaters|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Jerseys|Live catalog unavailable. Showing the last verified CNFansSP listings.|Language',
  zh: '简体中文|商品目录|商品分类|最新商品|注册|发现你的下一件|BBDBuy 好物。|浏览 CNFansSP 商品目录，核对原始商品信息，再到 BBDBuy 打开微店商品。|试试球衣、运动鞋或连帽衫|搜索|浏览全部商品|精选商品|在 BBDBuy 打开|商品和图片来自 CNFansSP。|查看详情|鞋类|卫衣与毛衣|T 恤|夹克|裤子与短裤|帽饰|配饰|球衣|暂时无法更新。当前展示最近核实的 CNFansSP 商品。|语言',
  es: 'Español|Catálogo|Categorías|Últimos productos|Registrarse|Descubre tu próximo|hallazgo en BBDBuy.|Explora CNFansSP, revisa la ficha original y abre el producto de Weidian en BBDBuy.|Prueba camisetas, zapatillas o sudaderas|Buscar|Ver todos los productos|Producto destacado|Abrir en BBDBuy|Productos e imágenes de CNFansSP.|Ver detalles|Calzado|Sudaderas y jerséis|Camisetas|Chaquetas|Pantalones y shorts|Gorras y sombreros|Accesorios|Camisetas deportivas|Catálogo en directo no disponible. Mostramos los últimos productos verificados de CNFansSP.|Idioma',
  fr: 'Français|Catalogue|Catégories|Derniers produits|S’inscrire|Trouvez votre prochaine|trouvaille sur BBDBuy.|Parcourez CNFansSP, consultez la fiche d’origine et ouvrez l’article Weidian dans BBDBuy.|Essayez maillots, baskets ou sweats|Rechercher|Voir tous les produits|Article à la une|Ouvrir dans BBDBuy|Produits et images de CNFansSP.|Voir les détails|Chaussures|Sweats et pulls|T-shirts|Vestes|Pantalons et shorts|Couvre-chefs|Accessoires|Maillots|Catalogue en direct indisponible. Voici les derniers articles CNFansSP vérifiés.|Langue',
  de: 'Deutsch|Katalog|Kategorien|Neueste Produkte|Registrieren|Entdecke deinen nächsten|Fund bei BBDBuy.|Durchsuche CNFansSP, prüfe das Originalangebot und öffne den Weidian-Artikel in BBDBuy.|Suche nach Trikots, Sneakern oder Hoodies|Suchen|Alle Produkte ansehen|Empfohlener Artikel|In BBDBuy öffnen|Produkte und Bilder von CNFansSP.|Details ansehen|Schuhe|Hoodies und Pullover|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Trikots|Live-Katalog nicht verfügbar. Angezeigt werden zuletzt geprüfte CNFansSP-Angebote.|Sprache',
  pt: 'Português|Catálogo|Categorias|Produtos recentes|Cadastrar-se|Encontre o seu próximo|achado no BBDBuy.|Explore o CNFansSP, confira o anúncio original e abra o produto do Weidian no BBDBuy.|Tente camisas de time, tênis ou moletons|Buscar|Ver todos os produtos|Produto em destaque|Abrir no BBDBuy|Produtos e imagens do CNFansSP.|Ver detalhes|Calçados|Moletons e blusas|Camisetas|Jaquetas|Calças e shorts|Bonés e chapéus|Acessórios|Camisas de time|Catálogo ao vivo indisponível. Exibindo os últimos itens verificados do CNFansSP.|Idioma',
  it: 'Italiano|Catalogo|Categorie|Ultimi prodotti|Registrati|Scopri il tuo prossimo|acquisto su BBDBuy.|Esplora CNFansSP, consulta l’inserzione originale e apri l’articolo Weidian su BBDBuy.|Prova maglie, sneakers o felpe|Cerca|Vedi tutti i prodotti|Articolo in evidenza|Apri su BBDBuy|Prodotti e immagini di CNFansSP.|Vedi dettagli|Scarpe|Felpe e maglioni|T-shirt|Giacche|Pantaloni e shorts|Cappelli|Accessori|Maglie sportive|Catalogo in tempo reale non disponibile. Sono mostrati gli ultimi articoli verificati di CNFansSP.|Lingua',
  pl: 'Polski|Katalog|Kategorie|Najnowsze produkty|Zarejestruj się|Znajdź kolejną|okazję na BBDBuy.|Przejrzyj CNFansSP, sprawdź oryginalną ofertę i otwórz produkt Weidian w BBDBuy.|Wypróbuj koszulki sportowe, sneakersy lub bluzy|Szukaj|Zobacz wszystkie produkty|Polecana oferta|Otwórz w BBDBuy|Produkty i zdjęcia z CNFansSP.|Zobacz szczegóły|Buty|Bluzy i swetry|T-shirty|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Koszulki sportowe|Katalog na żywo jest niedostępny. Wyświetlamy ostatnio zweryfikowane oferty CNFansSP.|Język',
  ro: 'Română|Catalog|Categorii|Produse noi|Înregistrare|Descoperă următoarea|ofertă pe BBDBuy.|Explorează CNFansSP, verifică anunțul original și deschide produsul Weidian în BBDBuy.|Încearcă tricouri de sport, adidași sau hanorace|Caută|Vezi toate produsele|Produs recomandat|Deschide în BBDBuy|Produse și imagini de pe CNFansSP.|Vezi detalii|Încălțăminte|Hanorace și pulovere|Tricouri|Jachete|Pantaloni și șorturi|Șepci și pălării|Accesorii|Tricouri de sport|Catalogul live nu este disponibil. Sunt afișate ultimele produse CNFansSP verificate.|Limbă',
  nl: 'Nederlands|Catalogus|Categorieën|Nieuwste producten|Registreren|Vind je volgende|aanwinst op BBDBuy.|Blader door CNFansSP, bekijk de originele aanbieding en open het Weidian-product in BBDBuy.|Probeer sportshirts, sneakers of hoodies|Zoeken|Bekijk alle producten|Uitgelicht product|Open in BBDBuy|Producten en afbeeldingen van CNFansSP.|Bekijk details|Schoenen|Hoodies en truien|T-shirts|Jassen|Broeken en shorts|Petten en hoeden|Accessoires|Sportshirts|De livecatalogus is niet beschikbaar. Je ziet de laatst gecontroleerde CNFansSP-producten.|Taal',
  sv: 'Svenska|Katalog|Kategorier|Senaste produkter|Registrera dig|Hitta ditt nästa|fynd på BBDBuy.|Bläddra i CNFansSP, kontrollera originalannonsen och öppna Weidian-varan i BBDBuy.|Prova matchtröjor, sneakers eller huvtröjor|Sök|Se alla produkter|Utvald produkt|Öppna i BBDBuy|Produkter och bilder från CNFansSP.|Visa detaljer|Skor|Huvtröjor och tröjor|T-shirts|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Matchtröjor|Livekatalogen är otillgänglig. De senast verifierade CNFansSP-produkterna visas.|Språk',
  da: 'Dansk|Katalog|Kategorier|Nyeste produkter|Registrer dig|Find dit næste|fund på BBDBuy.|Gennemse CNFansSP, tjek det oprindelige opslag, og åbn Weidian-varen i BBDBuy.|Prøv sportstrøjer, sneakers eller hættetrøjer|Søg|Se alle produkter|Udvalgt produkt|Åbn i BBDBuy|Produkter og billeder fra CNFansSP.|Se detaljer|Sko|Hættetrøjer og trøjer|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Sportstrøjer|Livekataloget er utilgængeligt. De senest verificerede CNFansSP-produkter vises.|Sprog',
  fi: 'Suomi|Tuoteluettelo|Kategoriat|Uusimmat tuotteet|Rekisteröidy|Tee seuraava|löytösi BBDBuyssa.|Selaa CNFansSP:tä, tarkista alkuperäinen ilmoitus ja avaa Weidian-tuote BBDBuyssa.|Hae pelipaitoja, tennareita tai huppareita|Hae|Katso kaikki tuotteet|Suositeltu tuote|Avaa BBDBuyssa|Tuotteet ja kuvat ovat CNFansSP:stä.|Katso tiedot|Kengät|Hupparit ja neuleet|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Pelipaidat|Reaaliaikainen luettelo ei ole saatavilla. Näytetään viimeksi tarkistetut CNFansSP-tuotteet.|Kieli',
  el: 'Ελληνικά|Κατάλογος|Κατηγορίες|Νεότερα προϊόντα|Εγγραφή|Ανακάλυψε την επόμενη|αγορά σου στο BBDBuy.|Περιηγήσου στο CNFansSP, έλεγξε την αρχική καταχώριση και άνοιξε το προϊόν Weidian στο BBDBuy.|Δοκίμασε φανέλες, αθλητικά παπούτσια ή φούτερ|Αναζήτηση|Δες όλα τα προϊόντα|Επιλεγμένο προϊόν|Άνοιγμα στο BBDBuy|Προϊόντα και εικόνες από το CNFansSP.|Λεπτομέρειες|Παπούτσια|Φούτερ και πουλόβερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Φανέλες|Ο ζωντανός κατάλογος δεν είναι διαθέσιμος. Εμφανίζονται τα τελευταία επαληθευμένα προϊόντα CNFansSP.|Γλώσσα',
  cs: 'Čeština|Katalog|Kategorie|Nejnovější produkty|Registrovat se|Najdi svůj další|úlovek na BBDBuy.|Prohlédni si CNFansSP, ověř původní nabídku a otevři zboží z Weidianu na BBDBuy.|Zkus dresy, tenisky nebo mikiny|Hledat|Zobrazit všechny produkty|Vybraný produkt|Otevřít na BBDBuy|Produkty a obrázky z CNFansSP.|Zobrazit podrobnosti|Obuv|Mikiny a svetry|Trička|Bundy|Kalhoty a šortky|Pokrývky hlavy|Doplňky|Dresy|Živý katalog není dostupný. Zobrazují se naposledy ověřené nabídky CNFansSP.|Jazyk',
  hu: 'Magyar|Katalógus|Kategóriák|Legújabb termékek|Regisztráció|Találd meg a következő|kedvenced a BBDBuyon.|Böngéssz a CNFansSP-n, nézd meg az eredeti hirdetést, majd nyisd meg a Weidian-terméket a BBDBuyon.|Próbáld ki: mezek, sportcipők vagy pulóverek|Keresés|Összes termék|Kiemelt termék|Megnyitás a BBDBuyon|Termékek és képek a CNFansSP-ről.|Részletek|Cipők|Kapucnis felsők és pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Mezek|Az élő katalógus nem érhető el. A legutóbb ellenőrzött CNFansSP-termékek láthatók.|Nyelv',
  tr: 'Türkçe|Katalog|Kategoriler|En yeni ürünler|Kayıt ol|Sıradaki favorini|BBDBuy’da keşfet.|CNFansSP kataloğuna göz at, orijinal ilanı kontrol et ve Weidian ürününü BBDBuy’da aç.|Forma, spor ayakkabı veya kapüşonlu üst ara|Ara|Tüm ürünlere göz at|Öne çıkan ürün|BBDBuy’da aç|Ürünler ve görseller CNFansSP’den alınır.|Ayrıntıları gör|Ayakkabı|Kapüşonlu üstler ve kazaklar|Tişörtler|Ceketler|Pantolon ve şortlar|Şapkalar|Aksesuarlar|Formalar|Canlı kataloğa erişilemiyor. Son doğrulanan CNFansSP ürünleri gösteriliyor.|Dil',
  ru: 'Русский|Каталог|Категории|Новые товары|Регистрация|Найдите следующую|покупку на BBDBuy.|Просмотрите CNFansSP, проверьте исходное объявление и откройте товар Weidian на BBDBuy.|Попробуйте поискать форму, кроссовки или худи|Поиск|Смотреть все товары|Рекомендуемый товар|Открыть на BBDBuy|Товары и изображения с CNFansSP.|Подробнее|Обувь|Худи и свитеры|Футболки|Куртки|Брюки и шорты|Головные уборы|Аксессуары|Спортивная форма|Каталог в реальном времени недоступен. Показаны последние проверенные товары CNFansSP.|Язык',
  uk: 'Українська|Каталог|Категорії|Нові товари|Реєстрація|Знайдіть наступну|покупку на BBDBuy.|Перегляньте CNFansSP, перевірте оригінальне оголошення й відкрийте товар Weidian на BBDBuy.|Спробуйте пошукати форму, кросівки чи худі|Пошук|Усі товари|Рекомендований товар|Відкрити на BBDBuy|Товари й зображення з CNFansSP.|Докладніше|Взуття|Худі та светри|Футболки|Куртки|Штани й шорти|Головні убори|Аксесуари|Спортивна форма|Каталог у реальному часі недоступний. Показано останні перевірені товари CNFansSP.|Мова',
  ja: '日本語|商品カタログ|カテゴリー|新着商品|登録|次に欲しい商品を|BBDBuy で見つけよう。|CNFansSP のカタログで出品情報を確認し、Weidian の商品を BBDBuy で開けます。|ユニフォーム、スニーカー、パーカーなど|検索|すべての商品を見る|注目商品|BBDBuy で開く|商品情報と画像は CNFansSP から取得しています。|詳細を見る|靴|パーカー・セーター|Tシャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ユニフォーム|カタログを更新できませんでした。確認済みの CNFansSP 商品を表示しています。|言語',
  ko: '한국어|상품 카탈로그|카테고리|최신 상품|가입|다음에 살 상품을|BBDBuy에서 찾아보세요.|CNFansSP 카탈로그에서 원본 판매 정보를 확인하고 Weidian 상품을 BBDBuy에서 열어보세요.|유니폼, 운동화 또는 후드티를 찾아보세요|검색|모든 상품 보기|추천 상품|BBDBuy에서 열기|상품 정보와 이미지는 CNFansSP에서 제공합니다.|상세 보기|신발|후드티 및 스웨터|티셔츠|재킷|바지 및 반바지|모자|액세서리|유니폼|실시간 목록을 불러올 수 없습니다. 마지막으로 확인한 CNFansSP 상품을 표시합니다.|언어',
  ar: 'العربية|دليل المنتجات|الفئات|أحدث المنتجات|التسجيل|اكتشف منتجك التالي|على BBDBuy.|تصفح دليل CNFansSP وتحقق من العرض الأصلي، ثم افتح منتج Weidian على BBDBuy.|جرّب قمصان الفرق أو الأحذية الرياضية أو السترات بغطاء رأس|بحث|تصفح كل المنتجات|منتج مميز|افتح في BBDBuy|المنتجات والصور من CNFansSP.|عرض التفاصيل|أحذية|كنزات وسترات بغطاء رأس|قمصان قصيرة الأكمام|سترات|سراويل طويلة وقصيرة|قبعات|إكسسوارات|قمصان الفرق|الدليل المباشر غير متاح. نعرض آخر منتجات CNFansSP التي تم التحقق منها.|اللغة'
};
const pageKeys = 'catalogNav faq guides allCategories allFaq allGuides registerOfficial registerText'.split(' ');
const pageTranslations = {
  en: 'Products|FAQ|Guides|All categories|All questions|All guides|Continue to BBDBuy|Create your account on the official BBDBuy website.',
  zh: '商品目录|常见问题|购物指南|全部分类|全部问题|全部指南|前往 BBDBuy 注册|请在 BBDBuy 官网创建账号。',
  es: 'Productos|Preguntas frecuentes|Guías|Todas las categorías|Todas las preguntas|Todas las guías|Continuar a BBDBuy|Crea tu cuenta en el sitio oficial de BBDBuy.',
  fr: 'Produits|FAQ|Guides|Toutes les catégories|Toutes les questions|Tous les guides|Accéder à BBDBuy|Créez votre compte sur le site officiel de BBDBuy.',
  de: 'Produkte|FAQ|Ratgeber|Alle Kategorien|Alle Fragen|Alle Ratgeber|Weiter zu BBDBuy|Erstelle dein Konto auf der offiziellen BBDBuy-Website.',
  pt: 'Produtos|Perguntas frequentes|Guias|Todas as categorias|Todas as perguntas|Todos os guias|Continuar no BBDBuy|Crie sua conta no site oficial do BBDBuy.',
  it: 'Prodotti|FAQ|Guide|Tutte le categorie|Tutte le domande|Tutte le guide|Continua su BBDBuy|Crea un account sul sito ufficiale di BBDBuy.',
  pl: 'Produkty|Częste pytania|Poradniki|Wszystkie kategorie|Wszystkie pytania|Wszystkie poradniki|Przejdź do BBDBuy|Utwórz konto w oficjalnej witrynie BBDBuy.',
  ro: 'Produse|Întrebări frecvente|Ghiduri|Toate categoriile|Toate întrebările|Toate ghidurile|Continuă la BBDBuy|Creează un cont pe site-ul oficial BBDBuy.',
  nl: 'Producten|Veelgestelde vragen|Gidsen|Alle categorieën|Alle vragen|Alle gidsen|Ga naar BBDBuy|Maak een account aan op de officiële website van BBDBuy.',
  sv: 'Produkter|Vanliga frågor|Guider|Alla kategorier|Alla frågor|Alla guider|Fortsätt till BBDBuy|Skapa ett konto på BBDBuys officiella webbplats.',
  da: 'Produkter|Ofte stillede spørgsmål|Vejledninger|Alle kategorier|Alle spørgsmål|Alle vejledninger|Fortsæt til BBDBuy|Opret en konto på BBDBuys officielle websted.',
  fi: 'Tuotteet|Usein kysytyt kysymykset|Oppaat|Kaikki kategoriat|Kaikki kysymykset|Kaikki oppaat|Jatka BBDBuyhin|Luo tili BBDBuyn virallisella verkkosivustolla.',
  el: 'Προϊόντα|Συχνές ερωτήσεις|Οδηγοί|Όλες οι κατηγορίες|Όλες οι ερωτήσεις|Όλοι οι οδηγοί|Συνέχεια στο BBDBuy|Δημιούργησε λογαριασμό στον επίσημο ιστότοπο BBDBuy.',
  cs: 'Produkty|Časté dotazy|Průvodci|Všechny kategorie|Všechny dotazy|Všichni průvodci|Přejít na BBDBuy|Vytvoř si účet na oficiálním webu BBDBuy.',
  hu: 'Termékek|Gyakori kérdések|Útmutatók|Összes kategória|Összes kérdés|Összes útmutató|Tovább a BBDBuyra|Hozz létre fiókot a BBDBuy hivatalos weboldalán.',
  tr: 'Ürünler|Sık sorulan sorular|Rehberler|Tüm kategoriler|Tüm sorular|Tüm rehberler|BBDBuy’a devam et|Resmî BBDBuy sitesinde bir hesap oluştur.',
  ru: 'Товары|Частые вопросы|Руководства|Все категории|Все вопросы|Все руководства|Перейти на BBDBuy|Создайте аккаунт на официальном сайте BBDBuy.',
  uk: 'Товари|Поширені запитання|Посібники|Усі категорії|Усі запитання|Усі посібники|Перейти на BBDBuy|Створіть обліковий запис на офіційному сайті BBDBuy.',
  ja: '商品|よくある質問|ガイド|すべてのカテゴリー|すべての質問|すべてのガイド|BBDBuy へ進む|BBDBuy の公式サイトでアカウントを作成できます。',
  ko: '상품|자주 묻는 질문|가이드|모든 카테고리|모든 질문|모든 가이드|BBDBuy로 이동|BBDBuy 공식 웹사이트에서 계정을 만드세요.',
  ar: 'المنتجات|الأسئلة الشائعة|الأدلة|جميع الفئات|جميع الأسئلة|جميع الأدلة|تابع إلى BBDBuy|أنشئ حسابك على موقع BBDBuy الرسمي.'
};
const localeText = Object.fromEntries(Object.entries(translations).map(([code, row]) => {
  const [name, ...values] = row.split('|');
  const pageValues = pageTranslations[code].split('|');
  return [code, {
    name,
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
        const response = await fetch('/locales/' + code + '.json');
        if (!response.ok) throw new Error('Missing locale');
        dictionary = await response.json();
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
      languageStatus.textContent = language === 'zh'
        ? '暂时无法加载所选语言，请重试。'
        : 'Could not load the selected language. Try again.';
    }
    return;
  }
  if (requestedLanguage !== code) return;

  language = code;
  document.documentElement.lang = code;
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
  try { localStorage.setItem('bbdbuy-language', code); } catch {}
}
select.addEventListener('change', () => setLanguage(select.value));
function openFocusedQuestion() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
window.addEventListener('hashchange', openFocusedQuestion);
openFocusedQuestion();
try {
  const saved = localStorage.getItem('bbdbuy-language');
  if (Object.hasOwn(localeText, saved)) requestedLanguage = saved;
} catch {}
setLanguage(requestedLanguage);

const origin = 'https://www.cnfanssp.com';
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
    let card = anchor;
    for (let depth = 0; depth < 5 && card.parentElement; depth += 1) {
      if (card.querySelector('img') && card.querySelector('h2,h3,h4,.product-title')) break;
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
    const name = (card.querySelector('h2,h3,h4,.product-title')?.textContent || img?.getAttribute('alt') || anchor.textContent).trim();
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
    image.alt = item.name;
    image.loading = 'lazy';
    image.addEventListener('error', () => image.hidden = true, {once:true});
    link.append(image);
  }
  const info = document.createElement('div');
  const name = document.createElement('h3');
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
    products.classList.remove('snapshot');
    const featured = items.find((item) => new URL(item.href).pathname === '/AllProducts/6667.html');
    const featureImage = document.querySelector('#feature-image');
    const featurePrice = document.querySelector('#featured-price');
    if (featured?.image && featureImage) featureImage.src = featured.image;
    if (featured?.price && featurePrice) featurePrice.textContent = '¥' + featured.price;
  } catch {
    status.hidden = false;
    status.dataset.t = 'unavailable';
  }
  translateInterface();
}
refreshCatalog();
