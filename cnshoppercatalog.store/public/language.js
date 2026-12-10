import { locales } from './locales.js';
import translations from './translations.js';
const jerseyLabels = {
  en: 'Jersey', zh: '球衣', de: 'Trikot', es: 'Camiseta deportiva',
  fr: 'Maillot', it: 'Maglia sportiva', pt: 'Camisola desportiva',
  pl: 'Koszulka sportowa', nl: 'Sportshirt', sv: 'Matchtröja',
  da: 'Kamptrøje', fi: 'Pelipaita', cs: 'Dres', ro: 'Tricou sportiv',
  el: 'Αθλητική φανέλα', hu: 'Mez', bg: 'Спортна фланелка',
  sk: 'Dres', hr: 'Dres', sl: 'Dres', ja: 'ユニフォーム', ko: '유니폼'
};
const selector = document.querySelector('#language');
let saved;
try { saved = localStorage.getItem('cnshopper-language'); } catch {}
for (const code of Object.keys(locales)) {
  const names = new Intl.DisplayNames([code], { type: 'language' });
  selector.add(new Option(names.of(code), code));
}
selector.value = Object.hasOwn(locales, saved) ? saved : 'en';

function translate() {
  const code = selector.value;
  const copy = locales[code].split('|');
  const dictionary = translations[code] ?? {};
  document.documentElement.lang = code;
  const jersey = jerseyLabels[code];
  const productTitle = title => title.replace(/^Jersey(-\d+)$/, (_, number) => jersey + number);
  for (const node of document.querySelectorAll('[data-product]')) {
    node.textContent = productTitle(node.dataset.product);
  }
  for (const image of document.querySelectorAll('[data-product-alt]')) {
    image.alt = productTitle(image.dataset.productAlt);
  }
  for (const node of document.querySelectorAll('[data-copy]')) {
    node.textContent = copy[node.dataset.copy];
  }
  for (const node of document.querySelectorAll('[data-category]')) {
    const title = node.dataset.category;
    node.textContent = title === 'Jersey' ? jersey : dictionary[title] ?? title;
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    node.textContent = dictionary[node.dataset.text] ?? node.dataset.text;
  }
  const heading = document.querySelector('main h1');
  const pageTitle = heading?.matches('[data-text], [data-copy]') ? heading.textContent : copy[2];
  document.title = pageTitle.includes('CNShopper') ? pageTitle : 'CNShopper · ' + pageTitle;
  const search = document.querySelector('[data-search]');
  if (search) {
    search.placeholder = copy[0];
    search.setAttribute('aria-label', copy[0]);
  }
  selector.setAttribute('aria-label', dictionary.Language ?? 'Language');
  try { localStorage.setItem('cnshopper-language', code); } catch {}
}
selector.addEventListener('change', translate);
translate();

function openLinkedQuestion() {
  const question = document.getElementById(location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) {
    question.open = true;
    question.scrollIntoView({ block: 'start' });
  }
}
window.addEventListener('hashchange', openLinkedQuestion);
openLinkedQuestion();
