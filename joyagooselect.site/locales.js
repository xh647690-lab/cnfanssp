import { editorialLabels } from './locale-labels.js';
import { baseLocales } from './locale-base.js';
import { localeDefinitions } from './locale-order.js';
import { messages } from './translations.js';

export const localeOrder = localeDefinitions.map(([code,name]) => [code,name]);
const entities = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => entities[char]);

export function translated(lang, english) {
  if (lang === 'en') return english;
  const result = messages[lang]?.[english];
  if (!result) throw new Error(`Missing ${lang} translation for ${english}`);
  return result;
}

export const labelSource = ['Frequently asked questions','Buying guides','See all','Sources','Read the guide','Page'];
export const locales = Object.fromEntries(localeOrder.map(([lang,name]) => [
  lang, baseLocales[lang] ?? baseLocales.en.map((text,index) => {
    if (index === 0) return name;
    if (index === 15) return text.split('|').map(term=>translated(lang,term)).join('|');
    return translated(lang,text);
  }),
]));
export const labels = Object.fromEntries(localeOrder.map(([lang]) => [
  lang, (editorialLabels[lang] ?? labelSource).map(escape),
]));
