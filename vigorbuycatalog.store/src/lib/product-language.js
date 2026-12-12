import { categoryMessages } from './catalog.js';
import { languages } from './languages.js';

const shortLabels = {
  en: 'Shorts', 'zh-CN': '短裤', 'zh-TW': '短褲', de: 'Shorts', es: 'Pantalones cortos',
  fr: 'Shorts', it: 'Pantaloncini', pt: 'Calções', nl: 'Korte broeken', pl: 'Szorty',
  sv: 'Shorts', da: 'Shorts', fi: 'Shortsit', cs: 'Šortky', ro: 'Pantaloni scurți',
  tr: 'Şortlar', ja: 'ショートパンツ', ko: '반바지', id: 'Celana pendek',
  vi: 'Quần short', th: 'กางเกงขาสั้น', uk: 'Шорти',
};

const sourceLabels = {...categoryMessages, Shorts: 'shorts'};
const categoryKeys = Object.fromEntries(
  Object.entries(sourceLabels).map(([name, key]) => [name.toLowerCase(), key]),
);
const marketplaces = {
  'zh-CN': { Weidian: '微店' },
  'zh-TW': { Weidian: '微店' },
};

export function localizedMarketplace(name, locale) {
  return marketplaces[locale]?.[name] ?? name;
}

function categoryLabel(key, locale) {
  if (key === 'shorts') return shortLabels[locale];
  return languages[locale].messages[key];
}

export function productLabel(name, locale) {
  if (locale === 'en') return name;
  const match = name.match(/^(.+?)-(\d+)$/u);
  if (!match) return name;
  const key = categoryKeys[match[1].toLowerCase()];
  const translated = categoryLabel(key, locale);
  return translated ? translated + '-' + match[2] : name;
}

function labelKey(value) {
  return value.normalize('NFKC')
    .toLowerCase()
    .replace(/[\s‐‑‒–—-]+(?=\d+$)/u, '-')
    .replace(/\s+/gu, ' ')
    .trim();
}

export function sourceSearchTerm(keyword, locale, names) {
  if (locale === 'en') return keyword;
  const target = labelKey(keyword);
  const product = names.find((name) => labelKey(productLabel(name, locale)) === target);
  if (product) return product;
  const category = Object.entries(sourceLabels).find(([, key]) => labelKey(categoryLabel(key, locale)) === target);
  return category?.[0] ?? keyword;
}
