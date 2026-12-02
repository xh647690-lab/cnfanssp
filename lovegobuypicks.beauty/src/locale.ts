const keys = ['catalog', 'categories', 'join', 'intro', 'search', 'featured', 'buy', 'all', 'footer'];
const categories = ['Shoes', 'Hoodies/Sweaters', 'T-Shirts', 'Jackets', 'Pants/Shorts', 'Headwear', 'Accessories', 'Jersey', 'Electronics', 'Other Stuff'];
function translate(placeholder: string, labels: string[], names = categories) {
  return {
    placeholder,
    copy: Object.fromEntries(keys.map((key, index) => [key, labels[index]])),
    categories: Object.fromEntries(categories.map((key, index) => [key, names[index]])),
  };
}
export const locale: Record<string, ReturnType<typeof translate>> = {
  en: translate('Try jerseys, shoes, or hoodies', ['Catalog', 'Categories', 'Sign up', 'Find products in the CNFansSP catalog and open the original listing before you buy.', 'Search', 'Featured listing', 'Buy on LoveGoBuy', 'View full catalog', 'Product listings and images provided by CNFansSP.']),
  'zh-CN': translate('试试球衣、鞋子或卫衣', ['商品目录', '商品分类', '注册', '在 CNFansSP 目录查找商品，购买前可查看主站商品详情。', '搜索', '精选商品', '前往 LoveGoBuy 购买', '查看完整目录', '商品资料和图片由 CNFansSP 提供。'], ['鞋子','卫衣／毛衣','T 恤','外套','裤子／短裤','帽饰','配饰','球衣','电子产品','其他']),
  de: translate('Trikots, Schuhe oder Hoodies', ['Katalog','Kategorien','Registrieren','Finde Produkte im CNFansSP-Katalog und öffne vor dem Kauf das Originalangebot.','Suchen','Ausgewähltes Produkt','Bei LoveGoBuy kaufen','Gesamten Katalog ansehen','Produktdaten und Bilder stammen von CNFansSP.'], ['Schuhe','Hoodies/Pullover','T-Shirts','Jacken','Hosen/Shorts','Kopfbedeckungen','Accessoires','Trikots','Elektronik','Sonstiges']),
  es: translate('Prueba con camisetas, zapatillas o sudaderas', ['Catálogo','Categorías','Registrarse','Busca productos en el catálogo de CNFansSP y abre la ficha original antes de comprar.','Buscar','Producto destacado','Comprar en LoveGoBuy','Ver todo el catálogo','Las fichas y las imágenes proceden de CNFansSP.'], ['Calzado','Sudaderas/Jerséis','Camisetas','Chaquetas','Pantalones/Shorts','Gorras y sombreros','Accesorios','Camisetas deportivas','Electrónica','Otros']),
  fr: translate('Maillots, chaussures ou sweats', ['Catalogue','Catégories','S’inscrire','Trouvez des produits dans le catalogue CNFansSP et consultez la fiche d’origine avant d’acheter.','Rechercher','Produit en vedette','Acheter sur LoveGoBuy','Voir tout le catalogue','Les fiches et photos proviennent de CNFansSP.'], ['Chaussures','Sweats/Pulls','T-shirts','Vestes','Pantalons/Shorts','Chapeaux et casquettes','Accessoires','Maillots','Électronique','Autres']),
};

const navigation = ['home', 'faq', 'guides', 'allFaq', 'allGuides', 'allCategories'];
const navigationLabels: Record<string, string[]> = {
  en: ['Home', 'FAQ', 'Guides', 'View all FAQs', 'View all guides', 'View all categories'],
  'zh-CN': ['首页', '常见问题', '购买指南', '查看全部问题', '查看全部指南', '查看全部分类'],
  de: ['Startseite', 'FAQ', 'Ratgeber', 'Alle Fragen ansehen', 'Alle Ratgeber ansehen', 'Alle Kategorien ansehen'],
  es: ['Inicio', 'Preguntas frecuentes', 'Guías', 'Ver todas las preguntas', 'Ver todas las guías', 'Ver todas las categorías'],
  fr: ['Accueil', 'FAQ', 'Guides', 'Voir toutes les questions', 'Voir tous les guides', 'Voir toutes les catégories'],
  it: ['Home', 'FAQ', 'Guide', 'Vedi tutte le domande', 'Vedi tutte le guide', 'Vedi tutte le categorie'],
  pl: ['Strona główna', 'FAQ', 'Poradniki', 'Zobacz wszystkie pytania', 'Zobacz wszystkie poradniki', 'Zobacz wszystkie kategorie'],
  pt: ['Início', 'Perguntas frequentes', 'Guias', 'Ver todas as perguntas', 'Ver todos os guias', 'Ver todas as categorias'],
  nl: ['Home', 'Veelgestelde vragen', 'Gidsen', 'Bekijk alle vragen', 'Bekijk alle gidsen', 'Bekijk alle categorieën'],
};

locale.it = translate('Prova con maglie, scarpe o felpe', ['Catalogo', 'Categorie', 'Registrati', 'Cerca nel catalogo CNFansSP e apri la scheda originale prima di acquistare.', 'Cerca', 'Prodotto in evidenza', 'Acquista su LoveGoBuy', 'Vedi il catalogo completo', 'Schede e immagini provengono da CNFansSP.'], ['Scarpe', 'Felpe/Maglioni', 'Magliette', 'Giacche', 'Pantaloni/Pantaloncini', 'Cappelli', 'Accessori', 'Maglie sportive', 'Elettronica', 'Altro']);
locale.pl = translate('Wpisz koszulki, buty lub bluzy', ['Katalog', 'Kategorie', 'Zarejestruj się', 'Szukaj w katalogu CNFansSP i zobacz oryginalną ofertę przed zakupem.', 'Szukaj', 'Polecany produkt', 'Kup w LoveGoBuy', 'Zobacz pełny katalog', 'Oferty i zdjęcia pochodzą z CNFansSP.'], ['Buty', 'Bluzy/Swetry', 'Koszulki', 'Kurtki', 'Spodnie/Szorty', 'Nakrycia głowy', 'Akcesoria', 'Koszulki sportowe', 'Elektronika', 'Inne']);
locale.pt = translate('Experimente camisolas, sapatos ou sweatshirts', ['Catálogo', 'Categorias', 'Registar', 'Pesquise no catálogo CNFansSP e consulte a ficha original antes de comprar.', 'Pesquisar', 'Produto em destaque', 'Comprar na LoveGoBuy', 'Ver catálogo completo', 'As fichas e as imagens são fornecidas pela CNFansSP.'], ['Calçado', 'Sweatshirts/Camisolas', 'T-shirts', 'Casacos', 'Calças/Calções', 'Chapéus', 'Acessórios', 'Camisolas desportivas', 'Eletrónica', 'Outros']);
locale.nl = translate('Probeer shirts, schoenen of hoodies', ['Catalogus', 'Categorieën', 'Registreren', 'Zoek in de CNFansSP-catalogus en bekijk de originele aanbieding vóór aankoop.', 'Zoeken', 'Uitgelicht product', 'Koop via LoveGoBuy', 'Bekijk de volledige catalogus', 'Productinformatie en afbeeldingen komen van CNFansSP.'], ['Schoenen', 'Hoodies/Truien', 'T-shirts', 'Jassen', 'Broeken/Korte broeken', 'Hoofddeksels', 'Accessoires', 'Sportshirts', 'Elektronica', 'Overig']);

for (const [code, labels] of Object.entries(navigationLabels)) {
  for (const [index, label] of labels.entries()) locale[code].copy[navigation[index]] = label;
}

export const languages = [
  ['en', 'English EN'], ['zh-CN', '简体中文 ZH'], ['de', 'Deutsch DE'],
  ['es', 'Español ES'], ['fr', 'Français FR'], ['it', 'Italiano IT'],
  ['pl', 'Polski PL'], ['pt', 'Português PT'], ['nl', 'Nederlands NL'],
];
