import { locales, keys, extra, extraKeys } from './locales.js';
import { catalogLabel } from './catalog-labels.js';

const languageSelect = document.querySelector('#language');
const form = document.querySelector('#search-form');
const keyword = document.querySelector('#keyword');
const title = document.querySelector('title');
const description = document.querySelector('meta[name="description"]');
const localizedText = [...document.querySelectorAll('body [data-copy]')];
const internalLinks = [...document.querySelectorAll('[data-internal]')];
const liveSections = [...document.querySelectorAll('[data-live]')];
const translations = new Map();
let language = 'en';
let messages = interfaceMessages(language);
let changeId = 0;
let lastCatalogRequest;

function storedLanguage() {
  try { return localStorage.getItem('bbdbuy-language'); }
  catch { return null; }
}

function interfaceMessages(code) {
  const values = [...locales[code][1].split('|'), ...extra[code].split('|')];
  return Object.fromEntries([...keys, ...extraKeys].map((key, index) => [key, values[index]]));
}

function editorialCopy(code) {
  if (!translations.has(code)) {
    const request = fetch('/translations/' + code + '.json').then(response => {
      if (!response.ok) throw new Error('Translation unavailable: ' + code);
      return response.json();
    }).catch(error => {
      translations.delete(code);
      throw error;
    });
    translations.set(code, request);
  }
  return translations.get(code);
}

function translate(element, key) {
  element.dataset.t = key;
  element.textContent = messages[key];
}

function applyLanguage(code, copy) {
  language = code;
  messages = interfaceMessages(code);
  document.documentElement.lang = code;
  languageSelect.value = code;
  const page = document.body.dataset.page;
  const suffix = page.startsWith('/guides/') && page !== '/guides/' ? ' | BBDBuy ' + messages.guides : '';
  const headings = { '/catalog/': messages.catalog, '/categories/': messages.categories };
  document.title = title.dataset.titleKey ? copy[title.dataset.titleKey] + suffix :
    headings[page] ? headings[page] + ' | BBDBuy ' + messages.sheet : 'BBDBuy ' + messages.sheet;
  description.content = copy[description.dataset.copy];
  for (const element of document.querySelectorAll('[data-t]')) translate(element, element.dataset.t);
  for (const element of document.querySelectorAll('[data-label]')) {
    element.setAttribute('aria-label', messages[element.dataset.label]);
  }
  for (const element of localizedText) element.textContent = copy[element.dataset.copy];
  for (const element of document.querySelectorAll('[data-source-name]')) updateCatalogLabel(element);
  for (const link of internalLinks) {
    const url = new URL(link.href);
    url.searchParams.set('lang', code);
    link.href = url;
  }
  if (keyword) keyword.placeholder = messages.placeholder;
}

async function changeLanguage(preferred, persist = false) {
  const chosen = Object.hasOwn(locales, preferred) ? preferred : 'en';
  const id = ++changeId;
  languageSelect.setAttribute('aria-busy', 'true');
  try {
    const copy = await editorialCopy(chosen);
    if (id !== changeId) return;
    applyLanguage(chosen, copy);
    if (!persist) return;
    try { localStorage.setItem('bbdbuy-language', chosen); } catch { /* The URL also preserves the choice. */ }
    const url = new URL(location.href);
    url.searchParams.set('lang', chosen);
    history.replaceState(null, '', url);
  } catch (error) {
    if (id !== changeId) return;
    languageSelect.value = language;
    console.error(error);
  } finally {
    if (id === changeId) languageSelect.removeAttribute('aria-busy');
  }
}

for (const [code, [name]] of Object.entries(locales)) {
  const option = new Option(name, code);
  option.lang = code;
  languageSelect.add(option);
}

const preferred = new URL(location.href).searchParams.get('lang') || storedLanguage() || navigator.language.split('-')[0];
changeLanguage(preferred);
languageSelect.addEventListener('change', () => changeLanguage(languageSelect.value, true));

form?.addEventListener('submit', event => {
  keyword.value = keyword.value.trim();
  if (keyword.value) return;
  event.preventDefault();
  keyword.focus();
});

function updateCatalogLabel(element) {
  element.textContent = catalogLabel(element.dataset.sourceName, language, element.dataset.sourceType);
}

function categoryLink(category) {
  const link = document.createElement('a');
  link.className = 'category';
  link.href = category.url;
  link.dataset.sourceName = category.title;
  link.dataset.sourceType = 'category';
  updateCatalogLabel(link);
  return link;
}

function productCard(product) {
  const link = document.createElement('a');
  link.className = 'product';
  link.href = product.url;
  if (product.image) {
    const image = document.createElement('img');
    image.src = product.image;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => image.remove(), { once: true });
    link.append(image);
  }
  const body = document.createElement('span');
  body.className = 'product-body';
  const title = document.createElement('strong');
  title.dataset.sourceName = product.title;
  updateCatalogLabel(title);
  body.append(title);
  if (product.price) {
    const price = document.createElement('span');
    price.className = 'price';
    price.textContent = product.price;
    body.append(price);
  }
  link.append(body);
  return link;
}

function renderResults(section, entries) {
  const result = section.querySelector('[data-results]');
  const more = section.querySelector('[data-more]');
  const categories = section.dataset.live === 'categories';
  const limit = Number(section.dataset.limit);
  const count = limit || (more ? 8 : entries.length);
  result.replaceChildren(...entries.slice(0, count).map(categories ? categoryLink : productCard));
  if (more) {
    more.hidden = entries.length <= count;
    more.onclick = () => {
      result.append(...entries.slice(count).map(productCard));
      more.hidden = true;
      result.children[count]?.focus();
    };
  }
}

async function loadCatalog() {
  if (lastCatalogRequest) return;
  const showState = (section, key, showRetry = false) => {
    const status = section.querySelector('[role="status"]');
    status.hidden = !key;
    if (key) translate(status, key);
    section.querySelector('.retry').hidden = !showRetry;
  };
  liveSections.forEach(section => showState(section, 'loading'));
  lastCatalogRequest = fetch('/api/catalog', { signal: AbortSignal.timeout(11000) });
  try {
    const response = await lastCatalogRequest;
    if (!response.ok) throw new Error('Catalog unavailable');
    const catalog = await response.json();
    for (const section of liveSections) {
      const entries = catalog[section.dataset.live];
      renderResults(section, entries);
      showState(section, entries.length ? null : 'empty');
    }
  } catch {
    liveSections.forEach(section => showState(section, 'unavailable', true));
  } finally {
    lastCatalogRequest = null;
  }
}

if (liveSections.length) {
  for (const section of liveSections) section.querySelector('.retry').addEventListener('click', loadCatalog);
  loadCatalog();
}

const faqList = document.querySelector('[data-faq-list]');
if (faqList) {
  const questions = [...faqList.querySelectorAll('details')];
  const pager = document.querySelector('[data-faq-pager]');
  const previous = pager.querySelector('[data-previous]');
  const next = pager.querySelector('[data-next]');
  const counter = pager.querySelector('[data-page-count]');
  const size = 8;
  const pageCount = Math.ceil(questions.length / size);
  let page = 0;

  const showPage = index => {
    page = index;
    questions.forEach((question, position) => {
      question.hidden = Math.floor(position / size) !== page;
    });
    previous.disabled = page === 0;
    next.disabled = page === pageCount - 1;
    counter.textContent = (page + 1) + ' / ' + pageCount;
  };

  const openLinkedQuestion = () => {
    const question = questions.find(item => '#' + item.id === location.hash);
    if (!question) return;
    showPage(Math.floor(questions.indexOf(question) / size));
    question.open = true;
    question.scrollIntoView({ block: 'center' });
  };

  pager.hidden = false;
  showPage(0);
  openLinkedQuestion();
  window.addEventListener('hashchange', openLinkedQuestion);
  previous.addEventListener('click', () => showPage(page - 1));
  next.addEventListener('click', () => showPage(page + 1));
  faqList.addEventListener('toggle', event => {
    if (!event.target.open) return;
    questions.forEach(question => { if (question !== event.target) question.open = false; });
  }, true);
}
