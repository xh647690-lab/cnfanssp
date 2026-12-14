import { groups } from './faq.mjs';
import { guides } from './guides.mjs';

export const editorialLanguages = ['es', 'fr', 'de', 'it', 'pt', 'nl', 'pl', 'ro', 'sv', 'da', 'fi', 'cs', 'sk', 'hu', 'el', 'hr', 'bg', 'lt', 'lv', 'et'];

export const sourceLabels = {
  'CNFansSP catalog': 'CNFansSP 商品目录',
  'CNFansSP Jersey-60': 'CNFansSP 球衣 60',
  'Weidian Jersey-60': '微店球衣 60',
  'BBDBuy registration': 'BBDBuy 注册',
  'BBDBuy item 7632511460': 'BBDBuy 商品 7632511460',
  'BBDBuy ordering walkthrough': 'BBDBuy 下单流程',
  'BBDBuy shopping FAQ': 'BBDBuy 购物常见问题',
  'BBDBuy order and shipping tools': 'BBDBuy 下单与物流工具',
  'BBDBuy shipping estimator': 'BBDBuy 运费估算',
  'BBDBuy App Store listing': 'BBDBuy App Store 页面',
  'BBDBuy Custom Order': 'BBDBuy 手动代购',
  'BBDBuy Forwarding': 'BBDBuy 转运',
};

const pairs = [
  ...groups.flatMap(([, entries]) => entries.flatMap(([q, a, qZh, aZh]) => [[q, qZh], [a, aZh]])),
  ...guides.flatMap(([, en, zh, sections]) => [
    [en, zh],
    ...sections.flatMap(([h, body, hZh, bodyZh]) => [[h, hZh], [body, bodyZh]]),
  ]),
  ...Object.entries(sourceLabels),
];

export const editorialStrings = new Map(pairs);
export const editorialKeys = [...editorialStrings.keys()];
