import { languages, keys, chrome } from './locales';
import translations from './editorial-locales.json';
const menu = document.querySelector<HTMLSelectElement>('#language')!;
const status = document.querySelector<HTMLElement>('#catalog-status');
const defaultTitle = document.title;
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
const defaultDescription = description?.content;
const fragment = document.getElementById(location.hash.slice(1));
if (fragment instanceof HTMLDetailsElement) fragment.open = true;
for (const [code, locale] of Object.entries(languages)) {
  if (code !== 'en') menu.add(new Option(locale.name, code));
}
function setLanguage(code: string) {
  if (!Object.hasOwn(languages, code)) code = 'en';
  const locale = languages[code] || languages.en;
  document.documentElement.lang = Object.hasOwn(languages, code) ? code : 'en';
  menu.value = document.documentElement.lang;
  menu.setAttribute('aria-label', locale.name);
  const copy = Object.fromEntries(keys.map((key, index) => [key, locale.text[index]]));
  const heading = document.querySelector('h1[data-copy="title"]');
  const dictionary: Record<string, string> | undefined = translations[code as keyof typeof translations];
  const translate = (source: string) => dictionary?.[source] ?? source;
  document.title = heading ? copy.title : translate(defaultTitle);
  if (description && defaultDescription) description.content = translate(defaultDescription);
  const ui = chrome[code] || chrome.en;
  const nav = Object.fromEntries(['guides', 'account', 'login', 'allFaq', 'allGuides'].map((key, index) => [key, ui[index]]));
  document.querySelectorAll<HTMLElement>('[data-chrome]').forEach(element => {
    element.textContent = nav[element.dataset.chrome!];
  });
  document.querySelectorAll<HTMLElement>('[data-editorial]').forEach(element => {
    element.textContent = translate(element.dataset.editorial!);
  });
  document.querySelectorAll<HTMLElement>('[data-editorial-label]').forEach(element => {
    element.setAttribute('aria-label', translate(element.dataset.editorialLabel!));
  });
  document.querySelectorAll<HTMLElement>('[data-copy-label]').forEach(element => {
    element.setAttribute('aria-label', copy[element.dataset.copyLabel!]);
  });
  document.querySelectorAll<HTMLElement>('[data-copy]').forEach(element => {
    element.textContent = copy[element.dataset.copy!];
  });
  document.querySelectorAll<HTMLInputElement>('[data-placeholder]').forEach(input => {
    const label = copy[input.dataset.placeholder!];
    input.placeholder = label;
    input.setAttribute('aria-label', label);
  });
  document.querySelectorAll<HTMLElement>('[data-category]').forEach(element => {
    element.textContent = locale.categories[Number(element.dataset.category)];
  });
}
let preferred = 'en';
try { preferred = localStorage.getItem('bbdbuy-language') || 'en'; } catch {}
setLanguage(preferred);
menu.addEventListener('change', () => {
  setLanguage(menu.value);
  try { localStorage.setItem('bbdbuy-language', menu.value); } catch {}
});
type Product = { path: string; name: string; photo: string; price: string };
function productImage(item: Product) {
  const image = new Image();
  image.src = item.photo;
  image.alt = item.name;
  image.loading = 'lazy';
  image.addEventListener('error', () => image.remove(), { once: true });
  return image;
}
async function loadCatalog() {
  if (!status) return;
  try {
    const response = await fetch('/api/catalog');
    if (!response.ok) throw new Error('Catalog unavailable');
    const { products } = await response.json() as { products: Product[] };
    const grid = document.querySelector('#products')!;
    for (const item of products) {
      const card = document.createElement('article');
      card.className = 'product';
      const link = document.createElement('a');
      link.href = new URL(item.path, 'https://www.cnfanssp.com').href;
      if (item.photo) link.append(productImage(item));
      const summary = document.createElement('div');
      const title = document.createElement('h3');
      title.textContent = item.name;
      summary.append(title);
      if (item.price) {
        const price = document.createElement('p');
        price.textContent = item.price;
        summary.append(price);
      }
      link.append(summary);
      card.append(link);
      if (grid.childElementCount < 12) grid.append(card);
      if (item.path.toLowerCase() === '/allproducts/6667.html' && item.photo) {
        const featured = document.querySelector<HTMLElement>('#featured-image')!;
        featured.append(productImage(item));
        featured.hidden = false;
      }
    }
    status.hidden = true;
  } catch {
    status.dataset.copy = 'unavailable';
    setLanguage(menu.value);
  }
}
void loadCatalog();
