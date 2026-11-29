export const copy = {
 en: ['Catalog','Categories','How to buy','Sign up','Discover products for Superbuy','Browse CNFansSP listings and open the seller’s item in Superbuy when you’re ready to order.','Search the catalog','Product name or item ID','Search','Featured listing','View details','Buy with Superbuy','Latest listings','View all products','How to buy with Superbuy','Find a product on CNFansSP. Open its original seller link in Superbuy, then review the options and price before placing an order.','Independent catalog preview. Product listings and images come from CNFansSP.'],
 zh: ['商品目录','分类','购买指南','注册','查找可用 Superbuy 代购的商品','浏览 CNFansSP 商品目录，选好商品后通过 Superbuy 查看购买选项。','搜索商品目录','商品名称或商品 ID','搜索','精选商品','查看详情','去 Superbuy 购买','最新商品','查看全部商品','如何使用 Superbuy 购买','在 CNFansSP 找到商品，将卖家原始链接在 Superbuy 打开，确认规格和价格后再下单。','独立目录预览。商品信息和图片来自 CNFansSP。'],
 de: ['Katalog','Kategorien','Kaufanleitung','Registrieren','Produkte für Superbuy entdecken','Durchsuche CNFansSP und öffne das Angebot bei Superbuy.','Katalog durchsuchen','Produktname oder Artikel-ID','Suchen','Ausgewähltes Angebot','Details ansehen','Bei Superbuy kaufen','Neue Angebote','Alle Produkte','So kaufst du mit Superbuy','Finde ein Produkt bei CNFansSP und öffne den Verkäuferlink in Superbuy. Prüfe Varianten und Preis vor der Bestellung.','Unabhängige Katalogvorschau. Angebote und Bilder stammen von CNFansSP.'],
 es: ['Catálogo','Categorías','Cómo comprar','Registrarse','Descubre productos para Superbuy','Explora CNFansSP y abre el artículo del vendedor en Superbuy.','Buscar en el catálogo','Nombre o ID del producto','Buscar','Producto destacado','Ver detalles','Comprar con Superbuy','Últimos productos','Ver todos los productos','Cómo comprar con Superbuy','Busca un producto en CNFansSP y abre su enlace de vendedor en Superbuy. Revisa las opciones y el precio antes de pedirlo.','Vista previa independiente. Los productos y las imágenes proceden de CNFansSP.'],
 fr: ['Catalogue','Catégories','Comment acheter','S’inscrire','Découvrez des produits pour Superbuy','Parcourez CNFansSP et ouvrez la fiche du vendeur dans Superbuy.','Rechercher dans le catalogue','Nom ou ID du produit','Rechercher','Produit à la une','Voir la fiche','Acheter avec Superbuy','Derniers produits','Voir tous les produits','Comment acheter avec Superbuy','Trouvez un produit sur CNFansSP et ouvrez le lien du vendeur dans Superbuy. Vérifiez les options et le prix avant de commander.','Aperçu indépendant. Les produits et les images proviennent de CNFansSP.']
}

export const languages = { en:'English', zh:'简体中文', de:'Deutsch', es:'Español', fr:'Français' }
export const extra = {
 en:['FAQ','Articles','Official Superbuy help','Page','Editorial content in English'],
 zh:['常见问题','文章','Superbuy 官方帮助','页','FAQ 和文章正文为英文'],
 de:['Häufige Fragen','Artikel','Offizielle Superbuy-Hilfe','Seite','Redaktionelle Inhalte auf Englisch'],
 es:['Preguntas frecuentes','Artículos','Ayuda oficial de Superbuy','Página','Contenido editorial en inglés'],
 fr:['Questions fréquentes','Articles','Aide officielle de Superbuy','Page','Contenu éditorial en anglais']
}
export const urlFor = (locale, path = '') => '/' + [locale === 'en' ? '' : locale, path].filter(Boolean).map(segment => segment + '/').join('')
