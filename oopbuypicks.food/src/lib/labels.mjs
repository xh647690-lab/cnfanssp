const english = ['Home','Catalog','Categories','Register','Browse marketplace finds','Search the CNFansSP catalog, browse by category, and open a listing in Oopbuy when you’re ready.','Search products','Try jerseys, hoodies, or shoes','Featured item','View on CNFansSP','Buy on Oopbuy','Browse categories','Latest products','See full catalog','Independent catalog. Product listings and photos from CNFansSP.','Language','All categories']
const translations = {
  en: english,
  zh: ['首页','商品目录','分类','注册','发现代购好物','在 CNFansSP 搜索商品或按分类浏览，选好后可前往 Oopbuy。','搜索商品','试试球衣、卫衣或鞋子','精选商品','查看主站详情','前往 Oopbuy 购买','浏览分类','最新商品','查看完整目录','独立商品目录，商品信息和照片来自 CNFansSP。','语言','全部分类'],
  de: ['Startseite','Katalog','Kategorien','Registrieren','Entdecke neue Produkte','Suche im CNFansSP-Katalog und öffne passende Angebote bei Oopbuy.','Produkte suchen','Trikots, Hoodies oder Schuhe','Empfehlung','Auf CNFansSP ansehen','Bei Oopbuy kaufen','Kategorien durchsuchen','Neueste Produkte','Zum vollständigen Katalog','Unabhängiger Katalog. Angebote und Fotos von CNFansSP.','Sprache','Alle Kategorien'],
  es: ['Inicio','Catálogo','Categorías','Registrarse','Descubre nuevos productos','Busca en el catálogo de CNFansSP y abre los productos en Oopbuy.','Buscar productos','Camisetas, sudaderas o zapatos','Producto destacado','Ver en CNFansSP','Comprar en Oopbuy','Explorar categorías','Últimos productos','Ver catálogo completo','Catálogo independiente. Productos y fotos de CNFansSP.','Idioma','Todas las categorías'],
  fr: ['Accueil','Catalogue','Catégories','Inscription','Découvrez de nouveaux produits','Recherchez dans le catalogue CNFansSP et ouvrez vos articles sur Oopbuy.','Rechercher','Maillots, pulls ou chaussures','À découvrir','Voir sur CNFansSP','Acheter sur Oopbuy','Parcourir les catégories','Derniers produits','Voir le catalogue complet','Catalogue indépendant. Articles et photos de CNFansSP.','Langue','Toutes les catégories'],
}
export const languages = { en:'English', zh:'简体中文', de:'Deutsch', es:'Español', fr:'Français' }
export function labels(language) {
  const [home,catalog,categories,register,headline,intro,search,placeholder,featured,details,buy,browse,latest,full,footer,languageLabel,all] = translations[language]
  return {home,catalog,categories,register,headline,intro,search,placeholder,featured,details,buy,browse,latest,full,footer,languageLabel,all}
}
