export const locales = {
  en: {
    language: 'English', catalog: 'Spreadsheet', categories: 'Categories', register: 'Sign up on Superbuy',
    title: 'Superbuy Spreadsheet', intro: 'Browse products from CNFansSP, check the original listing and open Superbuy when you’re ready to buy.',
    search: 'Search', placeholder: 'Search jerseys, sneakers, hoodies…', picks: 'Browse products', detail: 'View on CNFansSP',
    all: 'Full catalog on CNFansSP', buy: 'Open in Superbuy', independent: 'Independent product directory',
    labels: ['Shoes', 'Hoodies & sweaters', 'T-shirts', 'Jackets', 'Pants & shorts', 'Headwear', 'Accessories', 'Jerseys', 'Electronics', 'Other']
  },
  zh: {
    language: '简体中文', catalog: '商品目录', categories: '商品分类', register: '注册 Superbuy',
    title: 'Superbuy 商品清单', intro: '浏览 CNFansSP 商品，查看原商品详情，再前往 Superbuy 代购。',
    search: '搜索', placeholder: '搜索球衣、运动鞋、卫衣…', picks: '浏览商品', detail: '在 CNFansSP 查看详情',
    all: '查看 CNFansSP 完整目录', buy: '前往 Superbuy', independent: '独立商品目录',
    labels: ['鞋履', '卫衣与毛衣', 'T 恤', '夹克', '裤装', '帽子', '配饰', '球衣', '电子产品', '其他']
  },
  es: {
    language: 'Español', catalog: 'Catálogo', categories: 'Categorías', register: 'Regístrate en Superbuy',
    title: 'Catálogo de Superbuy', intro: 'Explora los productos de CNFansSP, consulta la ficha original y abre Superbuy cuando quieras comprar.',
    search: 'Buscar', placeholder: 'Busca camisetas, zapatillas, sudaderas…', picks: 'Explorar productos', detail: 'Ver en CNFansSP',
    all: 'Catálogo completo en CNFansSP', buy: 'Abrir en Superbuy', independent: 'Catálogo independiente',
    labels: ['Calzado', 'Sudaderas y jerséis', 'Camisetas', 'Chaquetas', 'Pantalones', 'Gorras y sombreros', 'Accesorios', 'Camisetas deportivas', 'Electrónica', 'Otros']
  }
};

Object.assign(locales.en, {
  navigation: 'Site navigation', faq: 'FAQ', articles: 'Guides', latest: 'Latest resources',
  faqDescription: 'Answers about ordering, QC photos, parcel shipping and returns.', read: 'Read guide', sources: 'Sources', allGuides: 'All guides'
});
Object.assign(locales.zh, {
  navigation: '站点导航', faq: '常见问题', articles: '实用文章', latest: '最新内容',
  faqDescription: '查看下单、验货照片、包裹运输和退换货的常见问题。', read: '阅读全文', sources: '参考来源', allGuides: '全部文章',
  editorialLanguage: 'FAQ 和文章正文目前为英文。'
});
Object.assign(locales.es, {
  navigation: 'Navegación principal', faq: 'Preguntas frecuentes', articles: 'Guías', latest: 'Recursos recientes',
  faqDescription: 'Respuestas sobre pedidos, fotos de control, envíos y devoluciones.', read: 'Leer la guía', sources: 'Fuentes', allGuides: 'Todas las guías',
  editorialLanguage: 'Las preguntas frecuentes y las guías están disponibles en inglés.'
});

export function pathFor(lang, route = '') {
  return '/' + [lang === 'en' ? '' : lang, route].filter(Boolean).map(part => part + '/').join('');
}
