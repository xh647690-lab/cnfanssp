import {faq, guides, official} from './editorial.mjs';

export const locales = {
  en: {path:'', faq:'FAQ', guides:'Buying guides', categories:'Categories', catalog:'Catalog', home:'Home', latestFaq:'Latest FAQ', latestGuides:'Latest guides', all:'View all', english:''},
  'zh-CN': {path:'/zh', faq:'常见问题', guides:'购买指南', categories:'商品分类', catalog:'商品目录', home:'首页', latestFaq:'最新问答', latestGuides:'最新指南', all:'查看全部', english:'指南和问答正文为英文。'},
  es: {path:'/es', faq:'Preguntas frecuentes', guides:'Guías de compra', categories:'Categorías', catalog:'Catálogo', home:'Inicio', latestFaq:'Últimas preguntas', latestGuides:'Últimas guías', all:'Ver todo', english:'Las guías y respuestas están disponibles en inglés.'},
  de: {path:'/de', faq:'Häufige Fragen', guides:'Kaufanleitungen', categories:'Kategorien', catalog:'Katalog', home:'Startseite', latestFaq:'Neueste Fragen', latestGuides:'Neueste Anleitungen', all:'Alle anzeigen', english:'Die Anleitungen und Antworten sind auf Englisch.'}
};

const escape = value => value.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
const idFor = (group, question) => 'question-' + group + '-' + question;
const articlePath = (locale, slug) => locale.path + '/guides/' + slug + '/';

function indexCard(url, title, summary = '') {
  return '<a class="index-card" href="' + url + '"><strong>' + escape(title) + '</strong>' +
    (summary ? '<span>' + escape(summary) + '</span>' : '') + '</a>';
}

function latest(locale) {
  const latestFaq = faq[0][1].slice(0, 3).map(([title], index) =>
    indexCard(locale.path + '/faq/#' + idFor(0,index), title));
  const latestGuides = guides.slice(0, 3).map(([slug,title,summary]) =>
    indexCard(articlePath(locale,slug), title, summary));
  return [[locale.latestFaq,'faq',latestFaq],[locale.latestGuides,'guides',latestGuides]]
    .map(([title,path,items]) => '<section><div class="section-head"><h2>' + title +
      '</h2><a href="' + locale.path + '/' + path + '/">' + locale.all +
      '</a></div><div class="index-grid" lang="en">' + items.join('') + '</div></section>').join('');
}

function sources(links) {
  return '<p class="sources">' + links.map(([label, href]) =>
    '<a href="' + href + '">' + label + '</a>').join(' · ') + '</p>';
}

function faqBody() {
  return '<div class="faq-grid" lang="en">' + faq.map(([group, questions], groupIndex) =>
    '<section class="faq-group"><h2>' + group + '</h2>' + questions.map(([q,a], index) =>
      '<details id="' + idFor(groupIndex,index) + '"><summary>' + escape(q) + '</summary><p>' +
      escape(a) + '</p></details>').join('') + '</section>').join('') + '</div>' +
    sources([['RizzitGO ordering guide',official],['CNFansSP example listing','https://cnfanssp.com/AllProducts/6667.html']]);
}

export function buildPages(template) {
  const output = {};
  for (const [language, locale] of Object.entries(locales)) {
    const navigation = [['/',locale.home],['/catalog/',locale.catalog],['/categories/',locale.categories],['/faq/',locale.faq],['/guides/',locale.guides]];
    const note = locale.english ? '<p class="language-note">' + locale.english + '</p>' : '';
    const pages = [
      ['/', 'RizzitGO Spreadsheet', 'Browse the CNFansSP catalog and explore RizzitGO buying guides.', null],
      ['/catalog/', locale.catalog, 'Browse the latest products from CNFansSP.', '<section id="products" data-catalog-page><div class="section-head"><h1 data-text="latest">' + locale.catalog + '</h1><a data-text="all" href="https://cnfanssp.com/AllProducts/">' + locale.all + '</a></div><p id="status" role="status"></p><div class="grid" id="grid"></div></section>'],
      ['/categories/', locale.categories, 'Browse source categories on CNFansSP.', '<section><h1 data-text="categories">' + locale.categories + '</h1><p id="status" role="status"></p><div id="chips" class="category-list"></div></section>'],
      ['/faq/', locale.faq, 'Answers about CNFansSP listings, RizzitGO orders, warehouse QC and shipping.', note + faqBody()],
      ['/guides/', locale.guides, 'Guides for RizzitGO product links, warehouse inspection and shipping.', note + '<div lang="en" class="guide-index">' + guides.map(([slug,title,summary]) => indexCard(articlePath(locale,slug),title,summary)).join('') + '</div>'],
      ...guides.map(([slug,title,summary,link,sections,example]) => ['/guides/' + slug + '/', title, summary,
        '<article lang="en" class="guide"><a class="back" href="' + locale.path + '/guides/">' + locale.guides +
        '</a><h1>' + escape(title) + '</h1><p class="lede">' + escape(summary) + '</p>' +
        sections.map(([heading,body]) => '<section><h2>' + escape(heading) + '</h2><p>' + escape(body) + '</p></section>').join('') +
        sources([['RizzitGO ordering guide',official],['Related guide',link],...(example ? [['CNFansSP example',example]] : [])].filter(([label,url],i,all)=>all.findIndex(item=>item[1]===url)===i)) + '</article>'])
    ];
    for (const [path,title,description,content] of pages) {
      let html = template.replace('lang="en"', 'lang="' + language + '"')
        .replace('<title>RizzitGO Spreadsheet</title>', '<title>' + escape(title) + (path==='/' ? '' : ' | RizzitGO Finds') + '</title><meta name="description" content="' + escape(description) + '">')
        .replace('<!--NAV-->', navigation.map(([href,label]) => '<a href="' + locale.path + href + '"' +
          (href===path ? ' aria-current="page"' : '') + '>' + label + '</a>').join(''))
        .replace('href="/" class="home-link"', 'href="' + locale.path + '/" class="home-link"')
        .replace('<!--ALTERNATES-->', Object.entries(locales).map(([code,item]) =>
          '<link rel="alternate" hreflang="' + code + '" href="' + item.path + path + '">').join(''));
      if (content === null) html = html.replace('<!--LATEST-->',latest(locale));
      else {
        const needsHeading = path === '/faq/' || path === '/guides/';
        html = html.replace(/<main>[\s\S]*?<\/main>/, () => '<main class="interior">' +
          (needsHeading ? '<h1>' + escape(title) + '</h1>' : '') + content + '</main>');
      }
      output[locale.path + path] = html;
    }
  }
  return output;
}
