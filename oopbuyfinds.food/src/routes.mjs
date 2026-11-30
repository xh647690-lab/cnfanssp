import { locales } from './locales.mjs';
import { articles } from './guides.mjs';
export const route = (language, page = '') => '/' + [language === 'en' ? '' : language, page].filter(Boolean).join('/') + (language !== 'en' || page ? '/' : '');
export const pages = ['spreadsheet', 'categories', 'faq', 'faq/2', 'articles', ...articles.map(({ slug }) => 'articles/' + slug)];
export const paths = (translated) => Object.keys(locales).filter((locale) => (locale !== 'en') === translated).flatMap((language) =>
  pages.map((page) => ({ params: { ...(translated && { language }), page }, props: { language, page } }))
);
