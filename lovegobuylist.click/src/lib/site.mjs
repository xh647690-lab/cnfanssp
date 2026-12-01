import { guides } from './editorial.mjs';

export const origin = 'https://lovegobuylist.click';
export const languages = { en: 'English', zh: '简体中文', es: 'Español', fr: 'Français', de: 'Deutsch' };
export const pages = ['', 'catalog', 'categories', 'faq', 'guides', ...guides.map(guide => 'guides/' + guide.slug)];
export const routeFor = (page, language) =>
  '/' + [language === 'en' ? '' : language, page].filter(Boolean).map(part => part + '/').join('');
