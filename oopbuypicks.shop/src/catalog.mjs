import { load } from 'cheerio';

export const source = 'https://www.cnfanssp.com';
export const sample = source + '/AllProducts/6667.html';
export const register = 'https://oopbuy.com/register';
export const buy = 'https://oopbuy.com/product/weidian/7632511460?inviteCode=U68CWQBN5';
export const languages = {en:'English', zh:'简体中文', de:'Deutsch', es:'Español', fr:'Français'};
const rows = {
  en:['Home','Categories','Catalog','Register','Find your next pick.','Browse products from CNFansSP and open the original listing before ordering through Oopbuy.','Search products','Search','Browse categories','Latest products','Full catalog','View details','Buy on Oopbuy','Independent product directory','The catalog is temporarily unavailable. Open CNFansSP to browse.'],
  zh:['首页','分类','商品目录','注册','找到你的下一件好物','浏览 CNFansSP 商品，核对原始详情后可前往 Oopbuy 代购。','搜索商品','搜索','浏览分类','最新商品','完整目录','查看详情','前往 Oopbuy 购买','独立商品目录','暂时无法读取商品，请前往 CNFansSP 浏览。'],
  de:['Startseite','Kategorien','Katalog','Registrieren','Entdecke neue Produkte.','Stöbere bei CNFansSP und prüfe das Originalangebot vor deiner Bestellung über Oopbuy.','Produkte suchen','Suchen','Kategorien entdecken','Neueste Produkte','Gesamter Katalog','Details ansehen','Bei Oopbuy kaufen','Unabhängiger Produktkatalog','Der Katalog ist vorübergehend nicht verfügbar. Öffne CNFansSP.'],
  es:['Inicio','Categorías','Catálogo','Registrarse','Encuentra tu próximo favorito.','Explora los productos de CNFansSP y revisa la ficha original antes de pedir con Oopbuy.','Buscar productos','Buscar','Explorar categorías','Últimos productos','Catálogo completo','Ver detalles','Comprar en Oopbuy','Directorio independiente','El catálogo no está disponible temporalmente. Abre CNFansSP.'],
  fr:['Accueil','Catégories','Catalogue','Inscription','Trouvez votre prochain coup de cœur.','Parcourez CNFansSP et consultez la fiche d’origine avant de commander via Oopbuy.','Rechercher des produits','Rechercher','Parcourir les catégories','Derniers produits','Catalogue complet','Voir les détails','Acheter via Oopbuy','Catalogue indépendant','Le catalogue est temporairement indisponible. Ouvrez CNFansSP.'],
};
export const copy = Object.fromEntries(Object.entries(rows).map(([lang, values]) => [lang,
  Object.fromEntries('home categories catalog register headline intro placeholder search browse latest full detail buy footer unavailable'.split(' ').map((key, i) => [key, values[i]]))]));
export const categoriesByLocale = {
  zh:['鞋履','卫衣与毛衣','T 恤','夹克','裤装','帽饰','配件','球衣','电子产品','其他'],
  de:['Schuhe','Pullover','T-Shirts','Jacken','Hosen','Kopfbedeckungen','Accessoires','Trikots','Elektronik','Sonstiges'],
  es:['Calzado','Sudaderas','Camisetas','Chaquetas','Pantalones','Gorras','Accesorios','Camisetas deportivas','Electrónica','Otros'],
  fr:['Chaussures','Sweats','T-shirts','Vestes','Pantalons','Chapeaux','Accessoires','Maillots','Électronique','Autres'],
};
function sourceUrl(path) {
  if (!path) return '';
  const url = new URL(path, source);
  return url.origin === source ? url.href : '';
}
async function getPage(path) {
  try {
    const response = await fetch(source + path, {signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw new Error(String(response.status));
    return load(await response.text());
  } catch (error) {
    console.warn('CNFansSP', path, error.message);
    return load('');
  }
}
async function loadCatalog() {
  const [$home, $catalog] = await Promise.all([getPage('/'), getPage('/AllProducts/')]);
  const categories = $home('a.category-item').toArray().map(element => ({
    href: sourceUrl($home(element).attr('href')),
    name: $home(element).find('h3').text().trim(),
  })).filter(item => item.href && item.name);
  const products = $catalog('.product-grid .product-card').slice(0, 12).toArray().map(element => {
    const card = $catalog(element);
    return {
      href: sourceUrl(card.find('a.product-image').attr('href')),
      image: sourceUrl(card.find('img[data-src]').attr('data-src')),
      name: card.find('.product-name').text().trim(),
      price: card.find('.product-price').text().trim(),
    };
  }).filter(item => item.href && item.name && item.image);
  console.info(`CNFansSP: ${categories.length} categories, ${products.length} products`);
  return {categories, products};
}
let catalog;
export function getCatalog() {
  return catalog ??= loadCatalog();
}
