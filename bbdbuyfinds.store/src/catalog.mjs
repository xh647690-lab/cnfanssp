export const origin = 'https://www.cnfanssp.com';
export const exampleId = '7632511460';
export const examplePage = '/AllProducts/6667.html';
export const seller = 'https://weidian.com/item.html?itemID=' + exampleId;
export const agent = 'https://www.bbdbuy.com/';

export const categoryPaths = [
  '/shoes/', '/hoodies-sweaters/', '/t-shirts/', '/jackets/', '/pants-shorts/',
  '/headwear/', '/accessories/', '/jersey/', '/electronics/', '/short-sets/', '/other-stuff/',
];

// Verified CNFansSP listings for the initial render and upstream downtime.
export const listings = [
  [6676, 'Electronics-1', '20260802/1-260P2105302546.jpg', '39.67'],
  [6675, 'Sweatshirts-1', '20260622/1-26062210434O09.gif', '32.78'],
  [6674, 'Other Stuff-1', '20260622/1-260622104102I7.webp', '10.88'],
  [6673, 'shoes-1', '20260529/1-26052913233NI.webp', '47.52'],
  [6672, 'Shorts-1', '20260529/1-26052913212RY.webp', '21.90'],
  [6671, 'Shorts-1', '20260512/1-26051211134T20.webp', '37.88'],
  [6670, 'Sweatshirts-1', '20260512/1-260512105I5203.webp', '30.17'],
  [6669, 'Pants/Shorts-1', '20260506/1-260506104514J0.webp', '26.03'],
  [6668, 'Sweatshirts-1', '20260506/1-26050610431M04.webp', '23.28'],
  [6667, 'Jersey-60', '20260430/1-26043021142K50.jpg', '13.64'],
  [6666, 'Jersey-59', '20260430/1-260430211425539.jpg', '13.64'],
  [6665, 'Jersey-58', '20260430/1-260430211423422.jpg', '13.64'],
].map(([id, name, image, price]) => ({
  name, image: origin + '/uploads/allimg/' + image, price, currency: 'USD', detail: origin + '/AllProducts/' + id + '.html',
}));

export const feature = listings.find(item => item.detail.endsWith(examplePage));
