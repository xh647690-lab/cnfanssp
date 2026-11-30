export const languages = {
  en: ['English','Home','Categories','Register','Superbuy Spreadsheet','Browse finds from CNFansSP, check the source listing and open it in Superbuy.','Search by product name','Search','Browse all products','Shop by category','Latest finds','View details','Buy on Superbuy','View original listing','Independent directory. Product data and photos from CNFansSP.','Featured listing'],
  zh: ['简体中文','首页','分类','注册','Superbuy 商品目录','浏览 CNFansSP 商品，查看原始详情，再前往 Superbuy 代购。','输入商品名称','搜索','浏览全部商品','按分类浏览','最新商品','查看详情','在 Superbuy 购买','查看原商品','独立商品目录。商品数据与图片来自 CNFansSP。','精选商品'],
  de: ['Deutsch','Startseite','Kategorien','Registrieren','Superbuy Spreadsheet','Entdecke Produkte von CNFansSP und öffne das passende Angebot bei Superbuy.','Produktname eingeben','Suchen','Alle Produkte ansehen','Nach Kategorie stöbern','Neueste Produkte','Details ansehen','Bei Superbuy kaufen','Originalangebot ansehen','Unabhängiges Verzeichnis. Produktdaten und Fotos von CNFansSP.','Ausgewähltes Angebot'],
  es: ['Español','Inicio','Categorías','Registrarse','Catálogo de Superbuy','Explora los productos de CNFansSP, consulta el anuncio y ábrelo en Superbuy.','Buscar por nombre','Buscar','Ver todos los productos','Explorar por categoría','Novedades','Ver detalles','Comprar en Superbuy','Ver anuncio original','Directorio independiente. Datos y fotos de CNFansSP.','Producto destacado'],
  fr: ['Français','Accueil','Catégories','S’inscrire','Catalogue Superbuy','Parcourez les produits de CNFansSP, consultez la fiche et ouvrez-la sur Superbuy.','Rechercher par nom','Rechercher','Voir tous les produits','Parcourir par catégorie','Nouveautés','Voir la fiche','Acheter sur Superbuy','Voir l’annonce originale','Catalogue indépendant. Données et photos de CNFansSP.','Produit mis en avant'],
};
export function languagePath(code) {
  return code === 'en' ? '/' : '/' + code + '/';
}

export const editorialLabels = {
  en: ['FAQ','Guides','Recently added questions','Latest guides','All questions','All guides','Sources'],
  zh: ['常见问题','实用指南','最新常见问题','最新指南','全部问题','全部指南','参考资料'],
  de: ['FAQ','Ratgeber','Neue Fragen','Neueste Ratgeber','Alle Fragen','Alle Ratgeber','Quellen'],
  es: ['Preguntas frecuentes','Guías','Preguntas recientes','Últimas guías','Todas las preguntas','Todas las guías','Fuentes'],
  fr: ['FAQ','Guides','Questions récentes','Derniers guides','Toutes les questions','Tous les guides','Sources'],
};
