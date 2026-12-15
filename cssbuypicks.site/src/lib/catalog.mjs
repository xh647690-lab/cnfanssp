export const origin = 'https://www.cnfanssp.com';
export const cssbuyOrigin = 'https://www.cssbuy.com';
export const search = origin + '/search.html';
export const searchChannel = '2';
export const searchURL = (query) => search + '?' + new URLSearchParams({ channelid: searchChannel, keywords: query });
export const catalog = origin + '/AllProducts/';
export const register = cssbuyOrigin + '/login/register?pageType=create';
export const brandLogo = 'https://assets.cssbuy.com/static/icon/logo.svg';
export const favicon = '/favicon.png';
export const marketplace = 'https://weidian.com/item.html?itemID=7632511460';
export const buy = cssbuyOrigin + '/shop/goodsDetail?type=micro&id=7632511460';
export const item = origin + '/AllProducts/6667.html';
export const jerseyImage = origin + '/uploads/allimg/20260430/1-26043021142K50.jpg';
export const categories = [
  ["shoes", "Shoes", "/shoes/"],
  ["sweats", "Hoodies & sweaters", "/hoodies-sweaters/"],
  ["tees", "T-shirts", "/t-shirts/"],
  ["jackets", "Jackets", "/jackets/"],
  ["bottoms", "Pants & shorts", "/pants-shorts/"],
  ["caps", "Headwear", "/headwear/"],
  ["accessories", "Accessories", "/accessories/"],
  ["jerseys", "Jerseys", "/Jersey/"],
  ["electronics", "Electronics", "/electronics/"],
  ["other", "Other", "/other-stuff/"]
];

// Verified CNFansSP listings used for the category grid and when the live catalog is unavailable.
export const pickedProducts = [
  ["Jersey-60", "/AllProducts/6667.html", "/uploads/allimg/20260430/1-26043021142K50.jpg"],
  ["shoes-60", "/AllProducts/6050.html", "/uploads/allimg/20260416/1-260416213T1S9.jpg"],
  ["Hoodie-60", "/AllProducts/6127.html", "/uploads/allimg/20260429/1-2604291534502K.jpg"],
  ["T-Shirts-60", "/AllProducts/6187.html", "/uploads/allimg/20260429/1-260429162000554.jpg"],
  ["Jackets-60", "/AllProducts/6247.html", "/uploads/allimg/20260429/1-2604291F305238.jpg"],
  ["Pants/Shorts-60", "/AllProducts/6307.html", "/uploads/allimg/20260429/1-260429210FTJ.jpg"],
  ["Headwear-60", "/AllProducts/6367.html", "/uploads/allimg/20260429/1-26042921502VA.jpg"],
  ["Accessories-60", "/AllProducts/6427.html", "/uploads/allimg/20260430/1-260430161230537.jpg"]
].map(([name, detailPath, imagePath]) => ({ name, href: origin + detailPath, image: origin + imagePath }));
