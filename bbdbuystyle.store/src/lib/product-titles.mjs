const productTypes = {
  accessory: 'accessories',
  accessories: 'accessories',
  electronics: 'electronics',
  hat: 'headwear',
  headwear: 'headwear',
  hoodies: 'sweaters',
  hoodie: 'sweaters',
  jacket: 'jackets',
  jackets: 'jackets',
  jersey: 'jersey',
  jerseys: 'jersey',
  'other stuff': 'other',
  pants: 'pants',
  'pants/shorts': 'pants',
  shoe: 'shoes',
  shoes: 'shoes',
  shorts: 'shorts',
  'short sets': 'shortSets',
  socks: 'socks',
  socsks: 'socks',
  sweatshirt: 'sweaters',
  sweatshirts: 'sweaters',
  't-shirt': 'shirts',
  't-shirts': 'shirts',
};

export function localizeProductTitle(name, language, strings) {
  if (language === 'en') return name;
  const parts = name.trim().match(/^(.+?)(\s*[-–—]\s*\d+)?$/u);
  const key = parts && productTypes[parts[1].trim().toLowerCase()];
  return key && strings[key] ? strings[key] + (parts[2] ?? '') : name;
}
