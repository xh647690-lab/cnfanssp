const keys = ['home','browse','categories','register','title','intro','placeholder','search','featured','details','buy','latest','all','footer'];
const make = (labels, strings) => ({ labels, ...Object.fromEntries(keys.map((key, index) => [key, strings[index]])) });
export const locales = {
  en: make('English', ['Home','Spreadsheet','Categories','Register on Oopbuy','Oopbuy Spreadsheet','Browse real listings, check the original product photos and open your pick in Oopbuy.','Try jerseys, sneakers or bags','Search','Featured listing','View listing','Buy via Oopbuy','Recently listed','Full catalog','Independent catalog. Product listings and photos from CNFansSP.']),
  zh: make('简体中文', ['首页','商品目录','分类','注册 Oopbuy','Oopbuy 商品目录','浏览主站商品、查看原始图片，选好后前往 Oopbuy 购买。','试试 Jersey、Sneakers 或 Bags','搜索','精选商品','查看详情','去 Oopbuy 购买','最近上架','完整目录','独立商品目录。商品与图片来自 CNFansSP。']),
  de: make('Deutsch', ['Start','Katalog','Kategorien','Bei Oopbuy registrieren','Oopbuy-Katalog','Entdecke Angebote, prüfe Originalfotos und öffne deinen Fund bei Oopbuy.','Suche nach Trikots, Sneakern oder Taschen','Suchen','Ausgewähltes Angebot','Details ansehen','Über Oopbuy kaufen','Neue Angebote','Vollständiger Katalog','Unabhängiger Katalog. Angebote und Fotos von CNFansSP.']),
  es: make('Español', ['Inicio','Catálogo','Categorías','Registrarse en Oopbuy','Catálogo de Oopbuy','Explora productos, revisa las fotos originales y abre tu selección en Oopbuy.','Prueba camisetas, zapatillas o bolsos','Buscar','Producto destacado','Ver detalles','Comprar en Oopbuy','Novedades','Catálogo completo','Catálogo independiente. Productos e imágenes de CNFansSP.']),
  fr: make('Français', ['Accueil','Catalogue','Catégories',"S’inscrire sur Oopbuy",'Catalogue Oopbuy','Parcourez les articles, consultez les photos originales et ouvrez votre sélection sur Oopbuy.','Essayez maillots, baskets ou sacs','Rechercher','Article à la une','Voir la fiche','Acheter via Oopbuy','Ajouts récents','Catalogue complet','Catalogue indépendant. Articles et photos de CNFansSP.']),
};

const categories = ['Shoes', 'Sweatshirts', 'T-Shirts', 'Jackets', 'Pants/Shorts', 'Headwear', 'Accessories', 'Short Sets', 'Electronics', 'Other Stuff', 'Jersey'];
const categoryLabels = {
  zh: ['鞋类', '卫衣', 'T 恤', '夹克', '裤装 / 短裤', '帽饰', '配件', '短装套装', '电子产品', '其他', '球衣'],
  de: ['Schuhe', 'Sweatshirts', 'T-Shirts', 'Jacken', 'Hosen und Shorts', 'Kopfbedeckungen', 'Accessoires', 'Shorts-Sets', 'Elektronik', 'Sonstiges', 'Trikots'],
  es: ['Calzado', 'Sudaderas', 'Camisetas', 'Chaquetas', 'Pantalones y shorts', 'Gorras y sombreros', 'Accesorios', 'Conjuntos cortos', 'Electrónica', 'Otros', 'Camisetas deportivas'],
  fr: ['Chaussures', 'Sweats', 'T-shirts', 'Vestes', 'Pantalons et shorts', 'Chapeaux et bonnets', 'Accessoires', 'Ensembles courts', 'Électronique', 'Autres', 'Maillots'],
};
export const categoryLabel = (language, name) => categoryLabels[language]?.[categories.indexOf(name)] ?? name;
