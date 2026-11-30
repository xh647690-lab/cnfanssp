import { faq } from './guides.mjs';

export const locales = ['en', 'zh', 'de', 'es', 'fr'];
export const pageSize = 8;
export const faqPages = Array.from({ length: Math.ceil(faq.length / pageSize) }, (_, index) => index + 1);
export const route = (code, page = '') => '/' + [code === 'en' ? '' : code, page].filter(Boolean).map(part => part + '/').join('');
