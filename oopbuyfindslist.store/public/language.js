const keys = ['catalog','categories','register','source','intro','search','latest','view','buy','footer'];
const labels = {
  en: ['Catalog','Categories','Register on Oopbuy','PRODUCT DIRECTORY BY CNFANSSP','Find products in CNFansSP and open the original listings.','Search','Latest products','View full catalog','Open in Oopbuy','Independent picklist · Product source'],
  zh: ['商品目录','分类','注册 Oopbuy','商品目录由 CNFANSSP 提供','浏览 CNFansSP 商品，打开原始商品详情。','搜索','最新商品','查看完整目录','在 Oopbuy 打开','独立选品目录 · 商品来源'],
  es: ['Catálogo','Categorías','Registrarse en Oopbuy','DIRECTORIO DE CNFANSSP','Busca productos en CNFansSP y abre las fichas originales.','Buscar','Últimos productos','Ver catálogo completo','Abrir en Oopbuy','Lista independiente · Fuente de productos'],
  fr: ['Catalogue','Catégories','Créer un compte Oopbuy','RÉPERTOIRE DE CNFANSSP','Trouvez des articles sur CNFansSP et ouvrez les fiches originales.','Rechercher','Derniers produits','Voir le catalogue complet','Ouvrir sur Oopbuy','Liste indépendante · Source des produits'],
  de: ['Katalog','Kategorien','Bei Oopbuy registrieren','PRODUKTVERZEICHNIS VON CNFANSSP','Finde Produkte auf CNFansSP und öffne die Originalangebote.','Suchen','Neueste Produkte','Gesamten Katalog ansehen','In Oopbuy öffnen','Unabhängige Liste · Produktquelle']
};
const names = {
  zh: ['鞋类','连帽衫与毛衣','T 恤','夹克','长裤与短裤','帽饰','配饰','球衣','电子产品','其他'],
  es: ['Calzado','Sudaderas y jerséis','Camisetas','Chaquetas','Pantalones','Gorras y sombreros','Accesorios','Camisetas deportivas','Electrónica','Otros'],
  fr: ['Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons et shorts','Chapeaux','Accessoires','Maillots','Électronique','Autres'],
  de: ['Schuhe','Hoodies und Pullover','T-Shirts','Jacken','Hosen und Shorts','Kopfbedeckungen','Accessoires','Trikots','Elektronik','Sonstiges']
};
const navigation = {
  en: ['FAQ', 'Guides'], zh: ['常见问题', '购物指南'], es: ['Preguntas frecuentes', 'Guías'],
  fr: ['Questions fréquentes', 'Guides'], de: ['Häufige Fragen', 'Ratgeber']
};
const selector = document.querySelector('#language');
const search = document.querySelector('#search');
const categories = Array.from(document.querySelectorAll('[data-category]'));
const originalNames = categories.map((link) => link.textContent);
const englishCategory = ['Shoes','Hoodies/Sweaters','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Jersey','Electronics','Other Stuff'];
function render(language) {
  const translations = labels[language];
  document.documentElement.lang = language;
  selector.value = language;
  document.querySelectorAll('[data-t]').forEach((node) => {
    const key = node.dataset.t;
    node.textContent = key === 'faq' ? navigation[language][0] : key === 'guides' ? navigation[language][1] : translations[keys.indexOf(key)];
  });
  categories.forEach((link, index) => {
    const categoryIndex = englishCategory.indexOf(originalNames[index]);
    link.textContent = names[language]?.[categoryIndex] ?? originalNames[index];
  });
  if (search) {
    search.placeholder = translations[5] + '…';
    search.setAttribute('aria-label', translations[5]);
  }
  document.querySelectorAll('a[href^="/"]').forEach((link) => {
    const target = new URL(link.href);
    if (language === 'en') target.searchParams.delete('lang');
    else target.searchParams.set('lang', language);
    link.href = target.pathname + target.search + target.hash;
  });
}
const initial = new URL(location.href).searchParams.get('lang') ?? localStorage.getItem('language');
render(Object.hasOwn(labels, initial) ? initial : 'en');
selector.addEventListener('change', () => {
  const language = selector.value;
  localStorage.setItem('language', language);
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  history.replaceState(null, '', url);
  render(language);
});
