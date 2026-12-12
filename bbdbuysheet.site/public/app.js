import { translations, categoryNames, pageLabels, siteLabels } from './locale.js';

const states = {
  en: ['Loading CNFansSP products…', 'CNFansSP products are temporarily unavailable.'],
  zh: ['正在读取 CNFansSP 商品…', 'CNFansSP 商品暂时无法读取。'],
  es: ['Cargando productos de CNFansSP…', 'Los productos de CNFansSP no están disponibles temporalmente.'],
  fr: ['Chargement des produits CNFansSP…', 'Les produits CNFansSP sont temporairement indisponibles.'],
  de: ['CNFansSP-Produkte werden geladen…', 'CNFansSP-Produkte sind vorübergehend nicht verfügbar.'],
  it: ['Caricamento dei prodotti CNFansSP…', 'I prodotti CNFansSP sono temporaneamente indisponibili.'],
  pt: ['A carregar produtos da CNFansSP…', 'Os produtos da CNFansSP estão temporariamente indisponíveis.'],
  nl: ['CNFansSP-producten laden…', 'CNFansSP-producten zijn tijdelijk niet beschikbaar.'],
  pl: ['Wczytywanie produktów CNFansSP…', 'Produkty CNFansSP są tymczasowo niedostępne.'],
  ro: ['Se încarcă produsele CNFansSP…', 'Produsele CNFansSP sunt temporar indisponibile.'],
  sv: ['Läser in CNFansSP-produkter…', 'CNFansSP-produkter är tillfälligt otillgängliga.'],
  da: ['Indlæser produkter fra CNFansSP…', 'Produkter fra CNFansSP er midlertidigt utilgængelige.'],
  fi: ['Ladataan CNFansSP:n tuotteita…', 'CNFansSP:n tuotteet ovat tilapäisesti poissa saatavilta.'],
  el: ['Φόρτωση προϊόντων CNFansSP…', 'Τα προϊόντα CNFansSP δεν είναι προσωρινά διαθέσιμα.'],
  cs: ['Načítáme produkty CNFansSP…', 'Produkty CNFansSP jsou dočasně nedostupné.'],
  hu: ['CNFansSP-termékek betöltése…', 'A CNFansSP-termékek átmenetileg nem érhetők el.'],
  tr: ['CNFansSP ürünleri yükleniyor…', 'CNFansSP ürünleri geçici olarak kullanılamıyor.'],
  ja: ['CNFansSP の商品を読み込み中…', 'CNFansSP の商品は一時的に表示できません。'],
  ko: ['CNFansSP 상품을 불러오는 중…', 'CNFansSP 상품을 일시적으로 불러올 수 없습니다.'],
  id: ['Memuat produk CNFansSP…', 'Produk CNFansSP tidak tersedia untuk sementara.'],
  vi: ['Đang tải sản phẩm CNFansSP…', 'Sản phẩm CNFansSP tạm thời không khả dụng.'],
  th: ['กำลังโหลดสินค้า CNFansSP…', 'ไม่สามารถแสดงสินค้า CNFansSP ได้ชั่วคราว'],
};
const language = document.querySelector('#language');
const search = document.querySelector('[name=keywords]');
const status = document.querySelector('#status');
const grid = document.querySelector('#products');
const labels = document.querySelectorAll('[data-t]');
const categories = [...document.querySelectorAll('[data-category]')];
const uiKeys = ['buy','faq','guides','official','seller','sources','previous','next'];
const originalCategories = categories.map(node => node.textContent);
const editorial = JSON.parse(document.querySelector('#editorial-locales')?.textContent ?? '{}');
const editorialNodes = [...document.querySelectorAll('[data-copy-key]')].map(node => [node,node.textContent]);
const brand = document.querySelector('.brand');
const appName = document.querySelector('[data-app-name]');
const metaDescription = document.querySelector('meta[name="description"]');
const articleTitles = document.querySelectorAll('.article h1');
const articleDecks = document.querySelectorAll('.article .deck');
let state = 'loading';

function translate(code) {
  if (!Object.hasOwn(translations,code)) code = 'en';
  const copy = translations[code][1].split('|');
  document.documentElement.lang = code;
  language.value = code;
  const [siteTitle, languageLabel] = siteLabels[code];
  language.setAttribute('aria-label', languageLabel);
  brand.setAttribute('aria-label',siteTitle);
  if (appName) appName.textContent = siteTitle;
  for (const [node, english] of editorialNodes) {
    node.textContent = editorial[code]?.[node.dataset.copyKey] ?? english;
  }
  if (search) {
    search.placeholder = copy[6];
    search.setAttribute('aria-label',copy[6]);
  }
  const local = pageLabels[code].split('|');
  document.querySelectorAll('[data-ui]').forEach(node => {
    node.textContent = local[uiKeys.indexOf(node.dataset.ui)];
  });
  const articleIndex = code === 'zh' ? 1 : 0;
  const articleHeading = articleTitles[articleIndex];
  if (metaDescription && articleDecks[articleIndex]) {
    metaDescription.setAttribute('content',articleDecks[articleIndex].textContent);
  }
  const route = document.body.dataset.page;
  const title = articleHeading?.textContent ?? ({catalog:copy[8], categories:copy[1], register:copy[3], buy:local[0], faq:local[1], guides:local[2]})[route];
  document.title = title ? title + ' | ' + siteTitle : siteTitle;
  labels.forEach(node => node.textContent = copy[Number(node.dataset.t)]);
  const names = categoryNames[code]?.split('|') ?? originalCategories;
  categories.forEach((node,index) => node.textContent = names[index]);
  if (status) status.textContent = state === 'ready' ? '' : states[code][state === 'loading' ? 0 : 1];
}

language.addEventListener('change', () => {
  try { localStorage.setItem('bbdbuy-language', language.value); } catch {}
  translate(language.value);
});
let saved;
try { saved = localStorage.getItem('bbdbuy-language'); } catch {}
function paginate(list) {
  const items = [...list.querySelectorAll('[data-entry]')];
  const size = Number(list.dataset.pager);
  const controls = document.createElement('div');
  controls.className = 'pager';
  const previous = document.createElement('button');
  previous.dataset.ui = 'previous';
  const next = document.createElement('button');
  next.dataset.ui = 'next';
  const count = document.createElement('span');
  count.setAttribute('aria-live','polite');
  controls.append(previous,count,next);
  list.after(controls);
  const last = Math.ceil(items.length / size) - 1;
  let page = 0;
  function show(index) {
    page = index;
    items.forEach((item,i) => item.hidden = Math.floor(i/size) !== page);
    previous.disabled = page === 0;
    next.disabled = page === last;
    count.textContent = (page + 1) + ' / ' + (last + 1);
  }
  previous.addEventListener('click', () => show(page - 1));
  next.addEventListener('click', () => show(page + 1));
  function revealAnchor() {
    const target = items.find(item => item.id && '#' + item.id === location.hash);
    if (!target) return false;
    show(Math.floor(items.indexOf(target) / size));
    target.open = true;
    target.scrollIntoView({block:'start'});
    return true;
  }
  if (!revealAnchor()) show(0);
  addEventListener('hashchange',revealAnchor);
}
document.querySelectorAll('[data-pager]').forEach(paginate);
translate(saved ?? 'en');

function card(product) {
  const link = document.createElement('a');
  link.className = 'product';
  link.href = product.detail;
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = '';
  image.loading = 'lazy';
  image.addEventListener('error', () => image.remove(), {once:true});
  const copy = document.createElement('div');
  const name = document.createElement('h3');
  name.textContent = product.name;
  const price = document.createElement('p');
  price.textContent = product.price;
  copy.append(name,price);
  link.append(image,copy);
  return link;
}

if (grid) {
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw new Error('Catalogue unavailable');
    const { products } = await response.json();
    const visible = document.body.dataset.page === 'catalog' ? products.slice(0,8) : products.slice(0,6);
    grid.replaceChildren(...visible.map(card));
    state = 'ready';
  } catch {
    state = 'unavailable';
  }
  translate(language.value);
}
