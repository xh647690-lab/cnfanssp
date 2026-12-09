const menu = document.querySelector('#language');
const nodes = [...document.querySelectorAll('[data-message], [data-message-title], [data-message-placeholder], [data-message-aria-label], [data-message-alt]')];
const originals = new Map();
for (const node of nodes) {
  for (const attribute of [...node.attributes]) {
    if (!attribute.name.startsWith('data-message')) continue;
    const target = attribute.name.slice(13);
    originals.set(attribute.value, !target || target === 'title' ? node.textContent : node.getAttribute(target));
  }
}
const languages = new Set([...menu.options].map(option => option.value));
const cache = new Map();
let request = 0;
async function changeLanguage(language) {
  const current = ++request;
  menu.removeAttribute('aria-invalid');
  try {
    let translations = originals;
    if (language !== 'en') {
      if (!cache.has(language)) {
        const response = await fetch('/locales/' + language + '.json');
        if (!response.ok) throw new Error('Translation unavailable');
        cache.set(language, await response.json());
      }
      translations = new Map(Object.entries(cache.get(language)));
    }
    if (current !== request) return;
    for (const node of nodes) {
      for (const attribute of [...node.attributes]) {
        if (!attribute.name.startsWith('data-message')) continue;
        const target = attribute.name.slice(13);
        const message = translations.get(attribute.value);
        if (!target || target === 'title') node.textContent = message;
        else node.setAttribute(target, message);
      }
    }
    document.documentElement.lang = language;
    try { localStorage.setItem('cnshopperLanguage', language); } catch {}
  } catch {
    if (current !== request) return;
    menu.value = document.documentElement.lang;
    menu.setAttribute('aria-invalid', 'true');
  }
}
menu.addEventListener('change', () => changeLanguage(menu.value));
let preferred;
try { preferred = localStorage.getItem('cnshopperLanguage'); } catch {}
if (preferred === 'zh') preferred = 'zh-CN';
if (languages.has(preferred) && preferred !== 'en') {
  menu.value = preferred;
  changeLanguage(preferred);
}
