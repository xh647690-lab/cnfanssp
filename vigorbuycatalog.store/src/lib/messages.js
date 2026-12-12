import { articleMessage, articles, faqMessage, questionEntries, ui } from './editorial.js';
import { languages } from './languages.js';

export const newMessages = {
  ...ui,
  ...Object.fromEntries(questionEntries.flatMap(([id, question, answer]) => [
    [faqMessage(id, 'question'), question], [faqMessage(id, 'answer'), answer],
  ])),
  ...Object.fromEntries(articles.flatMap(({slug, title, summary, sections}) => [
    [articleMessage(slug, 'title'), title], [articleMessage(slug, 'summary'), summary],
    ...sections.flatMap(([heading, body], index) => [
      [articleMessage(slug, 'heading' + index), heading],
      [articleMessage(slug, 'body' + index), body],
    ]),
  ])),
};
export const english = {...languages.en.messages, ...newMessages};
