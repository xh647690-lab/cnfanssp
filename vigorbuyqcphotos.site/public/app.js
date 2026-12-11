// Order: catalog, intro, search, categories, recent, all, join, source, detail, buy, loading, error.
const strings = {
en:['Spreadsheet','Explore products from CNFansSP.','Search','Categories','Latest products','View all','Join VigorBuy','Data from','Details','Buy on VigorBuy','Loading catalog…','Catalog unavailable.'],
zh:['商品目录','浏览来自 CNFansSP 的商品。','搜索','分类','最新商品','查看全部','注册 VigorBuy','数据来自','查看详情','在 VigorBuy 购买','正在加载商品…','暂时无法读取商品。'],
ja:['商品一覧','CNFansSP の商品を探す。','検索','カテゴリー','新着商品','すべて見る','VigorBuy に登録','データ提供','詳細','VigorBuy で購入','読み込み中…','商品一覧を取得できません。'],
ko:['상품 목록','CNFansSP 상품을 둘러보세요.','검색','카테고리','신상품','모두 보기','VigorBuy 가입','데이터 출처','상세 정보','VigorBuy에서 구매','불러오는 중…','상품 목록을 불러올 수 없습니다.'],
es:['Catálogo','Explora productos de CNFansSP.','Buscar','Categorías','Novedades','Ver todo','Regístrate en VigorBuy','Datos de','Detalles','Comprar en VigorBuy','Cargando catálogo…','Catálogo no disponible.'],
fr:['Catalogue','Découvrez les produits de CNFansSP.','Rechercher','Catégories','Nouveautés','Tout voir','Inscription VigorBuy','Données de','Détails','Acheter sur VigorBuy','Chargement…','Catalogue indisponible.'],
de:['Katalog','Entdecke Produkte von CNFansSP.','Suchen','Kategorien','Neuste Produkte','Alle anzeigen','Bei VigorBuy registrieren','Daten von','Details','Bei VigorBuy kaufen','Katalog lädt…','Katalog nicht verfügbar.'],
it:['Catalogo','Esplora i prodotti di CNFansSP.','Cerca','Categorie','Ultimi prodotti','Vedi tutti','Iscriviti a VigorBuy','Dati da','Dettagli','Compra su VigorBuy','Caricamento…','Catalogo non disponibile.'],
pt:['Catálogo','Explore produtos do CNFansSP.','Pesquisar','Categorias','Produtos recentes','Ver tudo','Registre-se na VigorBuy','Dados de','Detalhes','Comprar na VigorBuy','Carregando…','Catálogo indisponível.'],
nl:['Catalogus','Bekijk producten van CNFansSP.','Zoeken','Categorieën','Nieuwe producten','Alles bekijken','Registreren bij VigorBuy','Gegevens van','Details','Kopen bij VigorBuy','Catalogus laden…','Catalogus niet beschikbaar.'],
pl:['Katalog','Przeglądaj produkty z CNFansSP.','Szukaj','Kategorie','Najnowsze produkty','Zobacz wszystko','Dołącz do VigorBuy','Dane z','Szczegóły','Kup w VigorBuy','Ładowanie…','Katalog niedostępny.'],
ro:['Catalog','Explorează produsele de pe CNFansSP.','Caută','Categorii','Produse noi','Vezi toate','Înscrie-te la VigorBuy','Date de la','Detalii','Cumpără pe VigorBuy','Se încarcă…','Catalog indisponibil.'],
sv:['Katalog','Utforska produkter från CNFansSP.','Sök','Kategorier','Senaste produkter','Visa alla','Registrera dig på VigorBuy','Data från','Detaljer','Köp hos VigorBuy','Laddar…','Katalogen är inte tillgänglig.'],
da:['Katalog','Se produkter fra CNFansSP.','Søg','Kategorier','Nyeste produkter','Vis alle','Tilmeld dig VigorBuy','Data fra','Detaljer','Køb hos VigorBuy','Indlæser…','Kataloget er utilgængeligt.'],
fi:['Tuoteluettelo','Selaa CNFansSP:n tuotteita.','Hae','Tuoteryhmät','Uusimmat tuotteet','Näytä kaikki','Rekisteröidy VigorBuyhin','Tiedot','Tiedot','Osta VigorBuysta','Ladataan…','Luettelo ei ole käytettävissä.'],
el:['Κατάλογος','Δείτε προϊόντα από το CNFansSP.','Αναζήτηση','Κατηγορίες','Νέα προϊόντα','Προβολή όλων','Εγγραφή στο VigorBuy','Δεδομένα από','Λεπτομέρειες','Αγορά στο VigorBuy','Φόρτωση…','Ο κατάλογος δεν είναι διαθέσιμος.'],
cs:['Katalog','Prohlédněte si produkty z CNFansSP.','Hledat','Kategorie','Nejnovější produkty','Zobrazit vše','Registrace na VigorBuy','Data z','Podrobnosti','Koupit na VigorBuy','Načítání…','Katalog není dostupný.'],
hu:['Termékkatalógus','Böngéssz a CNFansSP termékei között.','Keresés','Kategóriák','Legújabb termékek','Összes megtekintése','Regisztráció a VigorBuyra','Adatok innen','Részletek','Vásárlás a VigorBuyon','Betöltés…','A katalógus nem érhető el.'],
tr:['Ürün kataloğu','CNFansSP ürünlerini keşfedin.','Ara','Kategoriler','Yeni ürünler','Tümünü gör','VigorBuy’a kaydol','Veri kaynağı','Ayrıntılar','VigorBuy’da satın al','Yükleniyor…','Katalog kullanılamıyor.'],
id:['Katalog','Jelajahi produk dari CNFansSP.','Cari','Kategori','Produk terbaru','Lihat semua','Daftar ke VigorBuy','Data dari','Detail','Beli di VigorBuy','Memuat…','Katalog tidak tersedia.'],
th:['แคตตาล็อก','เลือกดูสินค้าจาก CNFansSP','ค้นหา','หมวดหมู่','สินค้าล่าสุด','ดูทั้งหมด','สมัคร VigorBuy','ข้อมูลจาก','รายละเอียด','ซื้อบน VigorBuy','กำลังโหลด…','ไม่สามารถโหลดแคตตาล็อกได้'],
vi:['Danh mục','Khám phá sản phẩm từ CNFansSP.','Tìm kiếm','Phân loại','Sản phẩm mới','Xem tất cả','Đăng ký VigorBuy','Dữ liệu từ','Chi tiết','Mua trên VigorBuy','Đang tải…','Không thể tải danh mục.'],
};
const categoryNames = {
en:'Shoes|Sweatshirts|T-shirts|Jackets|Pants & shorts|Headwear|Accessories|Short sets|Electronics|Other|Jerseys',
zh:'鞋类|卫衣|T 恤|夹克|长裤与短裤|帽饰|配饰|短装套装|电子产品|其他|球衣',
ja:'靴|スウェット|Tシャツ|ジャケット|パンツ・ショーツ|帽子|アクセサリー|ショートセット|家電|その他|ユニフォーム',
ko:'신발|스웨트셔츠|티셔츠|재킷|바지·반바지|모자|액세서리|반바지 세트|전자제품|기타|유니폼',
es:'Calzado|Sudaderas|Camisetas|Chaquetas|Pantalones y shorts|Gorras|Accesorios|Conjuntos cortos|Electrónica|Otros|Camisetas deportivas',
fr:'Chaussures|Sweats|T-shirts|Vestes|Pantalons et shorts|Chapeaux|Accessoires|Ensembles courts|Électronique|Autres|Maillots',
de:'Schuhe|Sweatshirts|T-Shirts|Jacken|Hosen und Shorts|Kopfbedeckungen|Accessoires|Kurze Sets|Elektronik|Sonstiges|Trikots',
it:'Scarpe|Felpe|Magliette|Giacche|Pantaloni e shorts|Cappelli|Accessori|Completi corti|Elettronica|Altro|Maglie sportive',
pt:'Calçados|Moletons|Camisetas|Jaquetas|Calças e shorts|Chapéus|Acessórios|Conjuntos curtos|Eletrônicos|Outros|Camisas esportivas',
nl:'Schoenen|Sweaters|T-shirts|Jassen|Broeken en shorts|Hoofddeksels|Accessoires|Korte sets|Elektronica|Overig|Sportshirts',
pl:'Buty|Bluzy|Koszulki|Kurtki|Spodnie i szorty|Nakrycia głowy|Akcesoria|Krótkie zestawy|Elektronika|Inne|Koszulki sportowe',
ro:'Încălțăminte|Hanorace|Tricouri|Jachete|Pantaloni și șorturi|Șepci|Accesorii|Seturi scurte|Electronice|Altele|Tricouri sportive',
sv:'Skor|Sweatshirts|T-tröjor|Jackor|Byxor och shorts|Huvudbonader|Accessoarer|Korta set|Elektronik|Övrigt|Matchtröjor',
da:'Sko|Sweatshirts|T-shirts|Jakker|Bukser og shorts|Hovedbeklædning|Tilbehør|Korte sæt|Elektronik|Andet|Spilletrøjer',
fi:'Kengät|Collegepaidat|T-paidat|Takit|Housut ja shortsit|Päähineet|Asusteet|Lyhyet setit|Elektroniikka|Muut|Pelipaidat',
el:'Παπούτσια|Φούτερ|Μπλουζάκια|Μπουφάν|Παντελόνια και σορτς|Καπέλα|Αξεσουάρ|Κοντά σετ|Ηλεκτρονικά|Άλλα|Αθλητικές φανέλες',
cs:'Boty|Mikiny|Trička|Bundy|Kalhoty a kraťasy|Pokrývky hlavy|Doplňky|Krátké soupravy|Elektronika|Ostatní|Dresy',
hu:'Cipők|Pulóverek|Pólók|Dzsekik|Nadrágok és rövidnadrágok|Fejfedők|Kiegészítők|Rövid szettek|Elektronika|Egyéb|Mezek',
tr:'Ayakkabı|Sweatshirt|Tişört|Ceket|Pantolon ve şort|Şapka|Aksesuar|Kısa takımlar|Elektronik|Diğer|Forma',
id:'Sepatu|Sweter|Kaus|Jaket|Celana dan celana pendek|Penutup kepala|Aksesori|Set pendek|Elektronik|Lainnya|Jersi',
th:'รองเท้า|เสื้อสเวตเตอร์|เสื้อยืด|เสื้อแจ็กเก็ต|กางเกงขายาวและขาสั้น|หมวก|เครื่องประดับ|ชุดขาสั้น|อิเล็กทรอนิกส์|อื่น ๆ|เสื้อกีฬา',
vi:'Giày|Áo nỉ|Áo thun|Áo khoác|Quần dài và quần ngắn|Mũ|Phụ kiện|Bộ đồ ngắn|Đồ điện tử|Khác|Áo đấu',
};

const extra = {
  en:['Shorts','Help center','Shipping calculator'],
  zh:['短裤','帮助中心','运费计算器'],
  ja:['ショートパンツ','ヘルプセンター','送料計算ツール'],
  ko:['반바지','도움말 센터','배송비 계산기'],
  es:['Pantalones cortos','Centro de ayuda','Calculadora de envío'],
  fr:['Shorts','Centre d’aide','Calculateur de livraison'],
  de:['Shorts','Hilfe-Center','Versandkostenrechner'],
  it:['Pantaloncini','Centro assistenza','Calcolatore di spedizione'],
  pt:['Shorts','Central de ajuda','Calculadora de frete'],
  nl:['Korte broeken','Helpcentrum','Verzendcalculator'],
  pl:['Szorty','Centrum pomocy','Kalkulator wysyłki'],
  ro:['Pantaloni scurți','Centru de ajutor','Calculator de livrare'],
  sv:['Shorts','Hjälpcenter','Fraktkalkylator'],
  da:['Shorts','Hjælpecenter','Fragtberegner'],
  fi:['Shortsit','Ohjekeskus','Toimituslaskuri'],
  el:['Σορτς','Κέντρο βοήθειας','Υπολογιστής μεταφορικών'],
  cs:['Kraťasy','Centrum nápovědy','Kalkulačka dopravy'],
  hu:['Rövidnadrág','Súgóközpont','Szállítási kalkulátor'],
  tr:['Şort','Yardım merkezi','Kargo hesaplayıcı'],
  id:['Celana pendek','Pusat bantuan','Kalkulator ongkir'],
  th:['กางเกงขาสั้น','ศูนย์ช่วยเหลือ','เครื่องคำนวณค่าจัดส่ง'],
  vi:['Quần short','Trung tâm trợ giúp','Công cụ tính phí vận chuyển'],
};

const productGroups = new Map(Object.entries({
  shoe:0, shoes:0, sweatshirt:1, sweatshirts:1, hoodie:1, hoodies:1,
  't-shirt':2, 't-shirts':2, jacket:3, jackets:3, 'pants/shorts':4,
  headwear:5, accessory:6, accessories:6, 'short set':7, 'short sets':7,
  electronics:8, 'other stuff':9, jersey:10, jerseys:10,
}));

function productName(original, locale) {
  if (locale === 'en') return original.trim();
  const name = original.trim();
  const match = /^(.*?)(-\s*\d+)?$/.exec(name);
  const group = match[1].toLowerCase();
  const index = productGroups.get(group);
  const localized = group === 'shorts' ? extra[locale][0] : categoryNames[locale].split('|')[index];
  return localized ? localized + (match[2] ?? '') : name;
}

const keys = 'catalog intro search categories recent all join source detail buy loading error'.split(' ');
const photos = Object.fromEntries(Object.keys(strings).map((code, index) => [code, ['Photos','照片','写真','사진','Fotos','Photos','Fotos','Foto','Fotos','Foto’s','Zdjęcia','Fotografii','Foton','Fotos','Kuvat','Φωτογραφίες','Fotografie','Fotók','Fotoğraflar','Foto','ภาพถ่าย','Ảnh'][index]]));
const select = document.querySelector('#language');
const query = document.querySelector('#query');
const status = document.querySelector('#status');
let catalog;
let state = 'loading';
const copyNodes = [...document.querySelectorAll('[data-copy]')];
const english = new Map(copyNodes.map(node => [node.dataset.copy,node.textContent]));
const translations = new Map();

async function translateEditorial(locale) {
  if (locale !== 'en' && !translations.has(locale)) {
    const response = await fetch('/i18n/' + locale + '.json').catch(() => null);
    if (response?.ok) translations.set(locale, await response.json());
  }
  if (select.value !== locale) return false;
  const localized = translations.get(locale) ?? {};
  const [,help,calculator] = extra[locale];
  const copy = {...localized,help,calculator};
  for (const node of copyNodes) {
    const key = node.dataset.copy;
    node.textContent = copy[key] ?? english.get(key);
  }
  for (const node of document.querySelectorAll('[data-copy-label]')) {
    const value = copy[node.dataset.copyLabel] ?? english.get(node.dataset.copyLabel);
    node.setAttribute('aria-label',value);
  }
  for (const node of document.querySelectorAll('[data-product-name]')) {
    node.textContent = 'CNFansSP · ' + productName(node.dataset.productName, locale);
  }
  const heading = document.querySelector('h1[data-copy]');
  if (heading) document.title = heading.textContent + ' | VigorBuy';
  return true;
}

const switches = [...document.querySelectorAll('[data-panel]')];
const panes = [...document.querySelectorAll('[data-pane]')];
function showPane(active) {
  switches.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.panel === active)));
  panes.forEach(pane => pane.hidden = pane.dataset.pane !== active);
}
switches.forEach(button => button.addEventListener('click', () => showPane(button.dataset.panel)));
function openQuestion() {
  const hash = location.hash.slice(1);
  if (!/^q[0-9]+$/.test(hash)) return;
  const detail = document.getElementById(hash);
  if (!detail) return;
  showPane(detail.closest('[data-pane]').dataset.pane);
  detail.open = true;
  detail.scrollIntoView();
}
window.addEventListener('hashchange', openQuestion);
openQuestion();

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function link(url, content, className) {
  const node = element('a', content, className);
  node.href = url;
  return node;
}

for (const code of Object.keys(strings)) {
  select.add(new Option(new Intl.DisplayNames([code], {type:'language'}).of(code), code));
}
const initial = localStorage.getItem('catalog-language') || navigator.language.split('-')[0];
select.value = Object.hasOwn(strings, initial) ? initial : 'en';

async function render() {
  const locale = select.value;
  if (!await translateEditorial(locale)) return;
  const t = Object.fromEntries(keys.map((key,index) => [key,strings[locale][index]]));
  document.documentElement.lang = locale;
  t.photos = photos[locale];
  if (query) document.title = 'VigorBuy QC ' + t.photos;
  const labels = categoryNames[locale].split('|');
  document.querySelectorAll('[data-category]').forEach(node => node.textContent = labels[Number(node.dataset.category)]);
  document.querySelectorAll('[data-t]').forEach(node => node.textContent = t[node.dataset.t]);
  select.setAttribute('aria-label', select.selectedOptions[0].text);
  if (!query) return;
  query.placeholder = t.search;
  query.setAttribute('aria-label', t.search);
  status.textContent = t[state] ?? '';
  if (!catalog) return;

  function photo(product, lazy) {
    const img = element('img');
    img.src = product.image;
    img.alt = productName(product.name,locale);
    if (lazy) img.loading = 'lazy';
    const anchor = link(product.detail);
    anchor.append(img);
    return anchor;
  }
  const featured = catalog.products.find(product => product.featured);
  if (featured) {
    const feature = element('article', null, 'feature');
    const info = element('div');
    info.append(link(featured.detail, productName(featured.name,locale)), element('div','7632511460'));
    const body = element('div', null, 'body');
    body.append(info, link('https://vigorbuy.com/product/2/7632511460',t.buy,'primary'));
    feature.append(photo(featured, false),body);
    document.querySelector('#feature').replaceChildren(feature);
  }
  document.querySelector('#grid').replaceChildren(...catalog.products.slice(0,12).map(product => {
    const card = element('article',null,'card');
    const body = element('div',null,'body');
    const heading = element('h3');
    heading.append(link(product.detail,productName(product.name,locale)));
    const meta = element('div',null,'meta');
    meta.append(element('span','$'+product.price),link(product.detail,t.detail));
    body.append(heading,meta);
    card.append(photo(product,true),body);
    return card;
  }));
}

select.addEventListener('change', () => {
  localStorage.setItem('catalog-language',select.value);
  void render();
});
await render();
if (query) try {
  const response = await fetch('/api/catalog');
  if (!response.ok) throw new Error('Catalog unavailable');
  catalog = await response.json();
  state = '';
} catch {
  state = 'error';
}
await render();
