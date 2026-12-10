import { locales } from './locales.js';
import translations from './translations.js';
const jerseyNames = {
  en: 'Jersey', zh: '球衣', de: 'Trikot', es: 'Camiseta', fr: 'Maillot',
  it: 'Maglia', pt: 'Camisola', pl: 'Koszulka', nl: 'Sportshirt',
  sv: 'Matchtröja', da: 'Spillertrøje', fi: 'Pelipaita', cs: 'Dres',
  ro: 'Tricou', el: 'Αθλητική φανέλα', hu: 'Mez', bg: 'Спортна фланелка',
  sk: 'Dres', hr: 'Dres', sl: 'Dres', ja: 'ユニフォーム', ko: '유니폼'
};
const platformNames = {zh: '微店', ja: 'ウェイディエン', ko: '웨이디엔'};
const selector = document.querySelector('#language');
let saved;
try { saved = localStorage.getItem('cnshopper-language'); } catch {}
for (const code of Object.keys(locales)) {
  const names = new Intl.DisplayNames([code], { type: 'language' });
  selector.add(new Option(names.of(code) + " · " + code.toUpperCase(), code));
}
selector.value = Object.hasOwn(locales, saved) ? saved : 'en';

function translate() {
  const code = selector.value;
  const copy = locales[code].split('|');
  const dictionary = translations[code] ?? {};
  const jersey = jerseyNames[code];
  const platform = platformNames[code] ?? 'Weidian';
  const productName = title => {
    const match = /^Jersey[-\s]+(\d+)$/i.exec(title);
    return match ? jersey + '-' + match[1] : dictionary[title] ?? title;
  };
  document.documentElement.lang = code;
  for (const node of document.querySelectorAll('[data-copy]')) {
    node.textContent = copy[node.dataset.copy];
  }
  for (const node of document.querySelectorAll('[data-category]')) {
    const title = node.dataset.category;
    node.textContent = title === 'Jersey' ? jersey : dictionary[title] ?? title;
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const translated = dictionary[node.dataset.text] ?? node.dataset.text;
    node.textContent = translated.replace(/Jersey-(\d+)/gi, (_, number) => jersey + '-' + number)
      .replace(/\bWeidian\b/gi, platform);
  }
  for (const node of document.querySelectorAll('[data-product]')) {
    node.textContent = productName(node.dataset.product);
  }
  for (const node of document.querySelectorAll('[data-product-alt]')) {
    node.alt = productName(node.dataset.productAlt);
  }
  for (const node of document.querySelectorAll('[data-platform="weidian"]')) {
    node.textContent = platform;
  }
  const heading = document.querySelector('main h1');
  if (heading) document.title = [...heading.childNodes].map(node => node.textContent.trim()).filter(Boolean).join(' ');
  const summary = document.querySelector('.story article p');
  if (summary) document.querySelector('meta[name="description"]')?.setAttribute('content', summary.textContent);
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
