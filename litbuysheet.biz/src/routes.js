import { languages } from './locale.js';
import { guides } from './editorial.js';

export const paths = ['', 'catalog', 'categories', 'faq', 'guides', ...guides.map(guide => 'guides/' + guide.slug)];
export function href(lang, path = '') {
  const parts = [lang === 'en' ? '' : lang, path].filter(Boolean);
  return parts.length ? '/' + parts.join('/') + '/' : '/';
}
export const routes = Object.keys(languages).flatMap(lang => paths.map(path => ({lang, path, url: href(lang, path)})));
