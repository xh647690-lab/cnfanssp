import { availability, languages } from './lib/locales.mjs';
import extraCopy from './lib/category-copy.json';
import { localizeProductTitle } from './lib/product-titles.mjs';

const select = document.querySelector('#language');
const options = [...select.options];
const status = document.querySelector('#language-status');
const dictionaries = new Map();
const staticText = [...document.querySelectorAll('[data-copy]')].map(node => [node, node.textContent]);
const description = document.querySelector('meta[name="description"]');
const originalDescription = description?.content;
const originalTitle = document.title;
let language = 'en';
let editorial = {};
let switchRequest = 0;

function localizeEditorialText(text, strings) {
  if (language === 'en') return text;
  return text.replace(/\bJersey\s*-\s*60\b/gi, name => localizeProductTitle(name, language, strings));
}

export function renderLanguage() {
  const { copy } = languages[language];
  const strings = { ...editorial, ...extraCopy[language], ...copy, availability: availability[language] };
  const languageNames = new Intl.DisplayNames(language, { type: 'language' });
  const root = document.documentElement;

  root.lang = language;
  const title = strings[root.dataset.pageTitle];
  document.title = title ? title.includes('BBDBuy') ? title : 'BBDBuy · ' + title : originalTitle;
  if (description) {
    const localized = strings[description.dataset.copyContent] ?? originalDescription;
    description.content = localizeEditorialText(localized, strings);
  }
  for (const option of options) {
    const code = option.value;
    const name = languageNames.of(code === 'zh-CN' ? 'zh-Hans' : code);
    option.textContent = name + ' · ' + code.toUpperCase();
    option.lang = language;
  }
  for (const [node, original] of staticText) {
    node.textContent = localizeEditorialText(strings[node.dataset.copy] ?? original, strings);
  }
  for (const node of document.querySelectorAll('[data-placeholder]')) {
    node.placeholder = strings[node.dataset.placeholder];
    node.setCustomValidity('');
  }
  for (const node of document.querySelectorAll('[data-aria]')) {
    node.setAttribute('aria-label', strings[node.dataset.aria]);
  }
  for (const node of document.querySelectorAll('[data-name]')) {
    node.textContent = localizeProductTitle(node.dataset.name, language, strings);
  }
  const photo = document.querySelector('#feature-image');
  if (photo) photo.alt = document.querySelector('#feature-name').textContent;
}

async function selectLanguage(requested) {
  const request = ++switchRequest;
  status.textContent = '';
  select.setAttribute('aria-busy', 'true');

  try {
    let dictionary = {};
    if (requested !== 'en') {
      dictionary = dictionaries.get(requested);
      if (!dictionary) {
        const response = await fetch('/translations/' + requested + '.json', { signal: AbortSignal.timeout(7000) });
        if (!response.ok) throw new Error('Translation unavailable');
        dictionary = await response.json();
        if (!dictionary.faq || !dictionary.guidesHeading) throw new Error('Incomplete translation');
        dictionaries.set(requested, dictionary);
      }
    }
    if (request !== switchRequest) return;
    editorial = dictionary;
    language = requested;
    select.value = language;
    renderLanguage();
    try { localStorage.setItem('bbdbuy-language', language); } catch {}
  } catch {
    if (request !== switchRequest) return;
    select.value = language;
    status.textContent = extraCopy[language].languageUnavailable;
  } finally {
    if (request === switchRequest) select.removeAttribute('aria-busy');
  }
}

select.addEventListener('change', () => selectLanguage(select.value));
for (const field of document.querySelectorAll('input[type="search"][required]')) {
  field.addEventListener('invalid', () => {
    if (field.validity.valueMissing) field.setCustomValidity(field.placeholder);
  });
  field.addEventListener('input', () => field.setCustomValidity(''));
}
renderLanguage();
try {
  const stored = localStorage.getItem('bbdbuy-language');
  if (stored !== 'en' && Object.hasOwn(languages, stored)) selectLanguage(stored);
} catch {}
