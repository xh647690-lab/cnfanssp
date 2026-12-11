export const productLabels = {
  shoe: 'Shoes',
  sock: 'Socks',
  hoodie: 'Hoodie',
  tShirt: 'T-shirt',
  jacket: 'Jacket',
  pantsShorts: 'Pants/shorts',
  jersey: 'Sports jersey',
  headwear: 'Headwear',
  electronics: 'Electronics',
  accessories: 'Accessories',
  sweatshirt: 'Sweatshirt'
};

const aliases = {
  shoe: 'shoe', shoes: 'shoe',
  sock: 'sock', socks: 'sock', socsks: 'sock',
  hoodie: 'hoodie', hoodies: 'hoodie',
  't-shirt': 'tShirt', 't-shirts': 'tShirt',
  jacket: 'jacket', jackets: 'jacket',
  'pants/shorts': 'pantsShorts',
  jersey: 'jersey', jerseys: 'jersey',
  headwear: 'headwear',
  electronics: 'electronics',
  accessories: 'accessories',
  sweatshirt: 'sweatshirt', sweatshirts: 'sweatshirt'
};

export function productLabel(name) {
  const numberedTitle = /^(.+?)-(\d+)$/.exec(name);
  const key = numberedTitle && aliases[numberedTitle[1].toLowerCase()];
  return key ? { key: 'product.' + key, number: numberedTitle[2] } : {};
}
