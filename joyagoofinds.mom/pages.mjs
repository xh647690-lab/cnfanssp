import {guides, faqGroups, newestFaq} from './editorial.mjs';
import {localizedNav} from './nav.mjs';
import {faqDescription, getCategoryLabels, guidesDescription, localText, shellText} from './locale-text.mjs';
import {translations} from './translations.mjs';

const languageNames = {
  en:'English',de:'Deutsch',es:'Español',fr:'Français',it:'Italiano',pl:'Polski',pt:'Português',
  ro:'Română',sv:'Svenska',nl:'Nederlands',da:'Dansk',fi:'Suomi',el:'Ελληνικά',cs:'Čeština',
  hu:'Magyar',bg:'Български',sk:'Slovenčina',hr:'Hrvatski',sl:'Slovenščina',lt:'Lietuvių',
  lv:'Latviešu',et:'Eesti',ga:'Gaeilge',mt:'Malti',zh:'简体中文'
};
const chineseLabels = Object.fromEntries(localText);
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);

export function renderPage(url, template) {
  const requested = url.searchParams.get('lang');
  const lang = Object.hasOwn(languageNames, requested) ? requested : 'en';
  const [home, categories, , , faq, articles, all, sources] = localizedNav[lang];
  const local = (english, chineseText) => lang === 'zh' ? (chineseText ?? chineseLabels[english] ?? english) :
    (translations[lang]?.[english] ?? english);
  const path = url.pathname.replace(/\/$/, '') || '/';
  const query = lang === 'en' ? '' : '?lang=' + lang;
  const href = (route, group) => route + (group ? (query ? query + '&amp;' : '?') + 'group=' + group : query);
  const anchor = (route, name) => '<a href="' + href(route) + '">' + escape(name) + '</a>';
  const refs = links => links.length ? '<aside class="refs"><h2>' + escape(sources) +
    '</h2><ul>' + links.map(([url, title]) => '<li><a href="' + escape(url) + '">' + escape(local(title)) + '</a></li>').join('') + '</ul></aside>' : '';
  const guideTitle = ([,en,zh]) => local(en,zh);
  const guideDeck = ([,,,en,zh]) => local(en,zh);
  const faqTitle = ([,en,zh]) => local(en,zh);
  const languageLinks = Object.entries(languageNames).map(([code,name]) => {
    const next = new URLSearchParams(url.searchParams);
    if (code === 'en') next.delete('lang');
    else next.set('lang',code);
    const target = url.pathname + (next.size ? '?' + next.toString() : '');
    return '<a lang="' + code + '" hreflang="' + code + '" href="' + escape(target) + '"' +
      (code === lang ? ' aria-current="page"' : '') + '>' + escape(name) + ' <small>' + code.toUpperCase() + '</small></a>';
  }).join('');
  const language = '<details class="locale"><summary aria-label="' + escape(local('Language')) + '">' +
    escape(languageNames[lang]) + ' <small>' + lang.toUpperCase() + '</small></summary><nav class="locale-list" aria-label="' +
    escape(local('Language')) + '">' + languageLinks + '</nav></details>';
  let title;
  let content;
  let description = '';
  let extra = '';
  if (path === '/') {
    const faqCards = newestFaq.map(id => {
      const group = faqGroups.findIndex(([, , items]) => items.some(item => item[0] === id));
      const entry = faqGroups[group][2].find(item => item[0] === id);
      return '<a class="tile" href="' + href('/faq/', group + 1) + '#' + id + '">' + escape(faqTitle(entry)) + '</a>';
    });
    const guideCards = guides.slice(0,3).map(guide => '<a class="tile" href="' + href('/articles/' + guide[0] + '/') + '">' +
      escape(guideTitle(guide)) + '</a>');
    extra = '<section class="section editorial-home"><div class="section-head"><h2>' + escape(faq) + '</h2>' +
      anchor('/faq/', all) + '</div><div class="tiles">' + faqCards.join('') +
      '</div></section><section class="section editorial-home"><div class="section-head"><h2>' + escape(articles) + '</h2>' +
      anchor('/articles/', all) + '</div><div class="tiles">' + guideCards.join('') + '</div></section>';
  } else if (path === '/categories') {
    title = categories;
    content = '<p id="category-status" class="status" role="status" data-t="9">Loading products…</p><div id="category-directory" class="categories"></div>';
  } else if (path === '/faq') {
    title = faq;
    description = local(faqDescription);
    const groupParam = Number(url.searchParams.get('group'));
    const groupIndex = Number.isInteger(groupParam) && groupParam >= 1 && groupParam <= faqGroups.length ? groupParam - 1 : 0;
    const groups = faqGroups.map(([en,zh], i) => '<a class="pill" href="' + href('/faq/',i+1) + '"' +
      (i === groupIndex ? ' aria-current="page"' : '') + '>' + escape(local(en,zh)) + '</a>').join('');
    content = '<nav class="topic-nav">' + groups + '</nav><div>' +
      faqGroups[groupIndex][2].map(([id, en, zh, answer, answerZh, links]) =>
        '<details name="faq" id="' + id + '"><summary>' + escape(local(en,zh)) + '</summary><p>' +
        escape(local(answer,answerZh)) + '</p>' + refs(links) + '</details>').join('') + '</div>';
  } else if (path === '/articles') {
    title = articles;
    description = local(guidesDescription);
    content = '<ol class="article-list">' + guides.map(guide =>
      '<li><a href="' + href('/articles/' + guide[0] + '/') + '"><strong>' +
      escape(guideTitle(guide)) + '</strong><span>' + escape(guideDeck(guide)) + '</span></a></li>').join('') + '</ol>';
  } else if (path.startsWith('/articles/')) {
    const guide = guides.find(item => item[0] === path.slice('/articles/'.length));
    if (!guide) return null;
    title = guideTitle(guide);
    description = guideDeck(guide);
    content = '<article><p class="deck">' + escape(description) + '</p>' +
      guide[6].map(([enHeading, enText, zhHeading, zhText]) => '<section><h2>' +
        escape(local(enHeading,zhHeading)) + '</h2><p>' + escape(local(enText,zhText)) + '</p></section>').join('') +
      refs(guide[5]) + '</article>';
  } else {
    return null;
  }
  const nav = anchor('/',home) + anchor('/categories/',categories) + anchor('/faq/',faq) + anchor('/articles/',articles);
  const categoryLabels = getCategoryLabels(lang);
  const [, ...shell] = shellText[lang];
  return template
    .replace('<html lang="en">', '<html lang="' + lang + '">')
    .replace('<!--CATALOG-ERROR-->', () => JSON.stringify(shell[10]).replaceAll('<','\\u003c'))
    .replace('<!--LOCALE-PICKER-->', language)
    .replace('<!--CATEGORY-LABELS-->', () => JSON.stringify(categoryLabels).replaceAll('<','\\u003c'))
    .replace('<!--DESCRIPTION-->', description ? '<meta name="description" content="' + escape(description) + '">' : '')
    .replace('<!--NAV-->', nav)
    .replace('<!--CONTENT-->', title ? '<section class="inside"><h1>' + escape(title) + '</h1>' + content + '</section>' : '')
    .replace('<!--EXTRA-->', extra)
    .replace('<!--HOME-CLASS-->', title ? 'hidden' : '')
    .replace('<!--BRAND-URL-->', href('/'))
    .replace('<title>JoyaGoo Spreadsheet</title>', '<title>' + escape(title ? title + ' | JoyaGoo' : shell[0]) + '</title>')
    .replace('aria-label="Search products" placeholder="Search products"', () =>
      'aria-label="' + escape(shell[4]) + '" placeholder="' + escape(shell[4]) + '"')
    .replace(/data-t="(\d+)">[^<]*/g, (_, index) => 'data-t="' + index + '">' + escape(shell[index]));
}
