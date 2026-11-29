export const languages = {en:'English', zh:'简体中文', de:'Deutsch', es:'Español'};
export const copy = {
 en:['Home','Categories','Catalog','Sign up','Superbuy Spreadsheet','Browse items from CNFansSP and open their original listings or order through Superbuy.','Search by name or product ID','Search','Browse all products','Browse by category','Latest products','View details','Open in Superbuy','Featured item','Shopping guide','Independent catalog powered by CNFansSP','Shoes','Hoodies','T-shirts','Jackets','Accessories','Jerseys'],
 zh:['首页','分类','商品目录','注册','Superbuy 商品清单','浏览 CNFansSP 商品，打开原始详情或前往 Superbuy 代购。','输入商品名称或商品 ID','搜索','浏览全部商品','按分类浏览','最新商品','查看详情','前往 Superbuy','精选商品','代购指南','独立商品目录 · 数据来自 CNFansSP','鞋子','卫衣','T 恤','夹克','配饰','球衣'],
 de:['Start','Kategorien','Katalog','Registrieren','Superbuy Spreadsheet','Artikel von CNFansSP ansehen und die Originalseite oder Superbuy öffnen.','Nach Name oder Artikel-ID suchen','Suchen','Alle Produkte ansehen','Nach Kategorie stöbern','Neueste Produkte','Details ansehen','In Superbuy öffnen','Ausgewählter Artikel','Einkaufsleitfaden','Unabhängiger Katalog mit Daten von CNFansSP','Schuhe','Hoodies','T-Shirts','Jacken','Accessoires','Trikots'],
 es:['Inicio','Categorías','Catálogo','Registrarse','Superbuy Spreadsheet','Explora artículos de CNFansSP y abre la ficha original o accede a Superbuy.','Busca por nombre o ID','Buscar','Ver todos los productos','Explora por categoría','Últimos productos','Ver detalles','Abrir en Superbuy','Artículo destacado','Guía de compra','Catálogo independiente con datos de CNFansSP','Calzado','Sudaderas','Camisetas','Chaquetas','Accesorios','Camisetas deportivas']
};
export const languagePath = lang => lang === 'en' ? '/' : `/${lang}/`;

export const navigation = {
  en: ['FAQ', 'Articles', 'Shipping calculator', 'Find products to buy with Superbuy', 'Find a product', 'Check the warehouse photos', 'Choose a shipping line', 'Content available in English'],
  zh: ['常见问题', '代购文章', '运费计算器', '查找可通过 Superbuy 代购的商品', '查找商品', '检查仓库质检照片', '选择物流线路', '正文为英文'],
  de: ['FAQ', 'Artikel', 'Versandrechner', 'Produkte für den Einkauf mit Superbuy finden', 'Produkt finden', 'Lagerfotos prüfen', 'Versandroute wählen', 'Inhalte auf Englisch'],
  es: ['Preguntas frecuentes', 'Artículos', 'Calculadora de envío', 'Encuentra productos para comprar con Superbuy', 'Encuentra un producto', 'Revisa las fotos del almacén', 'Elige un método de envío', 'Contenido en inglés']
};
export const localized = (lang, section) => languagePath(lang) + section;
