import { languages } from './i18n.js';

const selector = document.querySelector('#locale');
const status = document.querySelector('#products-status');
const grid = document.querySelector('#product-grid');
const form = document.querySelector('.search');

function initialLocale() {
  try {
    const saved = localStorage.getItem('bbdbuy-locale');
    if (languages.has(saved)) return saved;
  } catch {}
  return navigator.languages.map(language => language.startsWith('zh') ? 'zh-CN' : language.split('-')[0])
    .find(language => languages.has(language)) ?? 'en';
}

const translatedNodes = Array.from(document.querySelectorAll('[data-copy]'), node => ({
  node, copy: JSON.parse(node.dataset.copy),
}));
let locale = initialLocale();
selector.replaceChildren(...Array.from(languages, ([code, {label}]) => new Option(label, code)));
selector.value = locale;

function translate() {
  const { text, categories } = languages.get(locale);
  document.documentElement.lang = locale;
  for (const {node,copy} of translatedNodes) {
    if (node instanceof HTMLMetaElement) node.content = copy[locale];
    else node.textContent = copy[locale];
  }
  const page = document.body.dataset.view;
  const editorial = document.querySelector('h1 [data-copy]');
  document.title = page === 'home' ? 'BBDBuy ' + text.sheet : (editorial?.textContent || text[page]) + ' · BBDBuy';
  for (const node of document.querySelectorAll('[data-t]')) node.textContent = text[node.dataset.t];
  for (const node of document.querySelectorAll('[data-cat]')) node.textContent = categories[node.dataset.cat];
  for (const node of document.querySelectorAll('[data-ar]')) node.setAttribute('aria-label', text[node.dataset.ar]);
  for (const node of document.querySelectorAll('[data-placeholder]')) node.placeholder = text[node.dataset.placeholder];
  for (const node of document.querySelectorAll('[data-product-name]')) {
    const original = node.dataset.productName;
    const match = original.match(/^(.+?)([\s_-]*\d+)$/);
    const key = match && productCategories.get(match[1].trim().toLowerCase());
    const name = key && locale !== 'en' ? categories[key] + match[2] : original;
    if (node instanceof HTMLImageElement) node.alt = name;
    else node.textContent = name;
  }
}

selector.addEventListener('change', () => {
  locale = selector.value;
  try { localStorage.setItem('bbdbuy-locale', locale); } catch {}
  translate();
});

form?.addEventListener('submit', event => {
  const input = form.elements.keywords;
  input.value = input.value.trim();
  if (!input.value) {
    event.preventDefault();
    input.reportValidity();
  } else if (input.value === '7632511460') {
    event.preventDefault();
    location.href = 'https://www.cnfanssp.com/AllProducts/6667.html';
  }
});

const productCategories = new Map([
  ['shoes','shoes'], ['sweatshirts','hoodies'], ['t-shirts','shirts'],
  ['jackets','jackets'], ['pants/shorts','pants'], ['headwear','headwear'],
  ['accessories','accessories'], ['short sets','sets'], ['electronics','electronics'],
  ['jersey','jerseys'], ['other stuff','other'],
]);

function productCard(item) {
  const card = document.createElement('article');
  card.className = 'product';
  if (item.image) {
    const img = document.createElement('img');
    img.src = item.image;
    img.alt = item.name;
    img.dataset.productName = item.name;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.remove(), {once:true});
    card.append(img);
  }
  const body = document.createElement('div');
  body.className = 'product-body';
  const name = document.createElement('h3');
  name.textContent = item.name;
  name.dataset.productName = item.name;
  body.append(name);
  if (item.price) {
    const price = document.createElement('p');
    price.textContent = '¥' + item.price;
    body.append(price);
  }
  const detail = document.createElement('a');
  detail.href = item.detail;
  detail.dataset.t = 'details';
  body.append(detail);
  card.append(body);
  return card;
}

function openLinkedAnswer() {
  const id = location.hash.slice(1);
  if (!/^q\d+$/.test(id)) return;
  const answer = document.getElementById(id);
  if (answer instanceof HTMLDetailsElement) answer.open = true;
}

addEventListener('hashchange', openLinkedAnswer);
openLinkedAnswer();
translate();

if (grid) {
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw new Error('CNFansSP unavailable');
    const products = await response.json();
    grid.replaceChildren(...products.map(productCard));
    status.hidden = true;
  } catch {
    status.dataset.t = 'unavailable';
  }
  translate();
}
