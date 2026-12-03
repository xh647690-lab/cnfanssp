const dictionaries = {
  en: ['Catalog','Categories','Sign up','Spreadsheet','Browse products from CNFansSP and find the original listing before ordering with RizzitGO.','Search','Latest products','View all','Independent catalog','Try jerseys, shoes, hoodies…','Loading CNFansSP catalog…','The catalog is temporarily unavailable.','Open in RizzitGO'],
  'zh-CN': ['商品目录','商品分类','注册','商品清单','浏览 CNFansSP 商品，查看原商品详情后通过 RizzitGO 购买。','搜索','最新商品','查看全部','独立商品目录','搜索球衣、鞋子、卫衣…','正在读取 CNFansSP 目录…','暂时无法读取商品目录。','在 RizzitGO 打开'],
  es: ['Catálogo','Categorías','Registrarse','Guía de compras','Explora los productos de CNFansSP y consulta el anuncio original antes de comprar con RizzitGO.','Buscar','Últimos productos','Ver todos','Catálogo independiente','Busca camisetas, zapatos, sudaderas…','Cargando el catálogo de CNFansSP…','El catálogo no está disponible temporalmente.','Abrir en RizzitGO'],
  de: ['Katalog','Kategorien','Registrieren','Produktliste','Entdecke Produkte von CNFansSP und prüfe das Originalangebot vor der Bestellung mit RizzitGO.','Suchen','Neueste Produkte','Alle anzeigen','Unabhängiger Katalog','Suche nach Trikots, Schuhen, Hoodies…','CNFansSP-Katalog wird geladen…','Der Katalog ist vorübergehend nicht verfügbar.','In RizzitGO öffnen']
};
const keys = ['catalog','categories','signup','heading','intro','search','latest','all','footer','placeholder','loading','error','buy'];
const categoryNames = {
  'zh-CN': {'Shoes':'鞋类','Hoodies/Sweaters':'卫衣与毛衣','T-Shirts':'T 恤','Jackets':'外套','Pants/Shorts':'长裤与短裤','Headwear':'帽饰','Accessories':'配饰','Jersey':'球衣','Electronics':'电子产品','Other Stuff':'其他'},
  es: {'Shoes':'Calzado','Hoodies/Sweaters':'Sudaderas y jerséis','T-Shirts':'Camisetas','Jackets':'Chaquetas','Pants/Shorts':'Pantalones','Headwear':'Gorras y sombreros','Accessories':'Accesorios','Jersey':'Camisetas deportivas','Electronics':'Electrónica','Other Stuff':'Otros'},
  de: {'Shoes':'Schuhe','Hoodies/Sweaters':'Hoodies und Pullover','T-Shirts':'T-Shirts','Jackets':'Jacken','Pants/Shorts':'Hosen und Shorts','Headwear':'Kopfbedeckungen','Accessories':'Accessoires','Jersey':'Trikots','Electronics':'Elektronik','Other Stuff':'Sonstiges'}
};
const language = document.querySelector('#language');
const prefixes = {'zh-CN':'/zh', es:'/es', de:'/de', en:''};
language.value = document.documentElement.lang;
const status = document.querySelector('#status');
let state = 'loading';
let categories = [];
function link(href, label, className) {
  const element = document.createElement('a');
  element.href = href;
  element.textContent = label;
  if (className) element.className = className;
  return element;
}
function localize() {
  document.documentElement.lang = language.value;
  const copy = Object.fromEntries(keys.map((key, i) => [key, dictionaries[language.value][i]]));
  document.querySelectorAll('[data-text]').forEach(el => { el.textContent = copy[el.dataset.text]; });
  const search = document.querySelector('[type=search]');
  if (search) {
    search.placeholder = copy.placeholder;
    search.setAttribute('aria-label', copy.search);
  }
  if (status) status.textContent = copy[state] || '';
  const chips = document.querySelector('#chips');
  if (chips) chips.replaceChildren(...categories.map(item => link(item.url, categoryNames[language.value]?.[item.title] ?? item.title)));
}
language.addEventListener('change', () => {
  const suffix = location.pathname.replace(/^\/(zh|es|de)(?=\/|$)/, '') || '/';
  location.assign(prefixes[language.value] + suffix + location.hash);
});
function revealQuestion() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
revealQuestion();
window.addEventListener('hashchange', revealQuestion);
function photo(product, lazy) {
  const anchor = link(product.url, '', 'photo');
  const img = document.createElement('img');
  img.src = product.image;
  img.alt = product.title;
  if (lazy) img.loading = 'lazy';
  anchor.append(img);
  return anchor;
}
localize();
if (status) try {
  const response = await fetch('/catalog.json');
  if (!response.ok) throw Error('Catalog unavailable');
  const catalog = await response.json();
  categories = catalog.categories;
  document.querySelector('#mosaic')?.append(...catalog.products.slice(0,3).map(product => photo(product, false)));
  const grid = document.querySelector('#grid');
  const limit = document.querySelector('[data-catalog-page]') ? 12 : 6;
  for (const product of grid ? catalog.products.slice(0, limit) : []) {
    const card = document.createElement('article');
    card.className = 'card';
    const body = document.createElement('div');
    body.className = 'card-body';
    body.append(link(product.url, product.title, 'title'));
    if (product.price) {
      const price = document.createElement('span');
      price.className = 'price';
      price.textContent = 'CNY ' + product.price;
      body.append(price);
    }
    if (product.buy) {
      const buy = link(product.buy, '', 'buy');
      buy.dataset.text = 'buy';
      body.append(buy);
    }
    card.append(photo(product, true), body);
    grid.append(card);
  }
  state = 'ready';
} catch {
  state = 'error';
}
localize();
