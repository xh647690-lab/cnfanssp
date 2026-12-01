import { articles } from './editorial.mjs';
export const locales = ['en', 'zh', 'de', 'es', 'fr'];
export const paths = ['', 'catalog', 'categories', 'faq', 'faq/page/2', 'articles', 'articles/page/2',
  ...articles.map(article => 'articles/' + article.slug)];
export const route = (locale, page = '') => '/' + [locale === 'en' ? '' : locale, page].filter(Boolean).map(part => part + '/').join('');
