import { articles } from './editorial.js';
import { languages, languagePath } from './languages.js';

export const pages = ['', 'categories', 'faq', 'guides', ...articles.map(({slug}) => 'guides/' + slug)];
export const sitePath = (target, locale) => languagePath(locale) + (target ? target + '/' : '');
export const routes = Object.keys(languages).flatMap((code) => pages.map((page) => ({
  code, page, path: sitePath(page, code),
})));
