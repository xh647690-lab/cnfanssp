import faqText from './faq.txt?raw';
import guideText from './guides.txt?raw';

const published = '2026-12-01';

export const faq = faqText.trim().split('\n').map((line, position) => {
  const [en, zh, answerEn, answerZh] = line.split('|');
  return { id: 'q' + (position + 1), en, zh, answerEn, answerZh, published };
});

export const guides = guideText.trim().split('\n\n').map((block) => {
  const [heading, ...paragraphs] = block.split('\n');
  const [slug, en, zh, source] = heading.split('|');
  return {
    slug, en, zh, source, published,
    paragraphs: paragraphs.map((line) => {
      const [en, zh] = line.split('|');
      return { en, zh };
    }),
  };
});

export const newestFaq = faq.slice(-3).reverse();
export const newestGuides = guides.slice(-3).reverse();
