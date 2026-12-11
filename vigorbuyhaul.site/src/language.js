const keys = ['catalog','categories','join','intro','placeholder','search','all','shoes','hoodies','shirts','jackets','jerseys','accessories','latest','source','buy','unavailable','language'];
const languages = {
  en: 'English|Catalog|Categories|Sign up|Browse the CNFansSP catalog and open the original product listings.|Product name or ID|Search|View all|Shoes|Sweatshirts|T-shirts|Jackets|Jerseys|Accessories|Latest products|Product source: CNFansSP|Buy on VigorBuy|Open the catalog on CNFansSP|Language',
  zh: '简体中文|商品目录|商品分类|注册|浏览 CNFansSP 商品目录，打开原始商品详情。|商品名称或 ID|搜索|查看全部|鞋类|卫衣|T 恤|夹克|球衣|配饰|最新商品|商品来源：CNFansSP|在 VigorBuy 购买|前往 CNFansSP 查看目录|语言',
  de: 'Deutsch|Katalog|Kategorien|Registrieren|Durchsuche den CNFansSP-Katalog und öffne die ursprünglichen Angebote.|Produktname oder ID|Suchen|Alle ansehen|Schuhe|Sweatshirts|T-Shirts|Jacken|Trikots|Accessoires|Neueste Produkte|Produktquelle: CNFansSP|Bei VigorBuy kaufen|Katalog bei CNFansSP öffnen|Sprache',
  es: 'Español|Catálogo|Categorías|Registrarse|Explora el catálogo de CNFansSP y abre los anuncios originales.|Nombre o ID del producto|Buscar|Ver todo|Calzado|Sudaderas|Camisetas|Chaquetas|Camisetas deportivas|Accesorios|Últimos productos|Fuente de productos: CNFansSP|Comprar en VigorBuy|Abrir catálogo en CNFansSP|Idioma',
  fr: 'Français|Catalogue|Catégories|S’inscrire|Parcourez le catalogue CNFansSP et ouvrez les annonces d’origine.|Nom ou ID du produit|Rechercher|Tout voir|Chaussures|Sweats|T-shirts|Vestes|Maillots|Accessoires|Derniers produits|Source des produits : CNFansSP|Acheter sur VigorBuy|Ouvrir le catalogue CNFansSP|Langue',
  it: 'Italiano|Catalogo|Categorie|Registrati|Sfoglia il catalogo CNFansSP e apri le inserzioni originali.|Nome o ID del prodotto|Cerca|Vedi tutto|Scarpe|Felpe|Magliette|Giacche|Maglie sportive|Accessori|Ultimi prodotti|Fonte dei prodotti: CNFansSP|Compra su VigorBuy|Apri il catalogo su CNFansSP|Lingua',
  pt: 'Português|Catálogo|Categorias|Criar conta|Explore o catálogo CNFansSP e abra os anúncios originais.|Nome ou ID do produto|Pesquisar|Ver tudo|Calçado|Camisolas|T-shirts|Casacos|Camisolas desportivas|Acessórios|Produtos recentes|Fonte dos produtos: CNFansSP|Comprar na VigorBuy|Abrir catálogo no CNFansSP|Idioma',
  nl: 'Nederlands|Catalogus|Categorieën|Registreren|Bekijk de CNFansSP-catalogus en open de oorspronkelijke aanbiedingen.|Productnaam of ID|Zoeken|Alles bekijken|Schoenen|Sweaters|T-shirts|Jassen|Sportshirts|Accessoires|Nieuwste producten|Productbron: CNFansSP|Kopen bij VigorBuy|Catalogus openen op CNFansSP|Taal',
  pl: 'Polski|Katalog|Kategorie|Zarejestruj się|Przeglądaj katalog CNFansSP i otwieraj oryginalne oferty.|Nazwa lub ID produktu|Szukaj|Zobacz wszystko|Buty|Bluzy|Koszulki|Kurtki|Koszulki sportowe|Akcesoria|Najnowsze produkty|Źródło produktów: CNFansSP|Kup w VigorBuy|Otwórz katalog CNFansSP|Język',
  ro: 'Română|Catalog|Categorii|Înregistrare|Explorează catalogul CNFansSP și deschide ofertele originale.|Nume sau ID produs|Caută|Vezi tot|Încălțăminte|Hanorace|Tricouri|Jachete|Tricouri sport|Accesorii|Produse recente|Sursa produselor: CNFansSP|Cumpără pe VigorBuy|Deschide catalogul CNFansSP|Limbă',
  sv: 'Svenska|Katalog|Kategorier|Registrera dig|Bläddra i CNFansSP-katalogen och öppna originalannonserna.|Produktnamn eller ID|Sök|Visa alla|Skor|Sweatshirts|T-shirts|Jackor|Matchtröjor|Accessoarer|Senaste produkterna|Produktkälla: CNFansSP|Köp på VigorBuy|Öppna katalogen på CNFansSP|Språk',
  da: 'Dansk|Katalog|Kategorier|Tilmeld dig|Gennemse CNFansSP-kataloget og åbn de oprindelige annoncer.|Produktnavn eller ID|Søg|Se alle|Sko|Sweatshirts|T-shirts|Jakker|Sportstrøjer|Tilbehør|Nyeste produkter|Produktkilde: CNFansSP|Køb på VigorBuy|Åbn kataloget på CNFansSP|Sprog',
  fi: 'Suomi|Tuoteluettelo|Kategoriat|Rekisteröidy|Selaa CNFansSP:n luetteloa ja avaa alkuperäiset ilmoitukset.|Tuotenimi tai tunniste|Hae|Näytä kaikki|Kengät|Collegepaidat|T-paidat|Takit|Pelipaidat|Asusteet|Uusimmat tuotteet|Tuotteiden lähde: CNFansSP|Osta VigorBuysta|Avaa luettelo CNFansSP:ssä|Kieli',
  cs: 'Čeština|Katalog|Kategorie|Registrace|Prohlédněte si katalog CNFansSP a otevřete původní nabídky.|Název nebo ID produktu|Hledat|Zobrazit vše|Boty|Mikiny|Trička|Bundy|Dresy|Doplňky|Nejnovější produkty|Zdroj produktů: CNFansSP|Koupit na VigorBuy|Otevřít katalog CNFansSP|Jazyk',
  hu: 'Magyar|Katalógus|Kategóriák|Regisztráció|Böngéssz a CNFansSP katalógusában, és nyisd meg az eredeti ajánlatokat.|Terméknév vagy azonosító|Keresés|Összes megtekintése|Cipők|Pulóverek|Pólók|Dzsekik|Mezek|Kiegészítők|Legújabb termékek|Termékforrás: CNFansSP|Vásárlás a VigorBuyon|Katalógus megnyitása a CNFansSP-n|Nyelv',
  el: 'Ελληνικά|Κατάλογος|Κατηγορίες|Εγγραφή|Περιηγηθείτε στον κατάλογο του CNFansSP και ανοίξτε τις αρχικές αγγελίες.|Όνομα ή ID προϊόντος|Αναζήτηση|Προβολή όλων|Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Αθλητικές φανέλες|Αξεσουάρ|Νεότερα προϊόντα|Πηγή προϊόντων: CNFansSP|Αγορά στο VigorBuy|Άνοιγμα καταλόγου στο CNFansSP|Γλώσσα',
  tr: 'Türkçe|Katalog|Kategoriler|Kaydol|CNFansSP kataloğuna göz at ve orijinal ilanları aç.|Ürün adı veya kimliği|Ara|Tümünü gör|Ayakkabılar|Sweatshirtler|Tişörtler|Ceketler|Formalar|Aksesuarlar|En yeni ürünler|Ürün kaynağı: CNFansSP|VigorBuy’da satın al|CNFansSP kataloğunu aç|Dil',
  ja: '日本語|商品カタログ|カテゴリー|登録|CNFansSP のカタログから元の商品ページを開けます。|商品名または ID|検索|すべて表示|靴|スウェット|Tシャツ|ジャケット|ユニフォーム|アクセサリー|新着商品|商品データ：CNFansSP|VigorBuy で購入|CNFansSP のカタログを開く|言語',
  ko: '한국어|상품 목록|카테고리|가입|CNFansSP 상품 목록을 둘러보고 원본 상품 페이지를 여세요.|상품명 또는 ID|검색|전체 보기|신발|스웨트셔츠|티셔츠|재킷|유니폼|액세서리|최신 상품|상품 출처: CNFansSP|VigorBuy에서 구매|CNFansSP 상품 목록 열기|언어',
  id: 'Indonesia|Katalog|Kategori|Daftar|Jelajahi katalog CNFansSP dan buka halaman produk aslinya.|Nama atau ID produk|Cari|Lihat semua|Sepatu|Sweter|Kaus|Jaket|Jersi|Aksesori|Produk terbaru|Sumber produk: CNFansSP|Beli di VigorBuy|Buka katalog CNFansSP|Bahasa',
  vi: 'Tiếng Việt|Danh mục|Phân loại|Đăng ký|Duyệt danh mục CNFansSP và mở trang sản phẩm gốc.|Tên hoặc ID sản phẩm|Tìm kiếm|Xem tất cả|Giày|Áo nỉ|Áo thun|Áo khoác|Áo đấu|Phụ kiện|Sản phẩm mới nhất|Nguồn sản phẩm: CNFansSP|Mua trên VigorBuy|Mở danh mục CNFansSP|Ngôn ngữ',
  th: 'ไทย|แค็ตตาล็อก|หมวดหมู่|สมัครสมาชิก|เรียกดูแค็ตตาล็อก CNFansSP และเปิดหน้ารายการสินค้าต้นฉบับ|ชื่อหรือรหัสสินค้า|ค้นหา|ดูทั้งหมด|รองเท้า|เสื้อสเวตเชิ้ต|เสื้อยืด|แจ็กเก็ต|เสื้อกีฬา|เครื่องประดับ|สินค้าล่าสุด|แหล่งข้อมูลสินค้า: CNFansSP|ซื้อผ่าน VigorBuy|เปิดแค็ตตาล็อก CNFansSP|ภาษา'
};

const navigation = {
  en:'Home|FAQ|Guides|Sources|Page not found',
  zh:'首页|常见问题|指南|参考来源|找不到该页面',
  de:'Startseite|FAQ|Ratgeber|Quellen|Seite nicht gefunden',
  es:'Inicio|Preguntas frecuentes|Guías|Fuentes|Página no encontrada',
  fr:'Accueil|Questions fréquentes|Guides|Sources|Page introuvable',
  it:'Home|Domande frequenti|Guide|Fonti|Pagina non trovata',
  pt:'Início|Perguntas frequentes|Guias|Fontes|Página não encontrada',
  nl:'Home|Veelgestelde vragen|Gidsen|Bronnen|Pagina niet gevonden',
  pl:'Strona główna|Częste pytania|Poradniki|Źródła|Nie znaleziono strony',
  ro:'Acasă|Întrebări frecvente|Ghiduri|Surse|Pagina nu a fost găsită',
  sv:'Hem|Vanliga frågor|Guider|Källor|Sidan hittades inte',
  da:'Forside|Ofte stillede spørgsmål|Vejledninger|Kilder|Siden blev ikke fundet',
  fi:'Etusivu|Usein kysyttyä|Oppaat|Lähteet|Sivua ei löytynyt',
  cs:'Úvod|Časté dotazy|Průvodci|Zdroje|Stránka nenalezena',
  hu:'Kezdőlap|Gyakori kérdések|Útmutatók|Források|Az oldal nem található',
  el:'Αρχική|Συχνές ερωτήσεις|Οδηγοί|Πηγές|Η σελίδα δεν βρέθηκε',
  tr:'Ana sayfa|Sık sorulan sorular|Rehberler|Kaynaklar|Sayfa bulunamadı',
  ja:'ホーム|よくある質問|ガイド|参考資料|ページが見つかりません',
  ko:'홈|자주 묻는 질문|가이드|출처|페이지를 찾을 수 없습니다',
  id:'Beranda|Pertanyaan umum|Panduan|Sumber|Halaman tidak ditemukan',
  vi:'Trang chủ|Câu hỏi thường gặp|Hướng dẫn|Nguồn|Không tìm thấy trang',
  th:'หน้าแรก|คำถามที่พบบ่อย|คู่มือ|แหล่งข้อมูล|ไม่พบหน้า'
};

const productTypes = {
  en:'Electronics|Other products|Shorts|Pants/Shorts',
  zh:'电子产品|其他商品|短裤|长裤／短裤',
  de:'Elektronik|Andere Produkte|Kurze Hosen|Hosen und Shorts',
  es:'Electrónica|Otros productos|Pantalones cortos|Pantalones y shorts',
  fr:'Électronique|Autres produits|Shorts|Pantalons et shorts',
  it:'Elettronica|Altri prodotti|Pantaloncini|Pantaloni e pantaloncini',
  pt:'Eletrónica|Outros produtos|Calções|Calças e calções',
  nl:'Elektronica|Overige producten|Korte broeken|Broeken en shorts',
  pl:'Elektronika|Inne produkty|Krótkie spodenki|Spodnie i szorty',
  ro:'Electronice|Alte produse|Pantaloni scurți|Pantaloni lungi și scurți',
  sv:'Elektronik|Övriga produkter|Shorts|Byxor och shorts',
  da:'Elektronik|Andre produkter|Shorts|Bukser og shorts',
  fi:'Elektroniikka|Muut tuotteet|Shortsit|Housut ja shortsit',
  cs:'Elektronika|Ostatní produkty|Kraťasy|Kalhoty a kraťasy',
  hu:'Elektronika|Egyéb termékek|Rövidnadrágok|Nadrágok és rövidnadrágok',
  el:'Ηλεκτρονικά|Άλλα προϊόντα|Σορτς|Παντελόνια και σορτς',
  tr:'Elektronik|Diğer ürünler|Şortlar|Pantolonlar ve şortlar',
  ja:'電子機器|その他の商品|ショートパンツ|ロングパンツ・ショートパンツ',
  ko:'전자제품|기타 상품|반바지|바지 및 반바지',
  id:'Elektronik|Produk lainnya|Celana pendek|Celana panjang dan pendek',
  vi:'Đồ điện tử|Sản phẩm khác|Quần đùi|Quần dài và quần đùi',
  th:'อุปกรณ์อิเล็กทรอนิกส์|สินค้าอื่น ๆ|กางเกงขาสั้น|กางเกงขายาวและขาสั้น'
};

const menu = document.querySelector('#language');
const trigger = menu.querySelector('summary');
const list = document.querySelector('#language-list');
const editorial = [...document.querySelectorAll('[data-copy]')].map(node => [node, node.textContent]);
const products = [...document.querySelectorAll('[data-product-type]')].map(node => [node, node.textContent]);
const status = menu.querySelector('.language-status');
const translations = new Map();
const allKeys = [...keys,'home','faq','guides','references','notFound','electronics','otherProducts','shorts','pantsShorts'];
let requestNumber = 0;

for (const [code, row] of Object.entries(languages)) {
  const button = document.createElement('button');
  button.type = 'button';
  button.lang = code;
  button.dataset.language = code;
  button.textContent = row.split('|')[0];
  list.append(button);
}

function renderLanguage(code, translatedCopy) {
  const [name, ...labels] = languages[code].split('|');
  const values = [...labels, ...navigation[code].split('|'), ...productTypes[code].split('|')];
  const strings = Object.fromEntries(allKeys.map((key, index) => [key, values[index]]));
  document.documentElement.lang = code;
  trigger.textContent = name;
  trigger.setAttribute('aria-label', strings.language);
  for (const button of list.children) button.setAttribute('aria-pressed', String(button.dataset.language === code));
  for (const node of document.querySelectorAll('[data-t]')) node.textContent = strings[node.dataset.t];
  for (const search of document.querySelectorAll('[data-placeholder]')) {
    search.placeholder = strings.placeholder;
    search.setAttribute('aria-label', strings.placeholder);
  }
  for (const [node, english] of editorial) {
    node.lang = code;
    node.textContent = code === 'zh' ? node.dataset.zh : code === 'en' ? english : translatedCopy[node.dataset.copy];
  }
  for (const [node, original] of products) {
    node.textContent = code === 'en' ? original : strings[node.dataset.productType] + ' ' + node.dataset.productNumber;
  }
  const heading = document.querySelector('h1');
  if (heading) {
    const title = heading.textContent.trim();
    document.title = title.startsWith('VigorBuy') ? title : 'VigorBuy · ' + title;
  }
  const summary = document.querySelector('.page-head p, .hero p[data-t="intro"]');
  const description = document.querySelector('meta[name="description"]');
  if (description) description.content = summary?.textContent.trim() || document.title;
}

function savedLanguage() {
  try { return localStorage.getItem('vigorbuy-language'); } catch { return null; }
}
async function switchLanguage(code, clicked = false) {
  const currentRequest = ++requestNumber;
  status.hidden = true;
  menu.setAttribute('aria-busy', 'true');

  try {
    let translatedCopy = translations.get(code);
    if (editorial.length && code !== 'en' && code !== 'zh' && !translatedCopy) {
      const response = await fetch('/locales/' + code + '.json');
      if (!response.ok) throw new Error('Translation unavailable');
      translatedCopy = await response.json();
      if (!editorial.every(([node]) => typeof translatedCopy[node.dataset.copy] === 'string')) {
        throw new Error('Incomplete translation');
      }
      translations.set(code, translatedCopy);
    }
    if (currentRequest !== requestNumber) return;
    renderLanguage(code, translatedCopy);
    try { localStorage.setItem('vigorbuy-language', code); } catch {}
    if (clicked) {
      menu.open = false;
      trigger.focus();
    }
  } catch {
    if (currentRequest === requestNumber) {
      status.textContent = 'Could not load the selected language. Please try again.';
      status.hidden = false;
    }
  } finally {
    if (currentRequest === requestNumber) menu.removeAttribute('aria-busy');
  }
}

const saved = savedLanguage();
switchLanguage(Object.hasOwn(languages, saved) ? saved : 'en');
list.addEventListener('click', event => {
  const code = event.target.closest('button')?.dataset.language;
  if (code) switchLanguage(code, true);
});

document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
menu.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    trigger.focus();
  }
});
function showQuestionFromHash() {
  const item = document.getElementById(window.location.hash.slice(1));
  if (item?.matches('.faq-item')) item.open = true;
}
window.addEventListener('hashchange', showQuestionFromHash);
showQuestionFromHash();
