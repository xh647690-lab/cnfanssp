import { faq, guides } from './guides.mjs';

export const labels = ['Home', 'Help & FAQ', 'Shopping guides', 'Sources', 'Questions about products, ordering and shipping', 'Practical guides for finding, checking and shipping products', 'Read guide', 'All questions', 'All guides', 'Catalog products and categories from CNFansSP.'];
export const strings = [...labels, ...faq.flatMap(([, question, answer]) => [question, answer]), ...guides.flatMap(guide => [guide.title, guide.summary, ...guide.sections.flat()])];
export const messageIds = new Map(strings.map((value, index) => [value, index]));
