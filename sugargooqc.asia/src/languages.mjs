export const languages = { en: 'English', zh: '简体中文', es: 'Español', fr: 'Français' };
export const copy = {
  en: ['Home','Catalog','Categories','Sign up','Browse the CNFansSP catalog and open seller listings to find your next Sugargoo purchase.','Search products','Search','Browse all products','Latest products','View details','Buy with Sugargoo','Independent catalog sourced from CNFansSP.','Product ID','Language','Try jerseys, shoes, jackets…'],
  zh: ['首页','商品目录','商品分类','注册','浏览 CNFansSP 商品目录，查看卖家链接并通过 Sugargoo 代购。','搜索商品','搜索','浏览全部商品','最新商品','查看详情','通过 Sugargoo 购买','独立商品目录，数据来自 CNFansSP。','商品 ID','语言','试搜球衣、鞋子或夹克…'],
  es: ['Inicio','Catálogo','Categorías','Registrarse','Explora el catálogo de CNFansSP y abre los anuncios de vendedores para comprar con Sugargoo.','Buscar productos','Buscar','Ver todos los productos','Últimos productos','Ver detalles','Comprar con Sugargoo','Catálogo independiente con datos de CNFansSP.','ID del producto','Idioma','Prueba con camisetas, zapatos o chaquetas…'],
  fr: ['Accueil','Catalogue','Catégories','Inscription','Parcourez le catalogue CNFansSP et ouvrez les annonces des vendeurs pour acheter avec Sugargoo.','Rechercher un produit','Rechercher','Voir tous les produits','Derniers produits','Voir les détails','Acheter avec Sugargoo','Catalogue indépendant alimenté par CNFansSP.','ID du produit','Langue','Essayez maillot, chaussures ou veste…']
};

export const readingCopy = {
  en: { faq: 'FAQ', guides: 'Guides', latestFaq: 'Latest FAQ', latestGuides: 'Latest guides', allFaq: 'All FAQ', allGuides: 'All guides', more: 'Read the guide', sources: 'Sources', note: '', sections: 'FAQ topics', faqIntro: 'Find answers about browsing listings, ordering, warehouse checks and shipping.', guidesIntro: 'Step-by-step guides for using seller links, checking warehouse photos and preparing a parcel.', categoryIntro: 'Choose a category to open the matching CNFansSP listings.', source: 'Sugargoo official guide', extra: 'Related source' },
  zh: { faq: '常见问题', guides: '购买指南', latestFaq: '最新常见问题', latestGuides: '最新购买指南', allFaq: '查看全部问题', allGuides: '查看全部指南', more: '阅读指南', sources: '参考来源', note: '问题和指南正文目前为英文。', sections: '问题分类', faqIntro: '查找商品浏览、下单、仓库质检和发货相关问题。', guidesIntro: '查看卖家链接、仓库质检和包裹发货的操作指南。', categoryIntro: '选择分类以打开 CNFansSP 对应商品列表。', source: 'Sugargoo 官方指南', extra: '相关来源' },
  es: { faq: 'Preguntas', guides: 'Guías', latestFaq: 'Preguntas recientes', latestGuides: 'Guías recientes', allFaq: 'Todas las preguntas', allGuides: 'Todas las guías', more: 'Leer la guía', sources: 'Fuentes', note: 'Las preguntas y guías están en inglés.', sections: 'Temas de ayuda', faqIntro: 'Encuentra respuestas sobre el catálogo, los pedidos, el almacén y el envío.', guidesIntro: 'Guías para abrir enlaces de vendedores, revisar fotos y preparar un paquete.', categoryIntro: 'Elige una categoría para abrir los productos en CNFansSP.', source: 'Guía oficial de Sugargoo', extra: 'Fuente relacionada' },
  fr: { faq: 'FAQ', guides: 'Guides', latestFaq: 'Questions récentes', latestGuides: 'Guides récents', allFaq: 'Toutes les questions', allGuides: 'Tous les guides', more: 'Lire le guide', sources: 'Sources', note: 'Les questions et les guides sont en anglais.', sections: 'Rubriques de la FAQ', faqIntro: 'Trouvez des réponses sur le catalogue, les commandes, les contrôles et la livraison.', guidesIntro: 'Des guides pour ouvrir les liens vendeurs, vérifier les photos et préparer un colis.', categoryIntro: 'Choisissez une catégorie pour voir les produits sur CNFansSP.', source: 'Guide officiel de Sugargoo', extra: 'Source associée' }
};

export function pageUrl(lang, path = '') {
  return '/' + (lang === 'en' ? '' : lang + '/') + (path ? path + '/' : '');
}

const categoryTranslations = {
  zh: ['鞋类','连帽衫与毛衣','T 恤','夹克','裤装与短裤','帽饰','配饰','球衣','电子产品','其他'],
  es: ['Calzado','Sudaderas y jerséis','Camisetas','Chaquetas','Pantalones y shorts','Gorras y sombreros','Accesorios','Camisetas deportivas','Electrónica','Otros'],
  fr: ['Chaussures','Sweats et pulls','T-shirts','Vestes','Pantalons et shorts','Couvre-chefs','Accessoires','Maillots','Électronique','Autres']
};
const sourceCategories = ['Shoes','Hoodies/Sweaters','T-Shirts','Jackets','Pants/Shorts','Headwear','Accessories','Jersey','Electronics','Other Stuff'];

export function categoryTitle(lang, title) {
  return categoryTranslations[lang]?.[sourceCategories.indexOf(title)] ?? title;
}
