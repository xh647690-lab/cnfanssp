import { keys, locales, extraKeys, extra } from './sources/locales.js';
import { catalogLabel } from './sources/catalog-labels.js';

const select = document.querySelector('#locale');
const search = document.querySelector('#keyword');
const title = document.querySelector('title');
const description = document.querySelector('meta[name="description"]');
const copyElements = [...document.querySelectorAll('[data-copy]')];
const embeddedCopy = document.querySelector('#page-copy');
const dictionaries = embeddedCopy ? JSON.parse(embeddedCopy.textContent) : {};
let language = 'en';

function renderLanguage() {
  const values = [...locales[language][1].split('|'), ...extra[language].split('|')];
  const messages = Object.fromEntries([...keys, ...extraKeys].map((key, index) => [key, values[index]]));

  const editorial = dictionaries[language];
  select.value = language;
  document.documentElement.lang = language;
  const page = document.body.dataset.page;
  title.textContent = editorial?.[title.dataset.title] ?? (page === 'home' ? 'BBDBuy ' + messages.sheet : messages[page] + ' | BBDBuy');
  description.content = editorial?.[description.dataset.description] ?? messages.intro;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = messages[el.dataset.t]; });
  document.querySelectorAll('[data-label]').forEach(el => el.setAttribute('aria-label', messages[el.dataset.label]));
  for (const el of copyElements) el.textContent = editorial[el.dataset.copy];
  document.querySelectorAll('[data-source-name]').forEach(el => {
    const text = catalogLabel(el.dataset.sourceName, language, el.dataset.sourceType);
    if (el.dataset.sourceAttr) el.setAttribute(el.dataset.sourceAttr, text);
    else el.textContent = text;
  });
  document.querySelectorAll('[data-local]').forEach(el => {
    const url = new URL(el.href);
    url.searchParams.set('lang', language);
    el.href = url.href;
  });
  if (search) search.placeholder = messages.placeholder;
}

function setLanguage(preferred, persist = false) {
  language = Object.hasOwn(locales, preferred) ? preferred : 'en';
  renderLanguage();
  if (!persist) return;
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
  try { localStorage.setItem('bbdbuy-preview-language', language); } catch {}
}

let savedLocale;
try { savedLocale = localStorage.getItem('bbdbuy-preview-language'); } catch {}
setLanguage(new URL(location.href).searchParams.get('lang') ?? savedLocale ?? navigator.language.split('-')[0]);
select.addEventListener('change', () => setLanguage(select.value, true));
search?.form.addEventListener('submit', event => {
  search.value = search.value.trim();
  if (!search.value) {
    event.preventDefault();
    search.reportValidity();
  }
});

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function catalogItem(item, type) {
  const category = type === 'categories';
  const link = element('a', category ? 'category' : 'product');
  link.href = item.url;
  const name = category ? link : element('strong');
  name.dataset.sourceName = item.title;
  if (category) {
    name.dataset.sourceType = 'category';
    return link;
  }

  const photo = element('div', 'product-photo');
  if (item.image) {
    const image = element('img');
    image.src = item.image;
    image.alt = '';
    image.loading = 'lazy';
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
    photo.append(image);
  }

  const copy = element('div', 'product-copy');
  copy.append(name, element('span', 'price', item.price));
  link.append(photo, copy);
  return link;
}

const feed = [...document.querySelectorAll('[data-feed]')];
const retry = document.querySelector('[data-retry]');
async function refreshCatalog() {
  if (retry) retry.hidden = true;
  try {
    const response = await fetch('/api/catalog', { signal: AbortSignal.timeout(9500) });
    if (!response.ok) throw new Error('CNFansSP unavailable');
    const catalog = await response.json();
    const isHome = document.body.dataset.page === 'home';
    for (const section of feed) {
      const type = section.dataset.feed;
      const entries = catalog[type];
      if (!entries?.length) continue;
      const limit = type === 'products' ? (isHome ? 4 : 6) : entries.length;
      const grid = section.querySelector('[data-results]');
      grid.replaceChildren(...entries.slice(0, limit).map(item => catalogItem(item, type)));
      const more = section.querySelector('[data-more]');
      if (more && entries.length > limit) {
        let shown = limit;
        more.hidden = false;
        more.onclick = () => {
          grid.append(...entries.slice(shown, shown + limit).map(item => catalogItem(item, type)));
          grid.children[shown]?.focus();
          shown += limit;
          more.hidden = shown >= entries.length;
          renderLanguage();
        };
      }
      if (isHome && type === 'products') section.querySelector('h2').dataset.t = 'latest';
    }
    renderLanguage();
  } catch {
    if (retry) retry.hidden = false;
  }
}
retry?.addEventListener('click', refreshCatalog);
if (feed.length) refreshCatalog();

const faq = document.querySelector('[data-faq]');
if (faq) {
  const pager = document.querySelector('[data-pager]');
  const previous = pager.querySelector('[data-prev]');
  const next = pager.querySelector('[data-next]');
  const questions = [...faq.querySelectorAll('details')];
  const pageSize = 8;
  const total = Math.ceil(questions.length / pageSize);
  let page = 0;

  function show(index) {
    page = index;
    for (const [i, question] of questions.entries()) {
      question.hidden = Math.floor(i / pageSize) !== page;
    }
    previous.disabled = page === 0;
    next.disabled = page === total - 1;
    pager.querySelector('[data-page-count]').textContent = (page + 1) + ' / ' + total;
  }

  function openLinkedQuestion() {
    const i = questions.findIndex(question => '#' + question.id === location.hash);
    if (i < 0) return;
    show(Math.floor(i / pageSize));
    questions[i].open = true;
    questions[i].scrollIntoView({ block: 'start' });
  }

  function turn(index) {
    show(index);
    faq.querySelector('details:not([hidden]) summary')?.focus();
  }

  previous.addEventListener('click', () => turn(page - 1));
  next.addEventListener('click', () => turn(page + 1));
  window.addEventListener('hashchange', openLinkedQuestion);
  pager.hidden = false;
  show(0);
  openLinkedQuestion();
}
