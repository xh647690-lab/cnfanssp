import { faqGroups, guides } from './editorial.js';

export const pages = ['', 'catalog', 'categories', 'faq', 'articles',
  ...faqGroups.filter(group => group.slug).map(group => 'faq/' + group.slug),
  'articles/archive',
  ...guides.map(guide => 'articles/' + guide.slug)];
