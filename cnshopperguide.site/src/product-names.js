const chineseTypes = {
  'electronics': '电子产品',
  'sweatshirts': '卫衣',
  'other stuff': '其他商品',
  'shoes': '鞋类',
  'shorts': '短裤',
  'pants/shorts': '长裤和短裤',
  'jersey': '球衣',
};

export function chineseProductName(name) {
  const parts = name.match(/^(.+?)(-\d+)$/);
  const label = parts && chineseTypes[parts[1].toLowerCase()];
  return label ? label + parts[2] : name;
}
