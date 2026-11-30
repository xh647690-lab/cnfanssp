const keys = ['categories','faq','guides','register','title','intro','search','browse','featured','buy','all','foot','placeholder'];
const copy = {
 en: ['Categories','FAQ','Buying guides','Register','Find your next pick.','Browse the CNFansSP catalog and open seller listings in Oopbuy.','Search','Browse full catalog','Featured listing','Buy on Oopbuy','View all','Independent directory · Catalog by CNFansSP','Try jerseys, shoes, sweatshirts'],
 zh: ['商品分类','常见问题','购买指南','注册','找到你的下一件好物','浏览 CNFansSP 目录，在 Oopbuy 打开商品购买页。','搜索','浏览全部商品','示例商品','在 Oopbuy 购买','查看全部','独立目录 · 商品来自 CNFansSP','试试 Jersey、Shoes 或 Sweatshirts'],
 de: ['Kategorien','FAQ','Kaufberatung','Registrieren','Finde deinen nächsten Favoriten.','Durchsuche CNFansSP und öffne Angebote in Oopbuy.','Suchen','Gesamten Katalog ansehen','Ausgewählter Artikel','Bei Oopbuy kaufen','Alle ansehen','Unabhängiges Verzeichnis · Katalog von CNFansSP','Trikots, Schuhe, Sweatshirts'],
 es: ['Categorías','Preguntas frecuentes','Guías de compra','Registrarse','Encuentra tu próximo favorito.','Explora CNFansSP y abre los anuncios en Oopbuy.','Buscar','Ver todo el catálogo','Producto destacado','Comprar en Oopbuy','Ver todo','Directorio independiente · Catálogo de CNFansSP','Camisetas, zapatos, sudaderas'],
 fr: ['Catégories','FAQ','Guides d’achat','S’inscrire','Trouvez votre prochain favori.','Parcourez CNFansSP et ouvrez les annonces sur Oopbuy.','Rechercher','Voir tout le catalogue','Article en vedette','Acheter sur Oopbuy','Tout voir','Répertoire indépendant · Catalogue CNFansSP','Maillots, chaussures, sweats'],
 it: ['Categorie','Domande frequenti','Guide agli acquisti','Registrati','Trova il tuo prossimo preferito.','Sfoglia CNFansSP e apri le inserzioni su Oopbuy.','Cerca','Sfoglia tutto il catalogo','Articolo in evidenza','Acquista su Oopbuy','Vedi tutto','Directory indipendente · Catalogo CNFansSP','Maglie, scarpe, felpe'],
 pt: ['Categorias','Perguntas frequentes','Guias de compra','Cadastrar','Encontre seu próximo favorito.','Explore o CNFansSP e abra os anúncios no Oopbuy.','Pesquisar','Ver catálogo completo','Produto em destaque','Comprar no Oopbuy','Ver tudo','Diretório independente · Catálogo CNFansSP','Camisas, sapatos, moletons'],
 pl: ['Kategorie','FAQ','Poradniki zakupowe','Zarejestruj się','Znajdź swój kolejny ulubiony produkt.','Przeglądaj katalog CNFansSP i otwieraj oferty w Oopbuy.','Szukaj','Zobacz cały katalog','Polecany produkt','Kup w Oopbuy','Zobacz wszystkie','Niezależny katalog · Dane CNFansSP','Koszulki, buty, bluzy']
};
const navigation = {
  en: ['Home','Latest products','SEO articles'], zh: ['首页','最新商品','SEO 文章'],
  de: ['Startseite','Neueste Produkte','SEO-Artikel'], es: ['Inicio','Últimos productos','Artículos SEO'],
  fr: ['Accueil','Derniers produits','Articles SEO'], it: ['Home','Ultimi prodotti','Articoli SEO'],
  pt: ['Início','Produtos recentes','Artigos de SEO'], pl: ['Start','Najnowsze produkty','Artykuły SEO']
};
const selector = document.querySelector('#language');
function localize(locale) {
  if (!Object.hasOwn(copy, locale)) locale = 'en';
  selector.value = locale;
  document.documentElement.lang = locale === 'zh' ? 'zh-Hans' : locale;
  const labels = Object.fromEntries(keys.map((key, index) => [key, copy[locale][index]]));
  [labels.home, labels.latest, labels.guides] = navigation[locale];
  for (const el of document.querySelectorAll('[data-i]')) el.textContent = labels[el.dataset.i] ?? el.textContent;
  const search = document.querySelector('[data-placeholder]');
  if (search) search.placeholder = copy[locale][keys.indexOf('placeholder')];
}
const requestedLanguage = new URL(location.href).searchParams.get('lang');
localize(requestedLanguage ?? localStorage.getItem('language') ?? 'en');
selector.addEventListener('change', () => {
  localStorage.setItem('language', selector.value);
  const url = new URL(location.href);
  if (selector.value === 'en') url.searchParams.delete('lang');
  else url.searchParams.set('lang', selector.value);
  history.replaceState(null, '', url);
  localize(selector.value);
});
