import {articles as guides, faq} from './litbuy-editorial.mjs';

export const sources = {
  buy: ['LitBuy product 7632511460', 'https://litbuy.com/product/2/7632511460'],
  help: ['LitBuy Help Center', 'https://litbuy.com/help'],
  catalog: ['CNFansSP catalogue', 'https://www.cnfanssp.com/AllProducts/'],
  item: ['CNFansSP: Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  register: ['LitBuy registration', 'https://litbuy.com/register'],
};

const catalogueQuestions = ['spreadsheet', 'catalogue-data', 'search', 'registration'];
const questionRows = faq.map(([question,answer],index) => [
  catalogueQuestions[index] || 'question-' + (index + 1), question, answer,
  index === 3 ? 'register' : index < 3 ? 'catalog' : 'help',
]);
export const faqs = [
  ...questionRows.slice(0,2),
  ['catalog-id','Which item is 7632511460?','It is the Weidian item number for Jersey-60. The number 6667 identifies the CNFansSP detail page.','item'],
  ...questionRows.slice(2),
];

export const articles = guides.map(([slug,title,description,refs,sections]) => {
  for (const href of refs) sources[href] = [new URL(href).hostname,href];
  return {slug,title,description,refs,sections};
});
