import { keys, languages } from './locales';

const numberedName = /^(.+?)[\s-]+(\d+)$/u;

const sourceLabels: Record<string, number> = {
  'shoes': 0, 'sweatshirt': 1, 'sweatshirts': 1, 'hoodies': 1, 't-shirts': 2,
  'jackets': 3, 'pants/shorts': 4, 'headwear': 5, 'accessories': 6, 'jersey': 7,
  'jerseys': 7, 'short sets': 8, 'electronics': 9, 'other stuff': 10,
};

export function localizeProductName(name: string, language: string) {
  if (language === 'en') return name;
  const match = numberedName.exec(name);
  if (!match) return name;
  const [, label, number] = match;
  const normalized = label.toLowerCase();
  const locale = languages[language];
  const translated = normalized === 'shorts'
    ? locale.text[keys.indexOf('shorts')]
    : locale.categories[sourceLabels[normalized]];
  return translated ? translated + '-' + number : name;
}
