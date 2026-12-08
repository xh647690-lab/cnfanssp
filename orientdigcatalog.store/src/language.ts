import { editorialLabels, locales } from './locales.mjs';

const picker = document.querySelector<HTMLSelectElement>('#language-picker')!;
const input = document.querySelector<HTMLInputElement>('#keywords');
const bodyText = Array.from(document.querySelectorAll<HTMLElement>('[data-text]'), element => ({
  element,
  key: element.dataset.text!,
  original: element.textContent ?? ''
}));
const productNames = document.querySelectorAll<HTMLElement>('[data-product-label]');
const pageHeading = document.querySelector('h1');
const originalTitle = document.title;
const jerseyName: Record<string, string> = {
  zh: '球衣', de: 'Trikot', es: 'Camiseta deportiva', fr: 'Maillot', it: 'Maglia sportiva',
  pt: 'Camisola desportiva', nl: 'Sportshirt', pl: 'Koszulka sportowa', ro: 'Tricou sportiv',
  sv: 'Matchtröja', da: 'Sportstrøje', fi: 'Pelipaita', el: 'Αθλητική φανέλα', cs: 'Dres',
  hu: 'Mez', bg: 'Спортна фланелка', sk: 'Dres', hr: 'Dres', sl: 'Dres', lt: 'Sportiniai marškinėliai',
  lv: 'Sporta krekls', et: 'Spordisärk', ja: 'ユニフォーム', ko: '스포츠 유니폼'
};
const cache = new Map<string, Record<string, string>>();
let active = 'en';
let request = 0;

async function loadTranslations(code: string): Promise<Record<string, string>> {
  if (code === 'en') return {};
  const existing = cache.get(code);
  if (existing) return existing;
  const response = await fetch(`/translations/${code}.json`);
  if (!response.ok) throw new Error(`Translations unavailable: ${response.status}`);
  const translations = await response.json();
  cache.set(code, translations);
  return translations;
}

async function applyLanguage(code: string) {
  const currentRequest = ++request;
  let translations: Record<string, string>;
  try {
    translations = await loadTranslations(code);
  } catch (error) {
    if (currentRequest === request) picker.value = active;
    console.error(error);
    return;
  }
  if (currentRequest !== request) return;

  const [, labels, categories] = locales[code as keyof typeof locales] ?? locales.en;
  const extras = editorialLabels[code] ?? editorialLabels.en;
  document.documentElement.lang = code;
  document.querySelectorAll<HTMLElement>('[data-extra]').forEach(element => {
    element.textContent = extras[Number(element.dataset.extra)];
  });
  document.querySelectorAll<HTMLElement>('[data-i]').forEach(element => {
    element.textContent = labels[Number(element.dataset.i)];
  });
  document.querySelectorAll<HTMLElement>('[data-category]').forEach(element => {
    const translated = categories[Number(element.dataset.category)];
    if (translated) element.textContent = translated;
  });

  for (const { element, key, original } of bodyText) {
    element.textContent = translations[key] ?? original;
  }
  for (const element of productNames) {
    const original = element.dataset.productLabel!;
    const jersey = original.match(/^Jersey(-\d+)$/);
    const label = jersey && jerseyName[code]
      ? jerseyName[code] + jersey[1]
      : original;
    if (element instanceof HTMLImageElement) element.alt = label;
    else element.textContent = label;
  }

  if (input) {
    input.placeholder = labels[10] + '…';
    input.setAttribute('aria-label', labels[10]);
  }
  picker.setAttribute('aria-label', labels[11]);
  document.title = code === 'en' ? originalTitle : pageHeading?.textContent?.trim() || originalTitle;
  active = code;
  try { localStorage.setItem('catalog-language', code); } catch {}
}

try {
  const saved = localStorage.getItem('catalog-language');
  if (saved && Object.hasOwn(locales, saved)) picker.value = saved;
} catch {}
void applyLanguage(picker.value);
picker.addEventListener('change', () => void applyLanguage(picker.value));

input?.form?.addEventListener('submit', () => {
  const name = jerseyName[active];
  const term = input.value.trim();
  if (!name || !term.toLowerCase().startsWith(name.toLowerCase())) return;
  const suffix = term.slice(name.length);
  if (/^-\d+$/.test(suffix)) input.value = 'Jersey' + suffix;
});
