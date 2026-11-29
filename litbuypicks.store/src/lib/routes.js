import {articles} from './editorial.js';

export const localeCodes = ['en','zh','de','es','fr'];
export const routes = ['', 'spreadsheet', 'categories', 'faq', 'guides',
  ...articles.map(({slug}) => 'guides/' + slug)];

export function localizedPath(route, code) {
  return '/' + [code === 'en' ? '' : code, route].filter(Boolean).map(part => part + '/').join('');
}
