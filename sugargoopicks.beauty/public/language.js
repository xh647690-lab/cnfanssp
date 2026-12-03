const keys = ['catalog','categories','register','intro','search','all','details','buy','footer','placeholder','searchLabel'];
const copy = {
  en:['Catalog','Categories','Register','Find products in the CNFansSP catalog, check the seller details, and open your pick in Sugargoo.','Search','All products','View details','Buy on Sugargoo','Independent directory · Product data from CNFansSP','Search jerseys, shoes, bags…','Search CNFansSP'],
  zh:['商品目录','分类','注册','从 CNFansSP 查找商品、查看卖家详情，再到 Sugargoo 购买。','搜索','全部商品','查看详情','前往 Sugargoo 购买','独立商品目录 · 数据来自 CNFansSP','搜索球衣、鞋、包……','搜索 CNFansSP'],
  es:['Catálogo','Categorías','Registrarse','Busca productos en CNFansSP, consulta la ficha del vendedor y abre el artículo en Sugargoo.','Buscar','Todos los productos','Ver detalles','Comprar en Sugargoo','Directorio independiente · Datos de CNFansSP','Buscar camisetas, zapatos, bolsos…','Buscar en CNFansSP'],
  fr:['Catalogue','Catégories','S’inscrire','Trouvez un article dans CNFansSP, consultez la fiche du vendeur et ouvrez-le dans Sugargoo.','Rechercher','Tous les produits','Voir la fiche','Acheter sur Sugargoo','Annuaire indépendant · Données de CNFansSP','Chercher des maillots, chaussures, sacs…','Rechercher sur CNFansSP'],
  de:['Katalog','Kategorien','Registrieren','Finde Artikel bei CNFansSP, prüfe die Händlerdetails und öffne den Artikel in Sugargoo.','Suchen','Alle Produkte','Details ansehen','Bei Sugargoo kaufen','Unabhängiges Verzeichnis · Produktdaten von CNFansSP','Trikots, Schuhe, Taschen suchen …','CNFansSP durchsuchen']
};
const categoryNames = ['Shoes','Sweatshirts','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Short Sets','Electronics','Other Stuff','Jersey'];
const translated = {
  zh:['鞋','卫衣','T 恤','外套','裤装／短裤','帽饰','配饰','短装套装','电子产品','其他','球衣'],
  es:['Zapatos','Sudaderas','Camisetas','Chaquetas','Pantalones','Gorras y sombreros','Accesorios','Conjuntos cortos','Electrónica','Otros','Camisetas deportivas'],
  fr:['Chaussures','Sweats','T-shirts','Vestes','Pantalons et shorts','Chapeaux','Accessoires','Ensembles courts','Électronique','Autres','Maillots'],
  de:['Schuhe','Sweatshirts','T-Shirts','Jacken','Hosen und Shorts','Kopfbedeckungen','Accessoires','Kurze Sets','Elektronik','Sonstiges','Trikots']
};
const query = document.querySelector('#query');
function renderLanguage(language) {
  const labels = Object.fromEntries(keys.map((key,index) => [key,copy[language][index]]));
  document.documentElement.lang = language === 'zh' ? 'zh-Hans' : language;
  if (query) {
    query.placeholder = labels.placeholder;
    query.setAttribute('aria-label', labels.searchLabel);
  }
  Object.assign(labels, editorial[language]);
  document.querySelectorAll('[data-t]').forEach(element => { element.textContent = labels[element.dataset.t] ?? element.textContent; });
  document.querySelectorAll('[data-category]').forEach(element => {
    const original = element.dataset.category;
    element.textContent = translated[language]?.[categoryNames.indexOf(original)] ?? original;
  });
}

const editorial = {
  en:{},
  zh:{faq:'常见问题',guides:'文章',allFaq:'全部常见问题',allGuides:'全部文章',source:'Sugargoo 官方指南'},
  es:{faq:'Preguntas frecuentes',guides:'Artículos',allFaq:'Todas las preguntas',allGuides:'Todos los artículos',source:'Guía oficial de Sugargoo'},
  fr:{faq:'Questions fréquentes',guides:'Articles',allFaq:'Toutes les questions',allGuides:'Tous les articles',source:'Guide officiel Sugargoo'},
  de:{faq:'Häufige Fragen',guides:'Artikel',allFaq:'Alle Fragen',allGuides:'Alle Artikel',source:'Offizieller Sugargoo-Leitfaden'}
};
const locale = document.documentElement.lang.split('-')[0];
renderLanguage(Object.hasOwn(copy, locale) ? locale : 'en');
function openLinkedQuestion() {
  if (/^#faq-\d+$/.test(location.hash)) {
    const question = document.getElementById(location.hash.slice(1));
    if (question) question.open = true;
  }
}
openLinkedQuestion();
window.addEventListener('hashchange', openLinkedQuestion);
