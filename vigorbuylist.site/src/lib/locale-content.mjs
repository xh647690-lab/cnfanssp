import { articles, faqGroups, references } from './editorial.mjs';
import { productLabels } from './product-labels.mjs';

export const extra = {
  home: 'Home',
  guides: 'Guides',
  faq: 'FAQ',
  faqTitle: 'Frequently asked questions',
  guidesTitle: 'VigorBuy shopping guides',
  faqIntro: 'Find answers about the catalog, ordering, warehouse QC and shipping.',
  guidesIntro: 'Find the right listing, check your order and plan your parcel.',
  catalogIntro: 'Search CNFansSP for a product or browse the selection below.',
  categoryIntro: 'Choose a category to open its product listings on CNFansSP.',
  latestFaq: 'Latest questions',
  latestGuides: 'Latest guides',
  allFaq: 'View all questions',
  allGuides: 'View all guides',
  guidesBack: 'Back to guides',
  sources: 'Sources',
  ordering: 'Orders and accounts',
  quality: 'Quality control',
  shipping: 'Warehouse and shipping'
};

export const categoryLabels = {
  shoes: 'Shoes', 'hoodies-sweaters': 'Hoodies and sweaters', 't-shirts': 'T-shirts',
  jackets: 'Jackets', 'pants-shorts': 'Pants and shorts', headwear: 'Headwear',
  accessories: 'Accessories', jersey: 'Jerseys', electronics: 'Electronics',
  'other-stuff': 'Other products'
};

export const additionalCopy = {
  ...Object.fromEntries(Object.entries(productLabels).map(([key, label]) => ['product.' + key, label])),
  ...Object.fromEntries(Object.entries(references).map(([key, [label]]) => ['ref.' + key, label]))
};

export const copy = {
  ...extra,
  ...additionalCopy,
  ...Object.fromEntries(Object.entries(categoryLabels).map(([id, label]) => ['cat.' + id, label])),
  ...Object.fromEntries(articles.flatMap(({ slug, title, intro, summary, sections }) => [
    [`guide.${slug}.title`, title], [`guide.${slug}.intro`, intro], [`guide.${slug}.summary`, summary],
    ...sections.flatMap(([heading, detail], index) => [
      [`guide.${slug}.${index}.heading`, heading], [`guide.${slug}.${index}.detail`, detail]
    ])
  ])),
  ...Object.fromEntries(faqGroups.flatMap(([, questions]) => questions.flatMap(([slug, question, answer]) => [
    [`faq.${slug}.question`, question], [`faq.${slug}.answer`, answer]
  ])))
};
