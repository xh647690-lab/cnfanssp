import { groups } from '../content/faq.mjs';
import { guides } from '../content/guides.mjs';
import { editorialKeys, editorialStrings } from '../content/editorial.mjs';

const escape = text => text.replace(/[&<>"']/g, character => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]
));
const editorialIndex = new Map(editorialKeys.map((text, index) => [text, index]));
function editorial(en) {
  const index = editorialIndex.get(en);
  if (index === undefined) throw new Error('Missing editorial text: ' + en);
  return '<span lang="en" data-editorial="' + index + '">' + escape(en) + '</span>';
}


const label = (key, en) => '<span data-t="' + key + '">' + en + '</span>';
const guidePath = entry => '/guides/' + entry[0] + '/';
const guideLink = entry => '<a href="' + guidePath(entry) + '">' + editorial(entry[1]) + '</a>';
const groupTitles = { ordering: 'Orders &amp; account', warehouse: 'Warehouse &amp; QC', shipping: 'Shipping' };
const questionId = (group, index) => group + '-' + (index + 1);
const questionLink = ([group, index, entry]) =>
  '<a href="/faq/#' + questionId(group, index) + '">' + editorial(entry[0]) + '</a>';

function cardSection(title, key, href, entries) {
  return '<section class="section editorial-section"><div class="section-top"><h2>' + label(key, title) +
    '</h2><a href="' + href + '">' + label('view', 'View all') + '</a></div><ul class="editorial-cards">' +
    entries.map(entry => '<li>' + entry + '</li>').join('') + '</ul></section>';
}

function frame(template, page, title, body, description) {
  return template
    .replace(/<title>.*?<\/title>/, () => '<meta name="description" content="' + escape(description) +
      '"><title>' + escape(title) + ' | BBDBuy Spreadsheet</title>')
    .replace(/<main\b[\s\S]*?<\/main>/, () =>
      '<main class="container subpage" data-page="' + page + '">' + body + '</main>');
}

export function buildPages(template, locales) {
  const questions = groups.flatMap(([group, entries]) => entries.map((entry, index) => [group, index, entry]));
  const newestGuides = [...guides].reverse();
  const latest = cardSection('FAQ', 'faq', '/faq/', questions.slice(-3).reverse().map(questionLink)) +
    cardSection('Guides', 'guides', '/guides/', newestGuides.slice(0, 3).map(guideLink));
  const search = template.match(/<form id="search"[\s\S]*?<\/form>/)[0];
  const product = template.match(/<article class="product">[\s\S]*?<\/article>/)[0];
  const live = template.match(/<!-- live:start -->([\s\S]*?)<!-- live:end -->/)[1]
    .replace('id="live-catalog" hidden', 'id="live-catalog" data-limit="8" hidden');
  const mainCatalog = '<a href="https://www.cnfanssp.com/AllProducts/" data-t="browse">Browse the catalog</a>';

  const faq = '<h1 data-t="faq">FAQ</h1><nav class="faq-topics">' +
    groups.map(([group]) => '<a href="#' + group + '" data-faq-tab>' + label(group, groupTitles[group]) + '</a>').join('') +
    '</nav>' + groups.map(([group, entries]) => '<section id="' + group + '" class="faq-panel" data-faq-panel><h2>' +
      label(group, groupTitles[group]) + '</h2>' + entries.map(([q, a], index) =>
      '<details id="' + questionId(group, index) + '" name="faq-' + group + '"><summary>' + editorial(q) +
      '</summary><p>' + editorial(a) + '</p></details>').join('') + '</section>').join('') +
    '<p class="sub-links"><a href="/guides/" data-t="allGuides">All guides</a></p>';

  const routes = {
    '/': template.replace('<!-- latest -->', () => latest),
    '/catalog/': frame(template, 'catalog', 'Catalog', '<h1 data-t="catalog">Catalog</h1>' +
      '<div class="page-search">' + search + '</div><p class="sub-links">' + mainCatalog + '</p>' +
      '<section class="section"><h2 data-t="featured">Featured item</h2>' + product + '</section>' + live,
      'Search CNFansSP listings and find the original details and BBDBuy product link.'),
    '/categories/': frame(template, 'categories', 'Categories', '<h1 data-t="categories">Categories</h1>' +
      '<div class="category-grid" id="category-links"></div><p class="sub-links">' + mainCatalog + '</p>',
      'Browse CNFansSP categories including shoes, jackets, jerseys and electronics.'),
    '/faq/': frame(template, 'faq', 'FAQ', faq,
      'Answers about BBDBuy ordering, forwarding, QC photos, warehouse storage, shipping and returns.'),
    '/guides/': frame(template, 'guides', 'Guides', '<h1 data-t="guides">Guides</h1>' +
      '<ul class="guide-list">' + newestGuides.map(entry => '<li>' + guideLink(entry) + '</li>').join('') + '</ul>',
      'Practical BBDBuy guides for search, Weidian links, QC, shipping estimates, tracking and returns.'),
  };

  for (const entry of newestGuides) {
    const [, title, , sections, sources] = entry;
    const body = '<article class="reading"><p class="sub-links"><a href="/guides/" data-t="allGuides">All guides</a></p>' +
      '<h1>' + editorial(title) + '</h1>' +
      sections.map(([heading, copy]) => '<section><h2>' + editorial(heading) +
        '</h2><p>' + editorial(copy) + '</p></section>').join('') + '<footer class="article-sources"><h2>' +
      label('sources', 'Sources') + '</h2><ul>' + sources.map(([name, url]) =>
        '<li><a href="' + escape(url) + '">' + editorial(name) + '</a></li>').join('') + '</ul></footer></article>';
    routes[guidePath(entry)] = frame(template, 'article', title, body, sections[0][1].split('. ')[0] + '.');
  }
  for (const [route, html] of Object.entries(routes)) {
    const indices = [...new Set(Array.from(html.matchAll(/data-editorial="(\d+)"/g), match => Number(match[1])))];
    if (!indices.length) continue;
    const pageCopy = {
      indices,
      translations: {
        en: indices.map(index => editorialKeys[index]),
        'zh-CN': indices.map(index => editorialStrings.get(editorialKeys[index])),
        ...Object.fromEntries(Object.entries(locales).map(([code, entries]) => [
          code, indices.map(index => entries[index]),
        ])),
      },
    };
    const data = JSON.stringify(pageCopy).replace(/</g, '\\u003c');
    routes[route] = html.replace('</body>', () => '<script type="application/json" id="editorial-copy">' +
      data + '</script></body>');
  }
  return routes;
}
