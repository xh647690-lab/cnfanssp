export const origin = 'https://www.cnfanssp.com';
export const cssbuyOrigin = 'https://www.cssbuy.com';
export const search = cssbuyOrigin + '/shop/shopSearch';
export const searchURL = (query) => search + '?' + new URLSearchParams({ search: query, type: 'text' });
export const catalog = origin + '/AllProducts/';
export const register = cssbuyOrigin + '/login/register?pageType=create';
export const brandLogo = 'https://assets.cssbuy.com/static/icon/logo.svg';
export const favicon = '/favicon.png';
export const marketplace = 'https://weidian.com/item.html?itemID=7632511460';
export const buy = cssbuyOrigin + '/shop/goodsDetail?type=micro&id=7632511460';
export const item = origin + '/AllProducts/6667.html';
export const jerseyImage = origin + '/uploads/allimg/20260430/1-26043021142K50.jpg';
export const categories = [
  ['shoes', 'Shoes', 'shoes'], ['sweats', 'Hoodies & sweaters', 'hoodie'],
  ['tees', 'T-shirts', 'T-shirt'], ['jackets', 'Jackets', 'jacket'],
  ['bottoms', 'Pants & shorts', 'casual pants'], ['caps', 'Headwear', 'cap'],
  ['accessories', 'Accessories', 'fashion accessories'], ['jerseys', 'Jerseys', 'jersey'],
  ['electronics', 'Electronics', 'electronic accessories'], ['other', 'Other', null]
];
