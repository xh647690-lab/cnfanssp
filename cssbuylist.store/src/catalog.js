import english from './english.mjs';

import { getLocalization, localeCookie, locales, localizeProduct, localizedTitle } from './localization.mjs';

const language = document.querySelector('#language');
language.replaceChildren(...Object.entries(locales).map(([code,[name]]) => {
  const option = new Option(name, code);
  option.lang = code;
  return option;
}));
let selected;
try { selected = localStorage.getItem('cssbuy-language'); } catch {}
language.value = Object.hasOwn(locales, selected) ? selected : document.documentElement.lang;

const translationFiles = import.meta.glob('./locales/*.json', { eager:true, import:'default' });
const editorialByLanguage = { en:english };
for (const [path,dictionary] of Object.entries(translationFiles)) {
  editorialByLanguage[path.slice('./locales/'.length,-'.json'.length)] = dictionary;
}
const originalTitle = document.title;
const metaDescription = document.querySelector('meta[name="description"]');
const originalDescription = metaDescription.content;
function applyLanguage() {
  const code = language.value;
  const { translations, categoryLabels } = getLocalization(code, editorialByLanguage[code]);
  const currency = new Intl.NumberFormat(code,{
    style:'currency',currency:'CNY',currencyDisplay:'narrowSymbol',minimumFractionDigits:0,maximumFractionDigits:2,
  });
  document.documentElement.lang = code;
  if (!document.cookie.split('; ').includes(localeCookie + '=' + code)) {
    document.cookie = localeCookie + '=' + code + '; Path=/; Max-Age=31536000; SameSite=Lax; Secure';
  }
  document.title = localizedTitle(code, document.body.dataset.titleKey, translations, originalTitle);
  metaDescription.content = translations[metaDescription.dataset.tContent] ?? originalDescription;
  language.setAttribute('aria-label', translations.choose);
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = translations[element.dataset.t];
  }
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', translations[element.dataset.label]);
  }
  for (const element of document.querySelectorAll('[data-category]')) {
    element.textContent = categoryLabels[Number(element.dataset.category)];
  }
  for (const element of document.querySelectorAll('[data-product-name]')) {
    const name = localizeProduct(element.dataset.productName, categoryLabels, code);
    if (element instanceof HTMLImageElement) element.alt = name;
    else if (element.classList.contains('feature-img')) element.setAttribute('aria-label', name);
    else element.textContent = name;
  }
  for (const element of document.querySelectorAll('[data-price]')) {
    element.textContent = currency.format(Number(element.dataset.price));
  }
  for (const element of document.querySelectorAll('[data-placeholder]')) {
    element.setAttribute('placeholder', translations[element.dataset.placeholder]);
    element.setCustomValidity(element.validity.valueMissing && element.validity.customError ? translations.searchRequired : '');
  }
}

for (const input of document.querySelectorAll('input[data-placeholder="search"]')) {
  input.addEventListener('input', () => input.setCustomValidity(''));
  input.addEventListener('invalid', () => {
    const code = language.value;
    const { translations } = getLocalization(code, editorialByLanguage[code]);
    if (input.validity.valueMissing) input.setCustomValidity(translations.searchRequired);
  });
}

language.addEventListener('change', () => {
  try { localStorage.setItem('cssbuy-language', language.value); } catch {}
  applyLanguage();
});
applyLanguage();

function openLinkedQuestion() {
  const id = location.hash.slice(1);
  const target = document.getElementById(id);
  if (target instanceof HTMLDetailsElement) target.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);

function renderProducts(products) {
  const nodes = products.map(product => {
    const card = document.createElement('a');
    card.href = product.url;
    card.className = 'product';
    if (product.image) {
      const media = document.createElement('span');
      media.className = 'media';
      const img = new Image();
      img.alt = '';
      img.loading = 'lazy';
      img.addEventListener('error', () => media.remove(), { once:true });
      img.src = product.image;
      media.append(img);
      card.append(media);
    }
    const info = document.createElement('span');
    info.className = 'info';
    const name = document.createElement('strong');
    name.dataset.productName = product.name;
    info.append(name);
    if (product.price && Number.isFinite(Number(product.price))) {
      const price = document.createElement('span');
      price.className = 'price';
      price.dataset.price = product.price;
      info.append(price);
    }
    const detail = document.createElement('span');
    detail.dataset.t = 'details';
    detail.className = 'detail';
    card.append(info, detail);
    return card;
  });
  document.querySelector('#products').replaceChildren(...nodes);
}
const featuredImage = document.querySelector('[data-feature] img');
featuredImage?.addEventListener('error', () => featuredImage.remove(), { once:true });

const productGrid = document.querySelector('#products');
if (productGrid) {
  const status = document.querySelector('#status');
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw new Error('Catalog unavailable');
    const { products, live } = await response.json();
    if (!products.length) throw new Error('Catalog empty');
    if (live) renderProducts(products.slice(0, Number(productGrid.dataset.limit)));
    status.hidden = live;
    status.dataset.t = 'fallback';
    const feature = document.querySelector('[data-feature]');
    const matchingProduct = feature && products.find(product => product.url === feature.href);
    if (matchingProduct?.image && !feature.querySelector('img')) {
      const image = new Image();
      image.dataset.productName = matchingProduct.name;
      image.loading = 'eager';
      image.addEventListener('error', () => image.remove(), { once:true });
      image.src = matchingProduct.image;
      feature.append(image);
    }
  } catch {
    status.dataset.t = 'down';
  }
  applyLanguage();
}
