export const origin = 'https://www.cnfanssp.com';
export const love = 'https://www.lovegobuy.com/';
export const detail = origin + '/AllProducts/6667.html';
export const buy = love + 'product?id=7632511460&invite_code=161CPG&shop_type=weidian';

const absolute = (path) => new URL(path, origin).href;
const labels = [
  ['Shoes','鞋履','Zapatos'], ['Hoodies/Sweaters','卫衣与针织','Sudaderas'],
  ['T-Shirts','T 恤','Camisetas'], ['Jackets','夹克','Chaquetas'],
  ['Pants/Shorts','裤装','Pantalones'], ['Headwear','帽饰','Gorras'],
  ['Accessories','配饰','Accesorios'], ['Jersey','球衣','Camisetas deportivas'],
  ['Electronics','电子产品','Electrónica'], ['Other Stuff','其他','Otros'],
];

export async function loadCatalog() {
  const response = await fetch(origin, {signal: AbortSignal.timeout(25000)});
  if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
  const html = await response.text();
  const categories = Array.from(html.matchAll(/href="([^"]+)" class="category-item[^"]*">[\s\S]*?<h3>([^<]+)<\/h3>/g), ([,path,name]) => ({
    url: absolute(path), names: labels.find(([english]) => english === name) ?? [name,name,name]
  }));
  const products = Array.from(html.matchAll(/href="([^"]+)" class="product-image">\s*<img[^>]*data-src="([^"]+)"[^>]*alt="([^"]+)"[\s\S]*?class="product-price">([^<]+)</g), ([,path,img,name,price]) => ({
    url: absolute(path), img: absolute(img), name, price: price.trim()
  })).slice(0, 8);
  if (!categories.length || products.length < 4) throw new Error('CNFansSP catalog markup changed');
  return {categories, products};
}
