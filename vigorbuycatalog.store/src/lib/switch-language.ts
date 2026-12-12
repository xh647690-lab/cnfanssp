import { languages } from './languages.js';
import { english } from './messages.js';
import { formatPrice } from './catalog.js';
import { localizedMarketplace, productLabel } from './product-language.js';

const select = document.querySelector<HTMLSelectElement>('#languages')!;
const error = document.querySelector<HTMLElement>('#language-error')!;
const root = document.documentElement;
const storageKey = 'vigorbuy239-language';
const translationCache = new Map<string, Record<string, string>>();
let latestChange = 0;
let activeLocale = 'en';

async function applyLanguage(code: string) {
  const change = ++latestChange;
  error.hidden = true;
  try {
    let translated = translationCache.get(code);
    if (code !== 'en' && !translated) {
      const response = await fetch('/i18n/' + code + '.json');
      if (!response.ok) throw new Error('Missing language');
      translated = await response.json() as Record<string, string>;
      translationCache.set(code, translated);
    }
    if (change !== latestChange) return;
    const messages: Record<string, string> = {...english, ...languages[code].messages, ...translated};
    const sample = productLabel('Jersey-60', code);
    for (const key of Object.keys(translated ?? {})) {
      messages[key] = messages[key].replace(/\bJersey[-‑–—]60\b/gi, sample);
    }
    root.lang = code;
    document.title = messages[root.dataset.titleKey!];
    document.querySelector('meta[name="description"]')?.setAttribute('content', messages[root.dataset.descriptionKey!]);
    for (const [field, attribute] of [['text', null], ['label', 'aria-label'], ['placeholder', 'placeholder']] as const) {
      document.querySelectorAll<HTMLElement>('[data-' + field + ']').forEach((element) => {
        const message = messages[element.dataset[field]!];
        if (attribute) element.setAttribute(attribute, message);
        else element.textContent = message;
      });
    }
    document.querySelectorAll<HTMLElement>('[data-price]').forEach((element) => {
      element.textContent = formatPrice(Number(element.dataset.price), code);
    });
    document.querySelectorAll<HTMLElement>('[data-product-name]').forEach((element) => {
      const name = productLabel(element.dataset.productName!, code);
      if (element instanceof HTMLImageElement) element.alt = name;
      else element.textContent = name;
    });
    document.querySelectorAll<HTMLElement>('[data-marketplace]').forEach((element) => {
      element.textContent = localizedMarketplace(element.dataset.marketplace!, code);
    });
    activeLocale = code;
    try { localStorage.setItem(storageKey, code); } catch {}
  } catch {
    if (change !== latestChange) return;
    select.value = activeLocale;
    error.textContent = translationCache.get(activeLocale)?.languageError ?? english.languageError;
    error.hidden = false;
  }
}

let initialLocale = 'en';
try {
  const saved = localStorage.getItem(storageKey);
  if (saved && Object.hasOwn(languages, saved)) initialLocale = saved;
} catch {}
select.value = initialLocale;
if (initialLocale !== 'en') void applyLanguage(initialLocale);
select.addEventListener('change', () => void applyLanguage(select.value));

function showLinkedQuestion() {
  const target = document.getElementById(location.hash.slice(1));
  if (target instanceof HTMLDetailsElement) {
    target.open = true;
    target.scrollIntoView();
  }
}
showLinkedQuestion();
window.addEventListener('hashchange', showLinkedQuestion);
