import { languages, keys, chrome } from './locales';
const menu = document.querySelector<HTMLSelectElement>('#language')!;
const status = document.querySelector<HTMLElement>('#catalog-status');
const defaultTitle = document.title;
const fragment = document.getElementById(location.hash.slice(1));
if (fragment instanceof HTMLDetailsElement) fragment.open = true;
for (const [code, locale] of Object.entries(languages)) {
  if (code !== 'en') menu.add(new Option(locale.name + ' · ' + code.toUpperCase(), code));
}
type Dictionary = Record<string, string>;
const dictionaries = import.meta.glob<Dictionary>('./translations/*.json', { import: 'default' });
const editorial = [...document.querySelectorAll<HTMLElement>('[data-editorial]')];
const editorialLabels = [...document.querySelectorAll<HTMLElement>('[data-editorial-label]')];
const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')!;
const heading = document.querySelector('h1');
let switchVersion = 0;

function applyInterface(code: string) {
  const locale = languages[code];
  const copy = Object.fromEntries(keys.map((key, index) => [key, locale.text[index]]));
  const nav = Object.fromEntries(
    ['guides', 'account', 'login', 'allFaq', 'allGuides'].map((key, index) => [key, chrome[code][index]])
  );

  for (const element of document.querySelectorAll<HTMLElement>('[data-copy]')) {
    element.textContent = copy[element.dataset.copy!];
  }
  for (const element of document.querySelectorAll<HTMLElement>('[data-chrome]')) {
    element.textContent = nav[element.dataset.chrome!];
  }
  for (const input of document.querySelectorAll<HTMLInputElement>('[data-placeholder]')) {
    const label = copy[input.dataset.placeholder!];
    input.placeholder = label;
    input.setAttribute('aria-label', label);
  }
  for (const element of document.querySelectorAll<HTMLElement>('[data-category]')) {
    element.textContent = locale.categories[Number(element.dataset.category)];
  }
  return copy;
}

async function setLanguage(requested: string) {
  const code = Object.hasOwn(languages, requested) ? requested : 'en';
  const version = ++switchVersion;
  menu.setAttribute('aria-busy', 'true');
  try {
    const loadDictionary = dictionaries['./translations/' + code + '.json'];
    const dictionary: Dictionary = loadDictionary ? await loadDictionary() : {};
    if (version !== switchVersion) return;
    const translate = (english: string, chinese: string | undefined) => {
      if (code === 'zh-CN') return chinese || english;
      if (code === 'en') return english;
      return dictionary[english] ?? english;
    };
    for (const element of editorial) {
      element.textContent = translate(element.dataset.editorial!, element.dataset.zh);
    }
    for (const element of editorialLabels) {
      element.setAttribute('aria-label', translate(element.dataset.editorialLabel!, element.dataset.zh));
    }
    const copy = applyInterface(code);
    document.documentElement.lang = code;
    menu.value = code;
    const pageTitle = heading?.textContent?.trim();
    document.title = pageTitle && pageTitle !== copy.title ? pageTitle + ' · BBDBuy' : pageTitle || defaultTitle;

    const originalDescription = description.dataset.editorialDescription!;
    const localizedParagraph = document.querySelector('article.reading p [data-editorial]')?.textContent;
    description.content = code === 'zh-CN'
      ? localizedParagraph || copy.intro
      : translate(originalDescription, undefined);
    try { localStorage.setItem('bbdbuy-language', code); } catch {}
  } catch (error) {
    if (version === switchVersion) menu.value = document.documentElement.lang;
    console.error(error);
  } finally {
    if (version === switchVersion) menu.removeAttribute('aria-busy');
  }
}

let preferred = 'en';
try { preferred = localStorage.getItem('bbdbuy-language') || 'en'; } catch {}
void setLanguage(preferred);
menu.addEventListener('change', () => { void setLanguage(menu.value); });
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
    const pages = document.querySelector<HTMLElement>('#catalog-pages')!;
    const featuredItem = products.find(item => item.path.toLowerCase() === '/allproducts/6667.html');
    const featuredTitle = document.querySelector('#featured-title');
    if (featuredItem && featuredTitle) {
      featuredTitle.textContent = featuredItem.name;
      if (featuredItem.photo) {
        const featuredImage = document.querySelector<HTMLElement>('#featured-image')!;
        featuredImage.append(productImage(featuredItem));
        featuredImage.hidden = false;
      }
    }
    const cards = products.map(item => {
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
      return card;
    });
    const pageSize = 6;
    const isCatalog = location.pathname === '/catalog/';
    const pageCount = isCatalog ? Math.ceil(cards.length / pageSize) : 1;
    function selectPage(index: number) {
      grid.replaceChildren(...cards.slice(index * pageSize, (index + 1) * pageSize));
      Array.from(pages.children).forEach((button, number) => {
        if (number === index) button.setAttribute('aria-current', 'page');
        else button.removeAttribute('aria-current');
      });
    }
    if (pageCount > 1) {
      for (let index = 0; index < pageCount; index++) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = String(index + 1);
        button.setAttribute('aria-controls', 'products');
        button.addEventListener('click', () => {
          selectPage(index);
          grid.scrollIntoView({ block: 'nearest' });
        });
        pages.append(button);
      }
      pages.hidden = false;
    }
    selectPage(0);
    status.hidden = true;
  } catch {
    status.dataset.copy = 'unavailable';
    applyInterface(document.documentElement.lang);
  }
}
for (const form of document.querySelectorAll<HTMLFormElement>('form.search')) {
  const input = form.querySelector<HTMLInputElement>('input[type="search"]')!;
  form.addEventListener('submit', event => {
    input.value = input.value.trim();
    if (!input.reportValidity()) event.preventDefault();
  });
}
void loadCatalog();
