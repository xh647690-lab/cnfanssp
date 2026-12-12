import {faq, guides, sources} from './editorial.mjs';
import {keys, locales, pageLabels} from './public/i18n.js';

const escape = text => String(text).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[char]);

const catalogMarkup = (base, route) => {
  const catalog = base.match(/<section id="catalog"[\s\S]*?<\/section>/)[0];
  const categories = base.match(/<section id="categories"[\s\S]*?<\/section>/)[0];
  const search = base.match(/<form class="search"[\s\S]*?<\/form>/)[0];
  if (route === '/catalog/') return '<div class="page-search">' + search + '</div>' + catalog;
  return '<div class="page-search">' + search + '</div>' + categories;
};

function renderBlocks(blocks) {
  return blocks.map(text => '<p>' + escape(text) + '</p>').join('');
}

function pagination(paths, current, label) {
  return '<nav class="pagination" aria-label="' + escape(label) + '">' + paths.map((href, index) =>
    '<a href="' + href + '"' + (current === index ? ' aria-current="page"' : '') + '>' + (index + 1) + '</a>').join('') + '</nav>';
}

export function buildPages(base, translations) {
  const result = {};
  for (const [lang, [languageName, ui]] of Object.entries(locales)) {
    const zh = lang === 'zh';
    const translate = (en, chinese) => zh ? chinese : lang === 'en' ? en : translations[lang][en];
    const values = ui.split('|');
    const uiCopy = Object.fromEntries(keys.map((key, i) => [key, values[i]]));
    for (const [i, key] of ['home','faq','guides'].entries()) uiCopy[key] = pageLabels[lang].split('|')[i];
    const titleOf = row => translate(row[1], row[2]);
    const paragraphs = row => zh ? row[5].split('|') : row[4].split('|').map(text => translate(text));
    const faqTitle = translate('Frequently asked questions','常见问题');
    const guideTitle = translate('BBDBuy shopping guides','BBDBuy 选购指南');
    const paginationLabel = translate('Pagination','分页导航');
    const languageTag = zh ? 'zh-CN' : lang;
    const store = (path, html, title, description = '') => {
      let page = base.replace(/<main class="wrap">[\s\S]*?<\/main>/,
        '<main class="wrap ' + (path === '/' || path === '/catalog/' ? 'catalog-page' : 'inner-page') + '">' + html + '</main>');
      page = page.replace(/<title>.*?<\/title>/, '<title>' + escape(title) + ' · BBDBuy</title>');
      if (description) page = page.replace('</head>', '<meta name="description" content="' + escape(description) + '"></head>');
      page = page.replace('<html lang="en">', '<html lang="' + languageTag + '">')
        .replace('aria-label="Navigation"', 'aria-label="' + escape(translate('Navigation','主导航')) + '"')
        .replace('aria-label="Language"', 'aria-label="' + escape(languageName) + '"')
        .replaceAll('Search products or item ID', escape(uiCopy.placeholder))
        .replace(/(data-i="([a-z]+)"[^>]*>)[^<]*/g, (_, opening, key) => opening + escape(uiCopy[key]))
        .replace(/(<a\b[^>]*?\bhref=")(\/[^"]*)"/g, (_, prefix, href) => {
          const [path, hash] = href.split('#');
          return prefix + path + '?lang=' + lang + (hash ? '#' + hash : '') + '"';
        });
      if (path !== '/' && path !== '/catalog/') {
        page = page.replace(/<script id="initial-catalog"[^>]*>[^<]*<\/script>\n/, '');
      }
      result[path + ':' + lang] = ['text/html', page];
    };
    const cards = (items, destination, label) =>
      '<section class="home-editorial" aria-label="' + escape(label) + '"><h2><a href="' + destination + '">' + escape(label) + '</a></h2><div class="editorial-grid">' +
      items.slice(0, 3).map(row => '<a class="editorial-card" href="' +
        (destination === '/faq/' ? '/faq/#' + row[0] : '/guides/' + row[0] + '/') + '">' + escape(titleOf(row)) + '</a>').join('') +
      '</div></section>';
    const main = base.match(/<main class="wrap">([\s\S]*?)<\/main>/)[1];
    store('/', main + '<div id="editorial">' + cards(faq, '/faq/', faqTitle) + cards(guides, '/guides/', guideTitle) + '</div>', uiCopy.catalog);
    store('/catalog/', catalogMarkup(base, '/catalog/'), uiCopy.catalog);
    store('/categories/', catalogMarkup(base, '/categories/'), uiCopy.categories);

    const faqPages = ['/faq/', '/faq/page/2/', '/faq/page/3/', '/faq/page/4/'];
    faqPages.forEach((path, page) => {
      const list = faq.slice(page * 6, page * 6 + 6).map(row =>
        '<details id="' + row[0] + '"><summary>' + escape(titleOf(row)) + '</summary><p>' + escape(translate(row[3], row[4])) + '</p></details>').join('');
      store(path,'<div id="editorial"><h1>' + escape(faqTitle) + '</h1><div class="faq-list">' + list + '</div>' +
        pagination(faqPages,page,paginationLabel) + '<p class="reading-sources"><a href="https://www.bbdbuy.com/help">' + escape(translate('BBDBuy Help Center','BBDBuy 帮助中心')) + '</a> · <a href="https://bbdbuy.net/faq/">BBDbuy · ' + escape(uiCopy.faq) + '</a></p></div>', faqTitle, translate('Answers on BBDBuy product links, orders, QC, shipping, and warehouse storage.','查找 BBDBuy 商品链接、下单、质检和运费相关的常见问题。'));
    });
    const guidePages = ['/guides/', '/guides/page/2/'];
    guidePages.forEach((path,page) => {
      const entries = guides.slice(page * 5, page * 5 + 5).map(guide =>
        '<a class="guide-row" href="/guides/' + guide[0] + '/"><h2>' + escape(titleOf(guide)) + '</h2><p>' + escape(paragraphs(guide)[0]) + '</p></a>').join('');
      store(path,'<div id="editorial"><h1>' + escape(guideTitle) + '</h1><div class="guide-list">' + entries + '</div>' + pagination(guidePages,page,paginationLabel) + '</div>', guideTitle,
        translate('Ten practical guides on BBDBuy links, QC, shipping, storage, forwarding and tracking.','十篇指南涵盖 BBDBuy 商品链接、质检、仓储、运费和物流。'));
    });
    for (const row of guides) {
      const [slug,,, references] = row;
      const title = titleOf(row);
      const text = paragraphs(row);
      const refLinks = references.split(' ').map(key =>
        '<a href="' + sources[key][1] + '">' + escape(key === 'official' ? translate('BBDBuy Help Center','BBDBuy 帮助中心') : sources[key][0]) + '</a>').join(' · ');
      const heading = translate('Sources','参考资料');
      store('/guides/' + slug + '/', '<article id="editorial" class="guide-body"><a data-i="guides" href="/guides/">' +
        escape(uiCopy.guides) + '</a><h1>' + escape(title) + '</h1>' + renderBlocks(text) +
        '<div class="reading-sources"><h2>' + escape(heading) + '</h2><p>' + refLinks + '</p></div></article>', title, text[0].slice(0, 155));
    }
  }
  return result;
}
