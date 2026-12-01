import { articles } from './guides.mjs';

export const languagePrefixes = ['', 'zh/', 'de/', 'es/', 'fr/'];
export const routes = ['', 'faq/', 'faq/page/2/', 'faq/page/3/', 'articles/',
  ...articles.map(([slug]) => 'articles/' + slug + '/')];
