import { readFileSync } from 'node:fs';

const localizedText = /(<(?:h1|h2|p|summary|a)\b[^<>]*?) lang="en"(>)([^<]+)(<\/\w+>)/g;
const sourceNotes = /<p class="source-note"><span>Sources<\/span>.*?<\/p>/g;
const sourceTitles = /(<a\b[^<>]*>)(JoyaGoo (?:Shopping Guidance|Service Fees|Return Policy|Spreadsheet Tools))(<\/a>)/g;
const dictionaries = new Map();

function escapeHtml(text) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function decodeHtml(text) {
  return text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'").replaceAll('&amp;', '&');
}

export function localizePage(path, html, assets) {
  const locale = path.match(/^public\/([a-z]{2})\/.+\.html$/)?.[1];
  if (!locale || locale === 'zh') return html;

  if (!dictionaries.has(locale)) {
    const file = new URL(`./locales/${locale}.json`, import.meta.url);
    dictionaries.set(locale, JSON.parse(readFileSync(file, 'utf8')));
  }
  const dictionary = dictionaries.get(locale);
  const translate = (text) => {
    const value = dictionary[decodeHtml(text)];
    if (!value) throw new Error(`Missing ${locale} translation for "${text}" in ${path}`);
    return escapeHtml(value);
  };

  const homeTitle = assets[`public/${locale}/index.html`].match(/<title>([^<]+)<\/title>/)[1];

  return html
    .replace(localizedText, (_, opening, endOfOpening, text, closing) =>
      opening + endOfOpening + translate(text) + closing)
    .replace(/<p class="source-note">[^<]+<\/p>/g, '')
    .replace(sourceNotes, note =>
      note.replace(sourceTitles, (_, opening, title, closing) => opening + translate(title) + closing))
    .replace(/<span>(Pages|Sources)<\/span>/g, (_, label) => `<span>${translate(label)}</span>`)
    .replace(/<title>([^<]+) \| JoyaGoo Spreadsheet<\/title>/, (_, title) =>
      `<title>${translate(title)} | ${homeTitle}</title>`);
}
