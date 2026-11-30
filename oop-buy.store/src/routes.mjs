import { guides } from './guides.mjs';
import { languages } from './languages.mjs';

export const sections = ['', 'catalog', 'categories', 'faq', 'guides', ...guides.map(([slug]) => 'guides/' + slug)];
export const route = (lang, page) => '/' + [lang === 'en' ? '' : lang, page].filter(Boolean).map(part => part + '/').join('');
export const localeCodes = Object.keys(languages);
