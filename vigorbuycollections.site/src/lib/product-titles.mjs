const productTypes = {
  accessories: 'accessories',
  electronics: 'electronics',
  headwear: 'headwear',
  jackets: 'jackets',
  jersey: 'jersey',
  'other stuff': 'other',
  'pants/shorts': 'pants',
  shoes: 'shoes',
  shorts: 'shorts',
  'short sets': 'shortSets',
  sweatshirts: 'sweaters',
  't-shirts': 'shirts',
};

export function localizeProductTitle(name, language, catalogCopy, editorialCopy) {
  if (language === 'en') return name;
  const parts = name.match(/^(.+?)(\s*-\s*\d+)$/);
  const key = parts && productTypes[parts[1].toLowerCase()];
  const translated = key && (catalogCopy[key] ?? editorialCopy[key]);
  return translated ? translated + parts[2] : name;
}
