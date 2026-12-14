import { keys, languages } from './locales';
import { localizeProductName } from './product-language';

const menu = document.querySelector<HTMLSelectElement>('#language')!;
type Dictionary = Record<string, string>;
const dictionaries = new Map<string, Dictionary>([['en', {}]]);
let activeLanguage = 'en';
let languageRequest = 0;

function applyLanguage(language: string, dictionary: Dictionary) {
  activeLanguage = language;
  const locale = languages[language];
  const copy = Object.fromEntries(keys.map((key, index) => [key, locale.text[index]]));
  menu.value = language;
  menu.setAttribute('aria-label', copy.language);
  document.documentElement.lang = language;
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach(element => {
    const key = element.dataset.copy as keyof typeof copy;
    element.textContent = copy[key];
  });
  document.querySelectorAll<HTMLElement>('[data-editorial]').forEach(element => {
    const source = element.dataset.editorial!;
    element.textContent = (dictionary[source] || source).replaceAll('Jersey-60', localizeProductName('Jersey-60', language));
  });
  document.querySelectorAll<HTMLElement>('[data-category]').forEach(element => {
    element.textContent = locale.categories[Number(element.dataset.category)];
  });
  document.querySelectorAll<HTMLInputElement>('[data-placeholder]').forEach(input => {
    input.placeholder = copy.searchLabel;
    input.setAttribute('aria-label', copy.searchLabel);
    if (input.validity.customError) input.setCustomValidity(copy.searchRequired);
  });
  document.querySelectorAll<HTMLElement>('[data-product-name]').forEach(element => {
    element.textContent = localizeProductName(element.dataset.productName!, language);
  });
  document.querySelectorAll<HTMLElement>('[data-product-label]').forEach(element => {
    element.setAttribute('aria-label', localizeProductName(element.dataset.productLabel!, language));
  });
  document.title = document.querySelector('h1')?.textContent || copy.title;
  document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content = copy.intro;
}

async function selectLanguage(code: string) {
  const language = Object.hasOwn(languages, code) ? code : 'en';
  const request = ++languageRequest;
  try {
    let dictionary = dictionaries.get(language);
    if (!dictionary) {
      const response = await fetch('/locales/' + language + '.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('Language unavailable');
      dictionary = await response.json() as Dictionary;
      dictionaries.set(language, dictionary);
    }
    if (request !== languageRequest) return;
    applyLanguage(language, dictionary);
    try { localStorage.setItem('bbdbuy-254-language', language); } catch {}
  } catch {
    if (request === languageRequest) menu.value = activeLanguage;
  }
}

let preferred = 'en';
try { preferred = localStorage.getItem('bbdbuy-254-language') || 'en'; } catch {}
void selectLanguage(preferred);
function revealLinkedAnswer() {
  const linked = document.getElementById(location.hash.slice(1));
  if (linked instanceof HTMLDetailsElement) linked.open = true;
}
revealLinkedAnswer();
window.addEventListener('hashchange', revealLinkedAnswer);
document.querySelectorAll<HTMLFormElement>('form[role="search"]').forEach(form => {
  const input = form.querySelector<HTMLInputElement>('input[name="keywords"]')!;
  input.addEventListener('input', () => input.setCustomValidity(''));
  form.addEventListener('submit', event => {
    input.value = input.value.trim();
    if (!input.value) {
      event.preventDefault();
      input.setCustomValidity(languages[activeLanguage].text[keys.indexOf('searchRequired')]);
      input.reportValidity();
    }
  });
  form.addEventListener('formdata', event => {
    const term = input.value.toLocaleLowerCase(activeLanguage);
    const labels = document.querySelectorAll<HTMLElement>('[data-product-name]');
    const matched = [...labels].find(label => label.textContent?.toLocaleLowerCase(activeLanguage) === term);
    if (matched) event.formData.set('keywords', matched.dataset.productName!);
  });
});
menu.addEventListener('change', () => void selectLanguage(menu.value));

type Product = { path: string; name: string; photo: string; price: string };
const status = document.querySelector<HTMLElement>('#catalog-status');
const grid = document.querySelector<HTMLDivElement>('#products');

function localizeCatalogStatus(status: HTMLElement) {
  status.textContent = languages[activeLanguage].text[keys.indexOf('unavailable')];
}

async function loadCatalog(grid: HTMLDivElement, status: HTMLElement) {
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw new Error('Catalog request failed');
    const { products, live } = await response.json() as { products: Product[]; live: boolean };
    for (const item of products.slice(0, Number(grid.dataset.limit))) {
      const card = document.createElement('a');
      card.className = 'product';
      card.href = new URL(item.path, 'https://www.cnfanssp.com').href;
      if (item.photo) {
        const frame = document.createElement('div');
        frame.className = 'product-photo';
        const image = new Image();
        image.src = item.photo;
        image.alt = '';
        image.loading = 'lazy';
        image.addEventListener('error', () => frame.remove(), { once: true });
        frame.append(image);
        card.append(frame);
      }
      const summary = document.createElement('div');
      summary.className = 'product-caption';
      const title = document.createElement('h3');
      title.dataset.productName = item.name;
      title.textContent = localizeProductName(item.name, activeLanguage);
      summary.append(title);
      if (item.price) {
        const price = document.createElement('span');
        price.className = 'price';
        price.textContent = item.price;
        summary.append(price);
      }
      card.append(summary);
      grid.append(card);
    }
    if (!live) {
      status.dataset.copy = 'unavailable';
      localizeCatalogStatus(status);
    }
    status.hidden = live;
  } catch {
    status.dataset.copy = 'unavailable';
    localizeCatalogStatus(status);
  }
}

if (grid && status) void loadCatalog(grid, status);
