import { languages, languageCopy } from './labels.js';

const categoryAliases = [
  [/^(?:shoes?|sneakers?|footwear)$/i, 0],
  [/^(?:hoodies?|sweatshirts?|sweaters?|hoodies\s*[/&]\s*sweaters)$/i, 1],
  [/^t[- ]?shirts?$/i, 2],
  [/^(?:jackets?|outerwear)$/i, 3],
  [/^(?:pants|shorts|pants\s*[/&]\s*shorts)$/i, 4],
  [/^(?:headwear|caps?|hats?)$/i, 5],
  [/^accessor(?:y|ies)$/i, 6],
  [/^short sets?$/i, 8],
  [/^electronics?$/i, 9],
  [/^other (?:finds|stuff)$/i, 10],
];

export function localizeProductName(name, code) {
  if (code === 'en') return name;
  const match = name.match(/^(.+?)(\s*[-–#]\s*\d+)?$/u);
  if (!match) return name;
  const [, type, suffix = ''] = match;
  if (/^jerseys?$/i.test(type)) return languageCopy[code][2] + suffix;
  const category = categoryAliases.find(([pattern]) => pattern.test(type));
  return category ? languages[code].categories[category[1]] + suffix : name;
}
