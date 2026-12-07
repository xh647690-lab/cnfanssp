import { faq, guides } from './editorial.mjs';

const archivePages = (path, entries, size) =>
  Array.from({ length: Math.ceil(entries.length / size) - 1 }, (_, index) => `/${path}/${index + 2}/`);

export const publicRoutes = [
  '/', '/catalog/', '/categories/', '/faq/', '/guides/',
  ...archivePages('faq', faq, 8),
  ...archivePages('guides', guides, 5),
  ...guides.map(({ slug }) => `/guides/${slug}/`),
];
