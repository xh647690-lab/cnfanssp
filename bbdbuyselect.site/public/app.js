import {keys, locales, pageLabels} from './i18n.js';

const source = 'https://www.cnfanssp.com';
const example = '/AllProducts/6667.html';
const categoryPaths = ['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','jersey','electronics','other-stuff'];
const language = document.querySelector('#language');
const search = document.querySelector('input#search');
const status = document.querySelector('#status');
let catalogState = 'loading';
let featuredImage = '';
let copy = {};

for (const [code, [name]] of Object.entries(locales)) {
  language.add(new Option(name, code));
}

function applyLanguage(code) {
  const [name, values, categories] = locales[code] ?? locales.en;
  copy = Object.fromEntries(values.split('|').map((value, index) => [keys[index], value]));
  document.documentElement.lang = code === 'zh' ? 'zh-CN' : code;
  for (const [index, key] of ['home','faq','guides'].entries()) {
    copy[key] = (pageLabels[code] ?? pageLabels.en).split('|')[index];
  }
  if (location.pathname === '/') document.title = 'BBDBuy · ' + copy.catalog;
  language.setAttribute('aria-label', name);
  for (const node of document.querySelectorAll('[data-i]')) node.textContent = copy[node.dataset.i];
  if (search) {
    search.placeholder = copy.placeholder;
    search.setAttribute('aria-label', copy.placeholder);
  }
  const links = categories.split('|').map((label, index) => {
    const link = document.createElement('a');
    link.href = source + '/' + categoryPaths[index] + '/';
    link.textContent = label;
    return link;
  });
  document.querySelector('#category-links')?.replaceChildren(...links);
  if (status) status.textContent = copy[catalogState] ?? '';
  for (const node of document.querySelectorAll('[data-photo-missing]')) node.textContent = copy.image;
}

const requestedLanguage = new URL(location.href).searchParams.get('lang');
const savedLanguage = localStorage.getItem('bbd246-language');
const browserLanguage = navigator.language.split('-')[0];
let editorialLanguage = document.documentElement.lang.split('-')[0];
let languageRequest;

function openFaq() {
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}

async function changeLanguage(code) {
  languageRequest?.abort();
  const url = new URL(location.href);
  const desired = code;
  url.searchParams.set('lang', code);
  if (desired !== editorialLanguage) {
    languageRequest = new AbortController();
    try {
      const reply = await fetch(url, {signal:languageRequest.signal});
      if (!reply.ok) throw new Error('Page language unavailable');
      const translated = new DOMParser().parseFromString(await reply.text(), 'text/html');
      const editorial = translated.querySelector('#editorial');
      if (editorial) {
        const opened = new Set([...document.querySelectorAll('#editorial details[open]')].map(item => item.id));
        for (const item of editorial.querySelectorAll('details')) item.open = opened.has(item.id);
        document.querySelector('#editorial')?.replaceWith(editorial);
      }
      const navigation = translated.querySelector('.bar nav');
      document.querySelector('.bar nav').setAttribute('aria-label', navigation.getAttribute('aria-label'));
      document.title = translated.title;
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = translated.querySelector('meta[name="description"]').content;
      editorialLanguage = desired;
      openFaq();
    } catch (error) {
      if (error.name === 'AbortError') return;
      location.replace(url);
      return;
    }
  }
  history.replaceState(null, '', url);
  applyLanguage(code);
  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const target = new URL(link.href);
    target.searchParams.set('lang', desired);
    link.href = target.pathname + target.search + target.hash;
  }
}

language.value = [requestedLanguage, savedLanguage, browserLanguage, 'en'].find(code => Object.hasOwn(locales, code));
applyLanguage(language.value);
if (language.value !== editorialLanguage) changeLanguage(language.value);
for (const link of document.querySelectorAll('.primary-links a')) {
  const current = link.pathname === location.pathname
    || (link.pathname !== '/' && location.pathname.startsWith(link.pathname));
  if (current) link.setAttribute('aria-current', 'page');
}
language.addEventListener('change', () => {
  localStorage.setItem('bbd246-language', language.value);
  changeLanguage(language.value);
});
openFaq();
addEventListener('hashchange',openFaq);

function placeImage(container, item, featured = false) {
  if (!item.image) return;
  const img = new Image();
  img.alt = featured ? item.name : '';
  img.decoding = 'async';
  if (!featured) img.loading = 'lazy';
  img.addEventListener('error', () => {
    img.remove();
    if (!featured) {
      container.dataset.photoMissing = '';
      container.textContent = copy.image;
    }
  }, {once:true});
  img.src = item.image;
  container.append(img);
}

function productCard(item) {
  const card = document.createElement('article');
  card.className = 'product';
  const link = document.createElement('a');
  link.href = source + item.path;
  const photo = document.createElement('div');
  photo.className = 'product-image';
  if (!item.image) {
    photo.dataset.photoMissing = '';
    photo.textContent = copy.image;
  }
  placeImage(photo, item);
  const details = document.createElement('div');
  details.className = 'product-info';
  const title = document.createElement('h3');
  title.textContent = item.name;
  details.append(title);
  if (item.price) {
    const price = document.createElement('p');
    price.textContent = '¥' + item.price;
    details.append(price);
  }
  link.append(photo, details);
  card.append(link);
  return card;
}

async function getCatalog() {
  try {
    const reply = await fetch('/api/catalog');
    if (!reply.ok) throw new Error('Catalog temporarily unavailable');
    return reply.json();
  } catch {
    return {items: [], snapshot: true};
  }
}

function renderCatalog(catalog) {
  const chosen = catalog.items.find(item => item.path === example);
  const feature = document.querySelector('.feature-photo');
  if (feature && chosen?.image && chosen.image !== featuredImage) {
    feature.querySelector('img')?.remove();
    featuredImage = chosen.image;
    placeImage(feature, chosen, true);
  }
  document.querySelector('#products').replaceChildren(...catalog.items.slice(0, 12).map(productCard));
  catalogState = catalog.items.length ? (catalog.snapshot ? 'snapshot' : 'ready') : 'unavailable';
  status.textContent = copy[catalogState] ?? '';
}

if (document.querySelector('#products')) {
  const initial = JSON.parse(document.querySelector('#initial-catalog').textContent);
  if (initial.length) renderCatalog({items:initial,snapshot:true});
  const catalog = await getCatalog();
  if (!catalog.snapshot || !initial.length) renderCatalog(catalog);
}
