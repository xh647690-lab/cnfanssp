export const upstream = 'https://www.cnfanssp.com';
const detail = id => upstream + '/AllProducts/' + id + '.html';
const photo = path => upstream + '/uploads/allimg/' + path;

export const featured = {
  title: 'Jersey-60',
  url: detail(6667),
  image: photo('20260430/1-26043021142K50.jpg'),
  price: '¥99',
  id: '7632511460',
  buy: 'https://www.bbdbuy.com/goods/WEIDIAN/7632511460?from=search'
};

// Verified links from the CNFansSP homepage and detail pages, shown while the live directory loads.
export const snapshot = {
  products: [
    featured,
    { title: 'Jersey-59', url: detail(6666), image: photo('20260430/1-260430211425539.jpg'), price: '¥99' },
    { title: 'Syna World Hoodie & Pants Set', url: detail(4258), image: photo('20251225/1-251225140520155.webp'), price: '¥138' },
    { title: 'Corteiz bolo down puffer jacket v2', url: detail(1699), image: photo('20251113/1-251113144025D0.webp'), price: '¥298' }
  ],
  categories: [
    ['Shoes', 'shoes'], ['Hoodies/Sweaters', 'hoodies-sweaters'], ['T-Shirts', 't-shirts'],
    ['Jackets', 'jackets'], ['Pants/Shorts', 'pants-shorts'], ['Headwear', 'headwear'],
    ['Accessories', 'accessories'], ['Jersey', 'Jersey'], ['Electronics', 'electronics'], ['Other Stuff', 'other-stuff']
  ].map(([title, path]) => ({ title, url: upstream + '/' + path + '/' }))
};
