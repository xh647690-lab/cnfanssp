import { articles } from './content.js';
export const languages = ['en', 'zh', 'es', 'fr', 'de'];
export const pages = ['', 'catalog', 'categories', 'faq', 'articles', ...articles.map(article => 'articles/' + article.slug)];
export function route(section, code = 'en') {
  const parts = [code === 'en' ? '' : code, section].filter(Boolean);
  return '/' + (parts.length ? parts.join('/') + '/' : '');
}
