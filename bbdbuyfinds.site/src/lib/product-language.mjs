// Keep marketplace names and model names. Translate catalog labels such as Jersey-60.
const jersey = {
  zh:'球衣',de:'Trikot',es:'Camiseta deportiva',fr:'Maillot',it:'Maglia sportiva',
  pt:'Camisola desportiva',nl:'Sportshirt',pl:'Koszulka sportowa',ro:'Tricou sportiv',
  sv:'Matchtröja',da:'Sportstrøje',fi:'Pelipaita',el:'Αθλητική φανέλα',cs:'Dres',
  hu:'Mez',bg:'Спортна фланелка',sk:'Dres',hr:'Dres',tr:'Forma',
  ja:'ユニフォーム',ar:'قميص رياضي'
};

const prefixes = {
  'shoes':'shoes', 'hoodies':'hoodies', 'sweatshirts':'hoodies', 't-shirts':'shirts',
  'jackets':'jackets', 'pants/shorts':'pants', 'shorts':'pants', 'headwear':'headwear',
  'accessories':'accessories', 'electronics':'electronics', 'other stuff':'other'
};

export function productName(name, code, labels) {
  if (code === 'en') return name;
  const match = /^(.+?)[ -]([0-9]+)$/.exec(name);
  if (!match) return name;
  const prefix = match[1].toLowerCase();
  const label = prefix === 'jersey' ? jersey[code] : labels[prefixes[prefix]];
  return label ? label + '-' + match[2] : name;
}
