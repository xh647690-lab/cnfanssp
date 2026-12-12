export const routes = {
  home: '/',
  catalog: '/catalog/',
  categories: '/categories/',
  faq: '/faq/',
  articles: '/articles/',
};

export const productsPerPage = 8;

export function catalogPage(index) {
  return index === 1 ? routes.catalog : `${routes.catalog}${index}/`;
}
