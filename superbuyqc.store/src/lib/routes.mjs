import { guides } from './guides.mjs';
export const pages = ['', 'catalog', 'categories', 'faq', 'articles', ...guides.map(([slug]) => 'articles/' + slug)];
export function route(path, language) {
  const segments = [language === 'en' ? '' : language, path].filter(Boolean);
  return segments.length ? '/' + segments.join('/') + '/' : '/';
}
