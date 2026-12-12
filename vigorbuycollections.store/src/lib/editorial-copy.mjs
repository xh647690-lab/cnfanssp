import { guides, questions } from './editorial.mjs';

export const editorialCopy = {
  articles: 'Guides',
  references: 'Sources',
  relatedGuide: 'Read the guide',
  next: 'Next page',
  previous: 'Previous page',
  allCategories: 'All categories',
  allFaq: 'All questions',
  allGuides: 'All guides',
  faqIntro: 'Find answers about catalog search, seller links and order checks.',
  guidesIntro: 'Follow the steps from marketplace listing to inspection and international delivery.',
  ...Object.fromEntries(guides.flatMap(({ slug, title, intro, sections, references }) => [
    [slug + '.title', title],
    [slug + '.intro', intro],
    ...sections.flatMap(([heading, paragraph], i) => [[slug + '.section.' + i, heading], [slug + '.body.' + i, paragraph]]),
    ...references.map(([label], i) => [slug + '.source.' + i, label]),
  ])),
  ...Object.fromEntries(questions.flatMap(({ slug, title, answer }) => [
    ['faq.' + slug + '.title', title], ['faq.' + slug + '.answer', answer],
  ])),
};
