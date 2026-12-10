import { articles, questions } from './zh.mjs';
import { faq, guides } from './editorial.mjs';

const chinese = new Map([
  ['FAQ','常见问题'],
  ['Language','语言'],
  ['Search products','搜索商品'],
  ['Categories','分类'],
  ['ALL','全部'], ['Shoes','鞋类'], ['Sweatshirts','卫衣'], ['T-Shirts','T 恤'],
  ['Jackets','夹克'], ['Pants/Shorts','长裤和短裤'], ['Headwear','帽饰'],
  ['Accessories','配饰'], ['Short Sets','短装套装'], ['Electronics','电子产品'],
  ['Other Stuff','其他商品'], ['Jersey','球衣'],
  ...faq.flatMap(([question,answer],index) => [[question,questions[index][0]],[answer,questions[index][1]]]),
  ...guides.flatMap(([,title,,paragraphs],index) => [
    [title,articles[index][0]],
    ...paragraphs.map((paragraph,i) => [paragraph,articles[index][1][i]]),
  ]),
]);
export const translations = {zh:chinese};
