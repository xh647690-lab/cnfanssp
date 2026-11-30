export const copy = {
  en: ['English', 'Home', 'Categories', 'Sign up', 'Find your next pick.', 'Browse real CNFansSP listings and open the original details or shop through Oopbuy.', 'Search for shoes, jerseys, hoodies…', 'Search', 'Featured listing', 'Buy on Oopbuy', 'Source details', 'Explore by category', 'Browse products', 'Full catalog', 'Independent catalog powered by CNFansSP', 'Product ID'],
  de: ['Deutsch', 'Start', 'Kategorien', 'Registrieren', 'Finde deinen nächsten Favoriten.', 'Entdecke Produkte von CNFansSP und öffne die Originaldetails oder kaufe über Oopbuy.', 'Schuhe, Trikots, Hoodies suchen…', 'Suchen', 'Ausgewähltes Produkt', 'Über Oopbuy kaufen', 'Originaldetails', 'Nach Kategorie stöbern', 'Produkte entdecken', 'Gesamter Katalog', 'Unabhängiger Katalog mit Daten von CNFansSP', 'Produkt-ID'],
  es: ['Español', 'Inicio', 'Categorías', 'Registrarse', 'Encuentra tu próximo favorito.', 'Explora productos de CNFansSP y abre la ficha original o compra a través de Oopbuy.', 'Busca zapatillas, camisetas, sudaderas…', 'Buscar', 'Producto destacado', 'Comprar en Oopbuy', 'Ficha original', 'Explora por categoría', 'Explora productos', 'Catálogo completo', 'Catálogo independiente con datos de CNFansSP', 'ID del producto'],
  fr: ['Français', 'Accueil', 'Catégories', 'S’inscrire', 'Trouvez votre prochain favori.', 'Parcourez les produits de CNFansSP et consultez la fiche originale ou achetez via Oopbuy.', 'Rechercher des chaussures, maillots…', 'Rechercher', 'Produit à la une', 'Acheter via Oopbuy', 'Fiche originale', 'Explorer par catégorie', 'Parcourir les produits', 'Catalogue complet', 'Catalogue indépendant alimenté par CNFansSP', 'ID du produit'],
  zh: ['简体中文', '首页', '分类', '注册', '找到你的下一件好物', '浏览 CNFansSP 真实商品，查看主站详情，或前往 Oopbuy 代购。', '搜索鞋子、球衣、卫衣……', '搜索', '精选商品', '前往 Oopbuy 购买', '查看主站详情', '按分类浏览', '浏览商品', '完整目录', '独立商品目录，数据来自 CNFansSP', '商品 ID']
};

export const navCopy = {
  en: ['FAQ', 'Articles', 'Categories', 'Latest FAQ', 'Latest articles', 'Browse the full catalog', 'Menu'],
  de: ['FAQ', 'Artikel', 'Kategorien', 'Aktuelle Fragen', 'Aktuelle Artikel', 'Gesamten Katalog öffnen', 'Menü'],
  es: ['Preguntas', 'Artículos', 'Categorías', 'Preguntas recientes', 'Artículos recientes', 'Abrir el catálogo completo', 'Menú'],
  fr: ['FAQ', 'Articles', 'Catégories', 'Questions récentes', 'Articles récents', 'Ouvrir le catalogue complet', 'Menu'],
  zh: ['常见问题', '文章', '分类', '最新常见问题', '最新文章', '浏览完整目录', '菜单']
};
export const homePath = lang => lang === 'en' ? '/' : '/' + lang + '/';
export const editorialPath = (lang, route) => homePath(lang) + route + '/';
