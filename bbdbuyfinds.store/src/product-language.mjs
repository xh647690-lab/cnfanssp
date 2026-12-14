import { languages } from './languages.mjs';

const categoryIndex = {
  shoe: 0, shoes: 0, hoodie: 1, hoodies: 1, sweatshirt: 1, sweatshirts: 1,
  't-shirt': 2, 't-shirts': 2, jacket: 3, jackets: 3, pants: 4, shorts: 4, 'pants/shorts': 4,
  headwear: 5, accessory: 6, accessories: 6, jersey: 7, jerseys: 7,
  electronics: 8, 'short sets': 9, 'other stuff': 10,
};

export function productLabel(name, locale) {
  if (locale === 'en') return name;
  const match = /^(.+?)(\s*[-–]\s*\d+)$/u.exec(name);
  if (!match) return name;
  const index = categoryIndex[match[1].trim().toLowerCase()];
  return index === undefined ? name : languages[locale].categories[index] + match[2];
}
