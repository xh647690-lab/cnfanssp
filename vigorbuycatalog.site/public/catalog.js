import {languages} from './translations.js';

const element = id => document.getElementById(id);
const select = element('language');
const languageStatus = element('language-status');
const contentNodes = [...document.querySelectorAll('[data-translate]')];
const contentCache = new Map([['en', {}]]);
let locale = 'en';
let requestedLocale = 'en';
let content = {};
let catalog;

select.replaceChildren(...Object.entries(languages).map(([code,{name}]) => new Option(name,code)));
select.addEventListener('change', () => switchLanguage(select.value));

let savedLocale;
try { savedLocale = localStorage.getItem('vigorbuy-240-language'); } catch {}
if (savedLocale && Object.hasOwn(languages,savedLocale)) {
  select.value = savedLocale;
  switchLanguage(savedLocale);
}
if (element('status')) loadCatalog();

async function switchLanguage(nextLocale) {
  requestedLocale = nextLocale;
  languageStatus.textContent = '';
  try {
    const nextContent = await getContent(nextLocale);
    if (requestedLocale !== nextLocale) return;
    locale = nextLocale;
    content = nextContent;
    applyLanguage();
    if (catalog) renderCatalog(catalog);
    try { localStorage.setItem('vigorbuy-240-language',locale); } catch {}
  } catch {
    if (requestedLocale !== nextLocale) return;
    select.value = locale;
    languageStatus.textContent = translate('The selected language could not be loaded.');
  }
}

async function getContent(code) {
  if (contentCache.has(code)) return contentCache.get(code);
  const response = await fetch('/locales/' + encodeURIComponent(code) + '.json');
  if (!response.ok) throw new Error('Missing locale');
  const dictionary = await response.json();
  if (contentNodes.some(node => !dictionary[node.dataset.translate])) {
    throw new Error('Incomplete locale');
  }
  contentCache.set(code,dictionary);
  return dictionary;
}

function translate(text) {
  return content[text] ?? text;
}

function openLinkedQuestion() {
  const target = element(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange', openLinkedQuestion);
if (location.hash) openLinkedQuestion();

async function loadCatalog() {
  try {
    const response = await fetch('/catalog.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    catalog = await response.json();
    renderCatalog(catalog);
    element('status').hidden = true;
  } catch {
    element('status').dataset.i = 'unavailable';
    applyLanguage();
  }
}

function applyLanguage() {
  const {copy} = languages[locale];
  document.documentElement.lang = locale;
  for (const node of contentNodes) node.textContent = translate(node.dataset.translate);
  document.querySelectorAll('[data-i]').forEach(node => { node.textContent = copy[node.dataset.i]; });
  document.querySelectorAll('[data-placeholder]').forEach(node => { node.placeholder = copy[node.dataset.placeholder]; });
  const page = document.body.dataset.page;
  const title = document.querySelector('.guide h1');
  const brand = 'VigorBuy ' + copy.spreadsheet;
  document.title = title?.textContent.trim() || 'VigorBuy ' + (copy[page] ?? copy.spreadsheet);
  select.setAttribute('aria-label',copy.language);
  document.querySelector('nav').setAttribute('aria-label',copy.categories);
  document.querySelector('.brand').setAttribute('aria-label',brand);
  document.querySelector('.footer-inner > span').textContent = brand;
}

function renderCatalog({categories, products, featured}) {
  const translations = languages[locale].categories;
  element('category-list')?.replaceChildren(...categories.map(category => {
    const link = document.createElement('a');
    link.href = category.url;
    link.textContent = translations[new URL(category.url).pathname.toLowerCase()] ?? category.name;
    return link;
  }));
  element('products')?.replaceChildren(...products.map(productCard));
  if (featured && element('feature')) showFeatured(featured);
}

const productTypePaths = {
  shoes:'/shoes/', hoodies:'/hoodies-sweaters/', sweatshirts:'/hoodies-sweaters/',
  't-shirt':'/t-shirts/', 't-shirts':'/t-shirts/', jackets:'/jackets/',
  'pants/shorts':'/pants-shorts/', shorts:'/pants-shorts/', headwear:'/headwear/',
  accessories:'/accessories/', electronics:'/electronics/', 'other stuff':'/other-stuff/',
};

function productName(name) {
  if (locale === 'en') return name;
  const match = name.match(/^(.+?)([-–]\s*\d+)$/u);
  if (!match) return name;
  const [,type,suffix] = match;
  const key = type.trim().toLowerCase();
  if (key === 'jersey') return translate('Jersey') + suffix;
  if (key === 'sweatshirt') return translate('Sweatshirt') + suffix;
  const label = languages[locale].categories[productTypePaths[key]];
  return label ? label + suffix : name;
}

function productCard(product) {
  const link = document.createElement('a');
  link.className = 'product';
  link.href = product.url;
  const media = document.createElement('div');
  media.className = 'product-media';
  if (product.image) {
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = '';
    image.loading = 'lazy';
    media.append(image);
  }
  const copy = document.createElement('div');
  copy.className = 'product-copy';
  const title = document.createElement('h3');
  title.textContent = productName(product.name);
  copy.append(title);
  if (product.price != null) {
    const amount = document.createElement('span');
    amount.className = 'product-price';
    amount.textContent = price(product.price,product.currency);
    copy.append(amount);
  }
  link.append(media,copy);
  return link;
}

function price(amount,currency) {
  if (currency && /^[A-Z]{3}$/.test(currency)) {
    return new Intl.NumberFormat(locale,{style:'currency',currency,maximumFractionDigits:2}).format(amount);
  }
  return new Intl.NumberFormat(locale).format(amount);
}

function showFeatured(product) {
  if (product.image) element('feature-image').src = product.image;
  element('feature-detail').textContent = productName(product.name);
  element('feature-detail').href = product.url;
  element('feature-id').textContent = translate('Product ID') + ' ' + product.id;
  element('feature-buy').href = product.buy;
  element('feature').hidden = false;
}
