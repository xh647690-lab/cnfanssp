const labels = {
  shoes: 'shoes', hoodie: 'hoodies', sweatshirts: 'hoodies', 't-shirt': 'tees', jacket: 'jackets',
  pants: 'pants', shorts: 'pants', headwear: 'hats', accessories: 'accessories',
  jersey: 'jerseys', electronics: 'electronics', 'other stuff': 'other',
};

export function productLabel(title) {
  const match = /^(.+?)[ -]+(\d+)$/.exec(title);
  if (!match || !Object.hasOwn(labels, match[1].toLowerCase())) return {};
  return { 'data-product': labels[match[1].toLowerCase()], 'data-product-number': match[2] };
}
