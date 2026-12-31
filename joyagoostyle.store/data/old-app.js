const words = {
en:'Catalog|Categories|Sign up|JoyaGoo Spreadsheet|Browse CNFansSP listings and open the original product details.|Search products|View details|Open in JoyaGoo|From the catalog|Source: CNFansSP',
zh:'商品目录|分类|注册|JoyaGoo 商品目录|浏览 CNFansSP 商品并查看主站详情。|搜索商品|查看详情|在 JoyaGoo 打开|目录商品|来源：CNFansSP',
de:'Katalog|Kategorien|Registrieren|JoyaGoo-Katalog|Durchsuche CNFansSP und öffne die ursprünglichen Produktdetails.|Produkte suchen|Details ansehen|In JoyaGoo öffnen|Aus dem Katalog|Quelle: CNFansSP',
es:'Catálogo|Categorías|Registrarse|Catálogo de JoyaGoo|Explora CNFansSP y consulta los detalles originales del producto.|Buscar productos|Ver detalles|Abrir en JoyaGoo|Del catálogo|Fuente: CNFansSP',
fr:'Catalogue|Catégories|Inscription|Catalogue JoyaGoo|Parcourez CNFansSP et ouvrez les fiches originales.|Rechercher des produits|Voir les détails|Ouvrir dans JoyaGoo|Dans le catalogue|Source : CNFansSP',
it:'Catalogo|Categorie|Registrati|Catalogo JoyaGoo|Sfoglia CNFansSP e apri le schede originali.|Cerca prodotti|Vedi dettagli|Apri in JoyaGoo|Dal catalogo|Fonte: CNFansSP',
pl:'Katalog|Kategorie|Zarejestruj się|Katalog JoyaGoo|Przeglądaj CNFansSP i otwieraj oryginalne karty produktów.|Szukaj produktów|Zobacz szczegóły|Otwórz w JoyaGoo|Z katalogu|Źródło: CNFansSP',
pt:'Catálogo|Categorias|Criar conta|Catálogo JoyaGoo|Explore a CNFansSP e abra os detalhes originais dos produtos.|Pesquisar produtos|Ver detalhes|Abrir na JoyaGoo|Do catálogo|Fonte: CNFansSP',
ro:'Catalog|Categorii|Înscriere|Catalog JoyaGoo|Explorează CNFansSP și deschide fișele originale.|Caută produse|Vezi detalii|Deschide în JoyaGoo|Din catalog|Sursa: CNFansSP',
sv:'Katalog|Kategorier|Registrera dig|JoyaGoo-katalog|Bläddra på CNFansSP och öppna originaluppgifterna.|Sök produkter|Visa detaljer|Öppna i JoyaGoo|Ur katalogen|Källa: CNFansSP',
nl:'Catalogus|Categorieën|Registreren|JoyaGoo-catalogus|Blader door CNFansSP en open de oorspronkelijke productdetails.|Zoek producten|Bekijk details|Open in JoyaGoo|Uit de catalogus|Bron: CNFansSP',
da:'Katalog|Kategorier|Opret konto|JoyaGoo-katalog|Gennemse CNFansSP og åbn de oprindelige produktoplysninger.|Søg produkter|Vis detaljer|Åbn i JoyaGoo|Fra kataloget|Kilde: CNFansSP',
fi:'Luettelo|Kategoriat|Rekisteröidy|JoyaGoo-luettelo|Selaa CNFansSP:tä ja avaa alkuperäiset tuotetiedot.|Hae tuotteita|Katso tiedot|Avaa JoyaGoossa|Luettelosta|Lähde: CNFansSP',
el:'Κατάλογος|Κατηγορίες|Εγγραφή|Κατάλογος JoyaGoo|Περιηγηθείτε στο CNFansSP και ανοίξτε τις αρχικές καταχωρίσεις.|Αναζήτηση προϊόντων|Προβολή λεπτομερειών|Άνοιγμα στο JoyaGoo|Από τον κατάλογο|Πηγή: CNFansSP',
cs:'Katalog|Kategorie|Registrace|Katalog JoyaGoo|Procházejte CNFansSP a otevírejte původní stránky produktů.|Hledat produkty|Zobrazit podrobnosti|Otevřít v JoyaGoo|Z katalogu|Zdroj: CNFansSP',
hu:'Katalógus|Kategóriák|Regisztráció|JoyaGoo-katalógus|Böngéssz a CNFansSP oldalán, és nyisd meg az eredeti termékadatlapokat.|Termékek keresése|Részletek|Megnyitás a JoyaGoo-n|A katalógusból|Forrás: CNFansSP',
bg:'Каталог|Категории|Регистрация|Каталог на JoyaGoo|Разгледайте CNFansSP и отворете оригиналните продуктови страници.|Търсене на продукти|Вижте подробности|Отворете в JoyaGoo|От каталога|Източник: CNFansSP',
sk:'Katalóg|Kategórie|Registrácia|Katalóg JoyaGoo|Prehliadajte CNFansSP a otvorte pôvodné stránky produktov.|Hľadať produkty|Zobraziť podrobnosti|Otvoriť v JoyaGoo|Z katalógu|Zdroj: CNFansSP',
hr:'Katalog|Kategorije|Registracija|JoyaGoo katalog|Pregledajte CNFansSP i otvorite izvorne stranice proizvoda.|Traži proizvode|Prikaži detalje|Otvori u JoyaGoo|Iz kataloga|Izvor: CNFansSP',
sl:'Katalog|Kategorije|Registracija|Katalog JoyaGoo|Brskajte po CNFansSP in odprite izvirne strani izdelkov.|Iskanje izdelkov|Prikaži podrobnosti|Odpri v JoyaGoo|Iz kataloga|Vir: CNFansSP',
lt:'Katalogas|Kategorijos|Registracija|JoyaGoo katalogas|Naršykite CNFansSP ir atverkite originalius prekių puslapius.|Ieškoti prekių|Peržiūrėti informaciją|Atverti JoyaGoo|Iš katalogo|Šaltinis: CNFansSP',
lv:'Katalogs|Kategorijas|Reģistrēties|JoyaGoo katalogs|Pārlūkojiet CNFansSP un atveriet sākotnējās preču lapas.|Meklēt preces|Skatīt detaļas|Atvērt JoyaGoo|No kataloga|Avots: CNFansSP',
et:'Kataloog|Kategooriad|Registreeru|JoyaGoo kataloog|Sirvi CNFansSP tooteid ja ava algsed tootelehed.|Otsi tooteid|Vaata üksikasju|Ava JoyaGoos|Kataloogist|Allikas: CNFansSP',
ga:'Catalóg|Catagóirí|Cláraigh|Catalóg JoyaGoo|Brabhsáil CNFansSP agus oscail leathanaigh bhunaidh na dtáirgí.|Cuardaigh táirgí|Féach sonraí|Oscail in JoyaGoo|Ón gcatalóg|Foinse: CNFansSP',
mt:'Katalgu|Kategoriji|Irreġistra|Katalgu JoyaGoo|Fittex f’CNFansSP u iftaħ il-paġni oriġinali tal-prodotti.|Fittex prodotti|Ara d-dettalji|Iftaħ f’JoyaGoo|Mill-katalgu|Sors: CNFansSP',
}
const pageWords = {en:'FAQ|Guides|View all',zh:'常见问题|文章指南|查看全部',de:'FAQ|Ratgeber|Alle ansehen',es:'Preguntas frecuentes|Guías|Ver todo',fr:'FAQ|Guides|Tout voir',it:'FAQ|Guide|Vedi tutto',pl:'Pytania i odpowiedzi|Poradniki|Zobacz wszystko',pt:'Perguntas frequentes|Guias|Ver tudo',ro:'Întrebări frecvente|Ghiduri|Vezi tot',sv:'Vanliga frågor|Guider|Visa alla',nl:'Veelgestelde vragen|Handleidingen|Alles bekijken',da:'Ofte stillede spørgsmål|Guider|Se alle',fi:'Usein kysytyt kysymykset|Oppaat|Näytä kaikki',el:'Συχνές ερωτήσεις|Οδηγοί|Προβολή όλων',cs:'Časté dotazy|Průvodci|Zobrazit vše',hu:'Gyakori kérdések|Útmutatók|Összes megtekintése',bg:'Често задавани въпроси|Ръководства|Вижте всички',sk:'Časté otázky|Sprievodcovia|Zobraziť všetko',hr:'Česta pitanja|Vodiči|Prikaži sve',sl:'Pogosta vprašanja|Vodniki|Prikaži vse',lt:'Dažniausi klausimai|Gidai|Peržiūrėti viską',lv:'Biežāk uzdotie jautājumi|Ceļveži|Skatīt visu',et:'Korduma kippuvad küsimused|Juhendid|Vaata kõiki',ga:'Ceisteanna coitianta|Treoracha|Féach gach ceann',mt:'Mistoqsijiet frekwenti|Gwidi|Ara kollox'}
const extraWords = {
ja:'商品一覧|カテゴリー|登録|JoyaGoo 商品カタログ|CNFansSPの商品を探し、元の商品ページを確認できます。|商品を検索|詳細を見る|JoyaGooで開く|掲載商品|出典：CNFansSP|よくある質問|ガイド|すべて見る',
ko:'상품 목록|카테고리|가입|JoyaGoo 상품 카탈로그|CNFansSP 상품을 찾아 원본 상품 페이지를 확인하세요.|상품 검색|상세 보기|JoyaGoo에서 열기|카탈로그 상품|출처: CNFansSP|자주 묻는 질문|가이드|모두 보기',
vi:'Danh mục|Phân loại|Đăng ký|Danh mục JoyaGoo|Duyệt CNFansSP và mở trang sản phẩm gốc.|Tìm sản phẩm|Xem chi tiết|Mở trong JoyaGoo|Sản phẩm trong danh mục|Nguồn: CNFansSP|Câu hỏi thường gặp|Hướng dẫn|Xem tất cả',
id:'Katalog|Kategori|Daftar|Katalog JoyaGoo|Jelajahi CNFansSP dan buka halaman produk asli.|Cari produk|Lihat detail|Buka di JoyaGoo|Dari katalog|Sumber: CNFansSP|Tanya jawab|Panduan|Lihat semua',
tr:'Katalog|Kategoriler|Kaydol|JoyaGoo Kataloğu|CNFansSP ürünlerine göz atın ve orijinal ürün sayfasını açın.|Ürün ara|Ayrıntıları gör|JoyaGoo’da aç|Katalogdan|Kaynak: CNFansSP|Sık sorulan sorular|Rehberler|Tümünü gör',
ar:'الدليل|الفئات|التسجيل|دليل منتجات JoyaGoo|تصفح منتجات CNFansSP وافتح صفحات المنتجات الأصلية.|ابحث عن المنتجات|عرض التفاصيل|افتح في JoyaGoo|من الدليل|المصدر: CNFansSP|الأسئلة الشائعة|الأدلة|عرض الكل',
uk:'Каталог|Категорії|Реєстрація|Каталог JoyaGoo|Переглядайте CNFansSP і відкривайте оригінальні сторінки товарів.|Пошук товарів|Переглянути деталі|Відкрити в JoyaGoo|З каталогу|Джерело: CNFansSP|Поширені запитання|Посібники|Переглянути всі',
}
const keys = 'browse categories register title intro search details buy items source faq guides all'.split(' ')
const language = document.querySelector('#language')
for (const code of Object.keys({...words, ...extraWords})) {
  const label = new Intl.DisplayNames([code], {type:'language'}).of(code)
  language.add(new Option(label + ' · ' + code.toUpperCase(), code))
}
const createImage = (url, name) => {
  const img = new Image()
  img.src = url
  img.alt = name
  return img
}
if (document.querySelector('#featuredImage')) {
  const [href, photo, name] = catalog.featured
  const feature = document.querySelector('#featuredImage')
  feature.href = href
  feature.append(createImage(photo, name))
  document.querySelector('#featuredName').textContent = name
  document.querySelector('#featuredDetails').href = href
  for (const [i, [path, label]] of catalog.categories.entries()) {
    const link = document.createElement('a')
    link.href = new URL(path, 'https://www.cnfanssp.com')
    link.textContent = label
    link.dataset.category = String(i)
    document.querySelector('.chips').append(link)
  }
  for (const [url, photo, name] of catalog.products) {
    const card = document.createElement('a')
    card.className = 'card'
    card.href = url
    const img = createImage(photo, name)
    img.loading = 'lazy'
    const info = document.createElement('div')
    const title = document.createElement('strong')
    title.textContent = name
    const action = document.createElement('span')
    action.dataset.t = 'details'
    info.append(title, action)
    card.append(img, info)
    document.querySelector('.grid').append(card)
  }
}
let languageRevision = 0
async function apply(code) {
  const revision = ++languageRevision
  const copy = Object.fromEntries((extraWords[code] ?? (words[code] + '|' + pageWords[code])).split('|').map((value, i) => [keys[i], value]))
  document.documentElement.lang = code
  document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
  if (location.pathname === '/') document.title = copy.title
  language.value = code
  const query = document.querySelector('#query')
  if (query) {
    query.placeholder = copy.search
    query.setAttribute('aria-label', copy.search)
  }
  document.querySelectorAll('.keep-lang').forEach(link => {
    const url = new URL(link.href)
    if (url.origin !== location.origin) return
    url.searchParams.set('lang', code)
    link.href = url
  })
  document.querySelectorAll('[data-t]').forEach(node => { node.textContent = copy[node.dataset.t] })
  try {
    const response = await fetch('/locales/' + code + '.json')
    if (!response.ok) throw new Error(response.status)
    const localized = await response.json()
    if (revision !== languageRevision) return
    document.querySelectorAll('[data-locale]').forEach(node => { node.textContent = localized[Number(node.dataset.locale)] })
    const categoryStart = localized.length - 4 - catalog.categories.length
    document.querySelectorAll('[data-category]').forEach(node => {
      node.textContent = localized[categoryStart + Number(node.dataset.category)]
    })
    language.setAttribute('aria-label', localized.at(-1))
    document.querySelectorAll('[data-faq-page]').forEach(button => {
      const page = button.textContent
      button.setAttribute('aria-label', code === 'zh' ? '第 ' + page + ' 页' : localized.at(-2) + ' ' + page)
    })
    if (document.querySelector('.content h1')) document.title = document.querySelector('.content h1').textContent + ' | ' + copy.title
  } catch (error) {
    console.error('Unable to load language', code, error)
  }
}
const params = new URLSearchParams(location.search)
const selected = params.get('lang')
apply(Object.hasOwn(words, selected) || Object.hasOwn(extraWords, selected) ? selected : 'en')
language.addEventListener('change', () => {
  apply(language.value)
  params.set('lang', language.value)
  history.replaceState(null, '', '?' + params + location.hash)
})

const faqButtons = [...document.querySelectorAll('[data-faq-page]')]
function showFaqPage(page) {
  for (const button of faqButtons) {
    const active = button.dataset.faqPage === page
    button.setAttribute('aria-pressed', String(active))
    document.getElementById(button.getAttribute('aria-controls')).hidden = !active
  }
}
if (faqButtons.length) {
  const openQuestion = () => {
    const id = location.hash.slice(1)
    const question = /^q[0-9]+$/.test(id) && document.getElementById(id)
    showFaqPage(question ? question.parentElement.id.split('-').at(-1) : '1')
    if (question) {
      question.open = true
      question.scrollIntoView()
    }
  }
  openQuestion()
  addEventListener('hashchange', openQuestion)
  for (const button of faqButtons) button.addEventListener('click', () => showFaqPage(button.dataset.faqPage))
}
