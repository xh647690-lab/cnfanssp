import { articles } from './editorial.js';

export const locales = ['en', 'zh', 'de', 'es', 'fr'];
export const sections = [
  '', 'categories', 'faq', 'faq/2', 'faq/3', 'faq/4', 'guides', 'guides/2',
  ...articles.map(({slug}) => 'guides/' + slug),
];

export function sitePath(lang, section) {
  return [lang === 'en' ? '' : lang, section].filter(Boolean).join('/');
}
