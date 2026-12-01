import {articles} from './editorial.mjs';
import {languages} from './translations.mjs';

export const site = 'https://superbuyfinds.food';
export const routes = ['', 'categories/', 'catalog/', 'catalog/2/', 'faq/', 'faq/2/', 'faq/3/', 'guides/', 'guides/2/', ...articles.map(([slug]) => 'guides/' + slug + '/')];
export const locales = Object.keys(languages);
export const pathFor = (locale, route = '') => (locale === 'en' ? '/' : '/' + locale + '/') + route;
