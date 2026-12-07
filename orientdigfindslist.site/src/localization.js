import { copy } from './languages.js';
import { resourceCopy } from './resource-languages.js';
import { categoryCopy } from './categories.js';

const dictionaries = import.meta.glob('./locales/*.json', { import: 'default' });
const prefixes = new Map(Object.keys(categoryCopy.en).map((name) => [name.toLowerCase(), name]));
const shortNames = {
  zh: ['运动衫', '短裤'], de: ['Sweatshirt', 'Shorts'],
  es: ['Sudadera', 'Pantalón corto'], fr: ['Sweat', 'Short'],
  it: ['Felpa', 'Pantaloncini'], pt: ['Camisola', 'Calções'],
  pl: ['Bluza', 'Szorty'], nl: ['Sweater', 'Korte broek'],
  sv: ['Sweatshirt', 'Shorts'], da: ['Sweatshirt', 'Shorts'],
  fi: ['Collegepaita', 'Shortsit'], ro: ['Hanorac', 'Pantaloni scurți'],
  el: ['Φούτερ', 'Σορτς'], cs: ['Mikina', 'Šortky'],
  hu: ['Melegítőfelső', 'Rövidnadrág'], bg: ['Суичър', 'Къси панталони'],
  sk: ['Mikina', 'Šortky'], hr: ['Trenirka', 'Kratke hlače'],
  sl: ['Pulover', 'Kratke hlače'], ja: ['スウェット', 'ショートパンツ'],
  ko: ['스웨트셔츠', '반바지'], uk: ['Світшот', 'Шорти'],
  tr: ['Sweatshirt', 'Şort'],
};

function localizedProduct(name, language) {
  if (language === 'en') return name;
  const match = name.match(/^(.*?)(-\d+)$/);
  if (!match) return name;
  const prefix = match[1].toLowerCase();
  if (prefix === 'sweatshirts') return shortNames[language][0] + match[2];
  if (prefix === 'shorts') return shortNames[language][1] + match[2];
  const category = prefixes.get(prefix);
  return category ? categoryCopy[language][category] + match[2] : name;
}

export function initializeLanguage() {
  const select = document.querySelector('#language');
  const search = document.querySelector('input[type=search]');
  const productNames = new Map();
  search?.form?.addEventListener('formdata', ({ formData }) => {
    const keyword = String(formData.get(search.name)).trim().toLocaleLowerCase();
    const original = productNames.get(keyword);
    if (original) formData.set(search.name, original);
  });
  const description = document.querySelector('meta[name=description]');
  const initialDescription = description?.content;
  const initialTitle = document.title;
  const editorial = [...document.querySelectorAll('[data-translate]')].map((element) => [
    element, element.textContent.trim(),
  ]);
  const ariaLabels = [...document.querySelectorAll('[data-translate-label]')].map((element) => [
    element, element.getAttribute('aria-label'),
  ]);
  let revision = 0;

  async function setLanguage(language) {
    if (!Object.hasOwn(copy, language)) language = 'en';
    const current = ++revision;
    const load = dictionaries[`./locales/${language}.json`];
    let dictionary = {};
    try {
      if (language !== 'en' && load) dictionary = await load();
    } catch (error) {
      if (current === revision) select.value = document.documentElement.lang;
      console.error('Could not load the selected language', error);
      return;
    }
    if (current !== revision) return;

    const ui = { ...copy[language], ...resourceCopy[language] };
    const translate = (value) => dictionary[value] ?? value;
    for (const element of document.querySelectorAll('[data-copy]')) {
      element.textContent = ui[element.dataset.copy];
    }
    for (const element of document.querySelectorAll('[data-category]')) {
      const name = element.dataset.category;
      element.textContent = categoryCopy[language][name] ?? name;
    }
    for (const [element, original] of editorial) element.textContent = translate(original);
    for (const [element, original] of ariaLabels) element.setAttribute('aria-label', translate(original));
    productNames.clear();
    for (const element of document.querySelectorAll('[data-product]')) {
      const name = localizedProduct(element.dataset.product, language);
      productNames.set(name.toLocaleLowerCase(), element.dataset.product);
      if (element instanceof HTMLImageElement) element.alt = name;
      else element.textContent = name;
    }
    if (search) {
      search.placeholder = ui.placeholder;
      search.setAttribute('aria-label', ui.placeholder);
    }
    const titles = { 'Categories': ui.categories, 'Latest Listings': ui.latest };
    document.title = dictionary[initialTitle] ?? initialTitle.split(' | ').map((part) => titles[part] ?? translate(part)).join(' | ');
    if (description) description.content = initialDescription === copy.en.intro ? ui.intro : translate(initialDescription);
    document.documentElement.lang = language;
    select.value = language;
    try { localStorage.setItem('orientdig-language', language); } catch {}
  }

  let preferred = 'en';
  try { preferred = localStorage.getItem('orientdig-language') ?? preferred; } catch {}
  select.addEventListener('change', () => setLanguage(select.value));
  select.disabled = false;
  setLanguage(preferred);
}
