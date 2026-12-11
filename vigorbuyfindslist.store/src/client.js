const languages = JSON.parse(document.querySelector('#ui-language-data').textContent);
const messagesByLocale = JSON.parse(document.querySelector('#page-language-data').textContent);
const catalog = JSON.parse(document.querySelector('#catalog-data').textContent);
const locale = document.querySelector('#language');
const keys = ['catalog', 'categories', 'register', 'sheet', 'intro', 'placeholder', 'search', 'browse', 'source', 'latest', 'all', 'buy', 'unavailable'];
const slugs = ['shoes', 'hoodies-sweaters', 't-shirts', 'jackets', 'pants-shorts', 'headwear', 'accessories', 'jersey', 'electronics', 'other-stuff'];
const hero = document.querySelector('#hero-visual');
const chips = document.querySelector('#chips');
const grid = document.querySelector('#products');
const status = document.querySelector('#catalog-status');
const english = new Map([...document.querySelectorAll('[data-copy]')].map(element => [element, element.textContent]));
const languageLabels = {
  en: 'Language', 'zh-CN': '语言', es: 'Idioma', fr: 'Langue', de: 'Sprache',
  it: 'Lingua', pt: 'Idioma', nl: 'Taal', pl: 'Język', ro: 'Limbă', sv: 'Språk',
  da: 'Sprog', fi: 'Kieli', cs: 'Jazyk', hu: 'Nyelv', el: 'Γλώσσα', tr: 'Dil',
  ja: '言語', ko: '언어', id: 'Bahasa', vi: 'Ngôn ngữ', th: 'ภาษา',
};
const jerseyLabels = {
  en: 'Jersey', 'zh-CN': '球衣', es: 'Camiseta deportiva', fr: 'Maillot',
  de: 'Trikot', it: 'Maglia sportiva', pt: 'Camisa esportiva', nl: 'Sportshirt',
  pl: 'Koszulka sportowa', ro: 'Tricou sportiv', sv: 'Matchtröja', da: 'Spillertrøje',
  fi: 'Pelipaita', cs: 'Dres', hu: 'Mez', el: 'Αθλητική φανέλα', tr: 'Forma',
  ja: 'ユニフォーム', ko: '유니폼', id: 'Jersey', vi: 'Áo thể thao', th: 'เสื้อกีฬา',
};
const example = new URL('https://www.cnfanssp.com/AllProducts/6667.html');

function link(href, text, className = '') {
  const element = document.createElement('a');
  element.href = href;
  element.textContent = text;
  element.className = className;
  return element;
}
function photo(product, className, eager = false) {
  const element = link(product.url, '', className);
  const image = new Image();
  image.src = product.image;
  image.alt = product.name;
  image.loading = eager ? 'eager' : 'lazy';
  image.decoding = 'async';
  element.append(image);
  return element;
}
function productCard(product, currency) {
  const article = document.createElement('article');
  article.className = 'card';
  const details = document.createElement('div');
  details.className = 'details';
  const title = document.createElement('h3');
  title.append(link(product.url, product.name));
  details.append(title);
  if (product.price && Number.isFinite(Number(product.price))) {
    const price = document.createElement('span');
    price.className = 'price';
    price.textContent = currency.format(Number(product.price));
    details.append(price);
  }
  if (product.url === example.href) {
    const buy = link('https://vigorbuy.com/product/2/7632511460', '', 'buy');
    buy.dataset.t = 'buy';
    details.append(buy);
  }
  article.append(photo(product, 'photo'), details);
  return article;
}
function localizeProduct(product, code, categoryNames) {
  const numbered = product.name.match(/^(.+?)[ -](\d+)$/);
  if (!numbered || code === 'en') return product;
  const [, type, number] = numbered;
  const category = (catalog.categories ?? []).find(item => item.name.toLowerCase() === type.toLowerCase());
  const slug = category && new URL(category.url).pathname.replaceAll('/', '').toLowerCase();
  const label = type.toLowerCase() === 'jersey' ? jerseyLabels[code] : categoryNames[slugs.indexOf(slug)];
  return label ? { ...product, name: label + ' ' + number } : product;
}
function render(code) {
  const values = languages[code];
  const copy = Object.fromEntries(keys.map((key, index) => [key, values[index + 1]]));
  const categoryNames = values.at(-1).split(';');
  const messages = messagesByLocale[code];
  document.documentElement.lang = code;
  locale.setAttribute('aria-label', languageLabels[code]);
  const currency = new Intl.NumberFormat(code, { style: 'currency', currency: 'CNY', maximumFractionDigits: 2 });
  const products = (catalog.products ?? []).map(product => localizeProduct(product, code, categoryNames));
  if (hero) {
    hero.replaceChildren(...products.slice(0, 3).map(product => photo(product, '', true)));
    hero.hidden = !products.length;
  }
  chips?.replaceChildren(...(catalog.categories ?? []).map(category => {
    const slug = new URL(category.url).pathname.replaceAll('/', '').toLowerCase();
    return link(category.url, categoryNames[slugs.indexOf(slug)] ?? category.name);
  }));
  grid?.replaceChildren(...products.map(product => productCard(product, currency)));
  if (status) {
    status.hidden = Boolean(products.length || catalog.categories?.length);
    status.textContent = copy.unavailable;
  }
  for (const [element, original] of english) {
    element.textContent = messages?.[Number(element.dataset.copy)] ?? original;
  }
  document.querySelectorAll('[data-t]').forEach(element => { element.textContent = copy[element.dataset.t]; });
  document.querySelectorAll('[data-placeholder]').forEach(input => {
    input.placeholder = copy.placeholder;
    input.setAttribute('aria-label', copy.placeholder);
  });
  const heading = document.querySelector('main h1');
  document.title = document.body.dataset.page === 'home' ? 'VigorBuy ' + copy.sheet : heading.textContent.trim() + ' | VigorBuy';
  const description = document.querySelector('meta[name="description"]');
  description.content = messages?.[Number(description.dataset.descriptionCopy)] ??
    (description.hasAttribute('data-description-copy') ? description.dataset.original : copy.intro);
}
const description = document.querySelector('meta[name="description"]');
description.dataset.original = description.content;
let initial = 'en';
try {
  const previous = localStorage.getItem('vigorbuy-language');
  if (Object.hasOwn(languages, previous)) initial = previous;
} catch {}
locale.value = initial;
render(initial);
locale.addEventListener('change', () => {
  render(locale.value);
  try { localStorage.setItem('vigorbuy-language', locale.value); } catch {}
});

document.querySelectorAll('form[role=search]').forEach(form => {
  form.addEventListener('submit', event => {
    const input = form.elements.namedItem('keywords');
    const query = input.value.trim();
    if (!query) {
      event.preventDefault();
      input.focus();
      return;
    }
    if (query === '7632511460') {
      event.preventDefault();
      const results = new URL(form.action);
      results.searchParams.set('keywords', 'Jersey-60');
      location.assign(results);
    }
  });
});

function revealQuestion() {
  const question = document.getElementById(location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) question.open = true;
}
revealQuestion();
window.addEventListener('hashchange', revealQuestion);
