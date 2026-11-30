const keys = ['categories', 'catalog', 'register', 'intro', 'search', 'buy', 'latest', 'all', 'footer'] as const;
const copy = {
  en: ['Categories','Catalog','Register','Browse the CNFansSP catalog, check the original listing, and open the item on Oopbuy.','Search','Open on Oopbuy','Latest listings','View all on CNFansSP','Independent catalog · Product data from CNFansSP'],
  de: ['Kategorien','Katalog','Registrieren','Durchsuche CNFansSP, prüfe das Originalangebot und öffne den Artikel auf Oopbuy.','Suchen','Auf Oopbuy öffnen','Neueste Angebote','Alles auf CNFansSP ansehen','Unabhängiger Katalog · Produktdaten von CNFansSP'],
  es: ['Categorías','Catálogo','Registrarse','Explora el catálogo de CNFansSP, revisa el anuncio original y abre el producto en Oopbuy.','Buscar','Abrir en Oopbuy','Últimos anuncios','Ver todo en CNFansSP','Catálogo independiente · Datos de CNFansSP'],
  fr: ['Catégories','Catalogue','S’inscrire','Parcourez le catalogue CNFansSP, consultez l’annonce d’origine et ouvrez le produit sur Oopbuy.','Rechercher','Ouvrir sur Oopbuy','Dernières annonces','Tout voir sur CNFansSP','Catalogue indépendant · Données de CNFansSP'],
  zh: ['分类','商品目录','注册','浏览 CNFansSP 商品，查看原始详情，然后前往 Oopbuy 代购。','搜索','前往 Oopbuy','最新商品','在 CNFansSP 查看全部','独立商品目录 · 商品数据来自 CNFansSP']
};
const placeholders = { en:'Try jerseys or sneakers', de:'Trikots oder Sneaker', es:'Camisetas o zapatillas', fr:'Maillots ou baskets', zh:'试试搜索球衣或运动鞋' };
const selector = document.querySelector<HTMLSelectElement>('#language')!;
const input = document.querySelector<HTMLInputElement>('#keywords');
function setLanguage(language: string) {
  const locale = Object.hasOwn(copy, language) ? language as keyof typeof copy : 'en';
  selector.value = locale;
  document.documentElement.lang = locale;
  keys.forEach((key, index) => {
    document.querySelectorAll(`[data-copy="${key}"]`).forEach(element => {
      element.textContent = copy[locale][index];
    });
  });
  if (input) input.placeholder = placeholders[locale];
  document.querySelectorAll('[data-copy="articles"]').forEach(element => { element.textContent = {en:"Articles",de:"Artikel",es:"Artículos",fr:"Articles",zh:"文章"}[locale]; });
}
setLanguage(document.documentElement.lang);
selector.addEventListener('change', () => {
  const prefix = selector.value === 'en' ? '' : '/' + selector.value;
  location.assign(prefix + selector.dataset.route + location.hash);
});
if (location.hash.startsWith('#q-')) {
  const question = document.getElementById(location.hash.slice(1));
  if (question instanceof HTMLDetailsElement) question.open = true;
}
