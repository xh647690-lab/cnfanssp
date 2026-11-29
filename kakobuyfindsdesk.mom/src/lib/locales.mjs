export const locales = {
  en: ['English', 'Home', 'Categories', 'Latest finds', 'Sign up', 'Find your next pick.', 'Browse products from CNFansSP and open the original details to compare your finds.', 'Search by product name or ID', 'Search', 'View all products', 'View details', 'Product names and photos come from CNFansSP.', 'The catalog is currently unavailable. Open CNFansSP to continue.'],
  es: ['Español', 'Inicio', 'Categorías', 'Últimos hallazgos', 'Registrarse', 'Encuentra tu próxima compra.', 'Explora productos de CNFansSP y abre sus fichas para comparar opciones.', 'Busca por nombre o ID', 'Buscar', 'Ver todos los productos', 'Ver detalles', 'Los nombres y fotos proceden de CNFansSP.', 'El catálogo no está disponible. Abre CNFansSP para continuar.'],
  de: ['Deutsch', 'Startseite', 'Kategorien', 'Neueste Funde', 'Registrieren', 'Entdecke deinen nächsten Fund.', 'Stöbere durch Produkte von CNFansSP und öffne die Originaldetails zum Vergleichen.', 'Nach Produktname oder ID suchen', 'Suchen', 'Alle Produkte', 'Details ansehen', 'Produktnamen und Fotos stammen von CNFansSP.', 'Der Katalog ist derzeit nicht verfügbar. Öffne CNFansSP.'],
  fr: ['Français', 'Accueil', 'Catégories', 'Dernières trouvailles', 'Inscription', 'Trouvez votre prochaine trouvaille.', 'Parcourez les produits de CNFansSP et consultez les fiches d’origine pour les comparer.', 'Rechercher par nom ou identifiant', 'Rechercher', 'Tous les produits', 'Voir la fiche', 'Les noms et photos proviennent de CNFansSP.', 'Le catalogue est indisponible. Ouvrez CNFansSP pour continuer.'],
  zh: ['中文', '首页', '商品分类', '最新商品', '注册', '找到你的下一件好物。', '浏览 CNFansSP 的商品，打开主站详情比较款式和价格。', '输入商品名称或 ID', '搜索', '查看全部商品', '查看详情', '商品名称和图片均来自 CNFansSP。', '暂时无法加载商品，请前往 CNFansSP 浏览。'],
};

export const navigation = {
  en: { faq: 'FAQ', articles: 'Guides', allFaq: 'All questions', allArticles: 'All guides', sources: 'Sources', language: 'Language', latestFaq: 'Latest questions', latestArticles: 'Latest guides', english: 'English content' },
  es: { faq: 'Preguntas frecuentes', articles: 'Guías', allFaq: 'Todas las preguntas', allArticles: 'Todas las guías', sources: 'Fuentes', language: 'Idioma', latestFaq: 'Últimas preguntas', latestArticles: 'Últimas guías', english: 'Contenido en inglés' },
  de: { faq: 'FAQ', articles: 'Ratgeber', allFaq: 'Alle Fragen', allArticles: 'Alle Ratgeber', sources: 'Quellen', language: 'Sprache', latestFaq: 'Neueste Fragen', latestArticles: 'Neueste Ratgeber', english: 'Inhalte auf Englisch' },
  fr: { faq: 'FAQ', articles: 'Guides', allFaq: 'Toutes les questions', allArticles: 'Tous les guides', sources: 'Sources', language: 'Langue', latestFaq: 'Dernières questions', latestArticles: 'Derniers guides', english: 'Contenu en anglais' },
  zh: { faq: '常见问题', articles: '购物指南', allFaq: '全部问题', allArticles: '全部指南', sources: '资料来源', language: '语言', latestFaq: '最新问题', latestArticles: '最新指南', english: '正文为英文' },
};

export function pagePath(lang, section = '') {
  return '/' + [lang === 'en' ? '' : lang, section].filter(Boolean).map(part => part + '/').join('');
}
