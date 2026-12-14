import { languages, keys, purchaseCopy, chrome, editorialUi, languageCopy } from './labels.js';
import { localizeProductName } from './product-labels.js';

const origin = 'https://www.cnfanssp.com';
const preferenceKey = 'bbdbuy-251-language';
const languageMenu = document.querySelector('#language');
const languageMessage = document.querySelector('#language-message');
const categoryLinks = document.querySelectorAll('[data-category]');
const productsGrid = document.querySelector('#products');
const status = document.querySelector('#catalog-status');
const heroTitle = document.querySelector('#hero-title');
const englishHeroTitle = heroTitle ? [...heroTitle.children] : [];
const page = document.querySelector('#page-content');
const description = document.querySelector('meta[name="description"]');
const editorial = [...document.querySelectorAll('[data-editorial]')];
const heading = page.querySelector('h1');
const dictionaryLoaders = import.meta.glob('./editorial-locales/*.json', { import: 'default' });

let activeLanguage = 'en';
let selection = 0;

for (const [code, locale] of Object.entries(languages)) {
  if (code === 'en') continue;
  const option = new Option(locale.name, code);
  option.lang = code;
  languageMenu.add(option);
}

function openLinkedQuestion() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) target.open = true;
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);

function localizedEditorial(node, code, dictionary) {
  const original = node.dataset.editorial;
  if (code === 'en') return original;
  const translation = code === 'zh-CN' ? node.dataset.zh : dictionary[original];
  if (!translation) throw new Error('Missing editorial translation');
  const withProductNames = translation.replace(/\bJersey\s*[-–#]\s*\d+\b/g, name => localizeProductName(name, code));
  return code === 'zh-CN' ? withProductNames.replace(/\bWeidian\b/g, '微店') : withProductNames;
}

function copyFor(code) {
  const copy = Object.fromEntries(keys.map((key, i) => [key, languages[code].text[i]]));
  [copy.seller, copy.signin] = purchaseCopy[code];
  [copy.guides, copy.account, copy.login, copy.allFaq, copy.allGuides] = chrome[code];
  [copy.faq, copy.sources] = editorialUi[code];
  [copy.language, copy.translationError] = languageCopy[code];
  copy.weidian = code === 'zh-CN' ? '微店' : 'Weidian';
  return copy;
}

function updateProductLabels(code) {
  document.querySelectorAll('[data-product-name]').forEach(element => {
    element.textContent = localizeProductName(element.dataset.productName, code);
  });
  document.querySelectorAll('[data-product-label]').forEach(element => {
    element.setAttribute('aria-label', localizeProductName(element.dataset.productLabel, code));
  });
  document.querySelectorAll('[data-product-alt]').forEach(element => {
    element.alt = localizeProductName(element.dataset.productAlt, code);
  });
}

function applyLanguage(code, strings) {
  const copy = copyFor(code);
  activeLanguage = code;
  document.documentElement.lang = code;
  languageMenu.value = code;
  languageMenu.setAttribute('aria-label', copy.language);
  languageMessage.hidden = true;

  if (heroTitle) {
    heroTitle.classList.toggle('localized', code !== 'en');
    heroTitle.replaceChildren(...(code === 'en' ? englishHeroTitle : [copy.title]));
  }
  document.querySelectorAll('[data-i]').forEach(element => {
    element.textContent = copy[element.dataset.i];
  });
  document.querySelectorAll('[data-placeholder]').forEach(element => {
    const label = copy[element.dataset.placeholder];
    element.placeholder = label;
    element.setAttribute('aria-label', label);
  });
  document.querySelectorAll('[data-label]').forEach(element => {
    element.setAttribute('aria-label', copy[element.dataset.label]);
  });
  categoryLinks.forEach(element => {
    element.textContent = languages[code].categories[Number(element.dataset.category)];
  });
  editorial.forEach((element, index) => {
    element.textContent = strings[index];
  });
  updateProductLabels(code);

  document.title = code === 'en' ? page.dataset.title : heading.textContent.trim();
  const summary = page.querySelector('.article-sections p');
  description.content = code === 'en' ? page.dataset.description : summary?.textContent || copy.intro;
}

async function selectLanguage(requested) {
  const code = Object.hasOwn(languages, requested) ? requested : 'en';
  const request = ++selection;
  try {
    const needsDictionary = editorial.length && code !== 'en' && code !== 'zh-CN';
    const dictionary = needsDictionary ? await dictionaryLoaders['./editorial-locales/' + code + '.json']() : {};
    if (request !== selection) return;
    const strings = editorial.map(node => localizedEditorial(node, code, dictionary));
    applyLanguage(code, strings);
    try { localStorage.setItem(preferenceKey, code); } catch {}
  } catch {
    if (request !== selection) return;
    languageMenu.value = activeLanguage;
    languageMessage.textContent = copyFor(activeLanguage).translationError;
    languageMessage.hidden = false;
  }
}

let preferred = 'en';
try { preferred = localStorage.getItem(preferenceKey) || 'en'; } catch {}
void selectLanguage(preferred);
languageMenu.addEventListener('change', () => {
  void selectLanguage(languageMenu.value);
});

function appendProducts(products) {
  const featured = products.find(item => item.path.toLowerCase() === '/allproducts/6667.html');
  const featureImage = document.querySelector('#featured-image');
  if (featured?.photo && featureImage) featureImage.src = featured.photo;

  for (const item of products.slice(0, Number(productsGrid.dataset.limit))) {
    const card = document.createElement('a');
    card.className = 'product';
    card.href = new URL(item.path, origin).href;
    if (item.photo) {
      const image = new Image();
      image.className = 'picture';
      image.src = item.photo;
      image.alt = '';
      image.loading = 'lazy';
      image.referrerPolicy = 'no-referrer';
      image.addEventListener('error', () => { image.hidden = true; }, { once: true });
      card.append(image);
    }

    const body = document.createElement('div');
    body.className = 'product-body';
    const name = document.createElement('span');
    name.className = 'product-title';
    name.dataset.productName = item.name;
    name.textContent = localizeProductName(item.name, activeLanguage);
    body.append(name);
    if (item.price) {
      const price = document.createElement('span');
      price.className = 'product-price';
      price.textContent = item.price;
      body.append(price);
    }
    card.append(body);
    productsGrid.append(card);
  }
}

async function loadCatalog() {
  if (!status) return;
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw new Error('Catalog unavailable');
    const { products, live } = await response.json();
    appendProducts(products);
    status.hidden = live;
  } catch {
    status.hidden = false;
  }
  if (!status.hidden) {
    status.dataset.i = 'unavailable';
    status.textContent = copyFor(activeLanguage).unavailable;
  }
}

void loadCatalog();
