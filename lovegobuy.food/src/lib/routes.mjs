import { guides } from './editorial.mjs';
import { locales } from './locales.mjs';

export const site = 'https://lovegobuy.food';
export const pages = ['', 'catalog', 'categories', 'faq', 'guides', ...guides.map(({ slug }) => 'guides/' + slug)];

export function route(lang, page) {
  const path = [lang === 'en' ? '' : lang, page].filter(Boolean).join('/');
  return path ? '/' + path + '/' : '/';
}

export const siteRoutes = Object.keys(locales).flatMap(lang => pages.map(page => ({ lang, page })));
