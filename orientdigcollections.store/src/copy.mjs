import { faqs, guides, groups, ui } from './editorial.mjs';

export const english = {
  ...ui,
  ...groups,
  ...Object.fromEntries(faqs.flatMap(({id, q, a}) => [[id + '.q', q], [id + '.a', a]])),
  ...Object.fromEntries(guides.flatMap(({id, title, intro, sections}) => [
    [id + '.title', title], [id + '.intro', intro],
    ...sections.flatMap(([heading, body], index) => [[id + '.h' + index, heading], [id + '.p' + index, body]]),
  ])),
};
