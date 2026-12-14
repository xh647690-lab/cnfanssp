import { faq, sources, topics } from './content-data.js';
import { guides } from './guides-data.js';

const extra = [
  ['BBDBuy Spreadsheet', 'BBDBuy 商品清单'],
  ['Weidian', '微店'],
  ['Browse products', '浏览商品'],
  ['Categories', '商品分类'],
  ['BBDBuy Frequently Asked Questions', 'BBDBuy 常见问题'],
  ['BBDBuy Buying Guides', 'BBDBuy 购买指南'],
  ['BBDBuy Guides', 'BBDBuy 指南'],
  ['Browse the CNFansSP catalog and read BBDBuy buying guides.', '浏览 CNFansSP 商品目录，阅读 BBDBuy 购买指南。'],
  ['Answers about BBDBuy product searches, Weidian links, warehouse QC, sizing, shipping and returns.', '查看 BBDBuy 商品搜索、微店链接、仓库验货、尺码、运费与退货相关问答。'],
  ['Practical guides to BBDBuy spreadsheets, seller links, quality checks, sizing, shipping and returns.', '了解如何使用 BBDBuy 商品清单、核对卖家链接、查看验货照片、选择尺码、估算运费和处理退货。'],
  ['Could not load the selected language. Please try again.', '所选语言暂时无法加载，请重试。'],
  ['Shorts', '短裤'],
];

const pairs = [
  ...extra,
  ...topics.map(([, en, zh]) => [en, zh]),
  ...Object.values(sources).map(([, en, zh]) => [en, zh]),
  ...faq.flatMap(([, , title, titleZh, answer, answerZh]) => [[title, titleZh], [answer, answerZh]]),
  ...guides.flatMap(({ title, summary, sections }) => [
    title, summary,
    ...sections.flatMap(([heading, headingZh, body, bodyZh]) => [[heading, headingZh], [body, bodyZh]]),
  ]),
];
export const copy = [...new Map(pairs.map(([en, zh]) => [en, [en, zh]])).values()];
const keys = new Map(copy.map(([en], index) => [en, index]));
export function translationKey(english) {
  const key = keys.get(english);
  if (key === undefined) throw new Error('Missing translation entry: ' + english);
  return key;
}
