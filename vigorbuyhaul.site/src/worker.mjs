const main = 'https://www.cnfanssp.com';
const samplePage = '/AllProducts/6667.html';
const catalogPage = '/AllProducts/';
const unavailable = '<p class="notice"><a class="source" href="https://www.cnfanssp.com/AllProducts/" data-t="unavailable">Open the catalog on CNFansSP</a></p>';
const escape = (value) => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
const first = (html, pattern) => html.match(pattern)?.[1]?.trim();
const clean = (value) => value?.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').trim();
const imagePath = /data-src="(\/uploads\/[\w./%-]+)"/i;
const title = /class="product-name"[^>]*>([^<]+)</i;
const price = /class="product-price"[^>]*>([^<]+)</i;
const cardLink = /href="(\/AllProducts\/\d+\.html)"\s+class="product-image"/i;

async function readPage(path) {
  const response = await fetch(main + path, {
    headers: { accept: 'text/html' },
    signal: AbortSignal.timeout(6500)
  });
  if (!response.ok) throw new Error('CNFansSP returned ' + response.status);
  return response.text();
}

const genericTypes = {
  electronics:'electronics', sweatshirts:'hoodies', 'other stuff':'otherProducts',
  shoes:'shoes', shorts:'shorts', 'pants/shorts':'pantsShorts', jersey:'jerseys',
  't-shirts':'shirts', jackets:'jackets', accessories:'accessories'
};

function productName(name) {
  const match = name.match(/^(.+)-(\d+)$/);
  const label = match && genericTypes[match[1].toLowerCase()];
  if (!label) return escape(name);
  return `<span class="product-name" data-product-type="${label}" data-product-number="${match[2]}" title="${escape(name)}">${escape(name)}</span>`;
}

function renderProducts(html) {
  const cards = html.split(/<div class="product-card glass-card"/i).slice(1, 9);
  return cards.map((card, index) => {
    const url = first(card, cardLink);
    const image = first(card, imagePath);
    const name = clean(first(card, title));
    const amount = clean(first(card, price));
    if (!url || !image || !name) return '';
    return `<article class="card"><a href="${main + url}"><img src="${main + image}" alt="${escape(name)}" ${index < 4 ? '' : 'loading="lazy"'} referrerpolicy="no-referrer"><div class="card-copy"><h3>${productName(name)}</h3>${amount ? `<span>¥${escape(amount)}</span>` : ''}</div></a></article>`;
  }).join('');
}

function renderFeature(html) {
  const image = first(html, imagePath);
  const name = clean(first(html, /<h1 class="product-title"[^>]*>([^<]+)</i));
  const item = first(html, /href="https:\/\/weidian\.com\/item\.html\?itemID=(\d+)"/i);
  if (!image || !name || item !== '7632511460') return '';
  const amount = clean(first(html, price));
  return `<a class="feature-media" href="${main + samplePage}"><img src="${main + image}" alt="${escape(name)}" fetchpriority="high" referrerpolicy="no-referrer"></a>
  <div class="feature-body"><a href="${main + samplePage}"><strong>${productName(name)}</strong><small>${amount ? `¥${escape(amount)} · ` : ''}ID ${item}</small></a>
  <a class="button primary" href="https://vigorbuy.com/product/2/${item}" data-t="buy">Buy on VigorBuy</a></div>`;
}

const categories = [
  ['shoes','Shoes','/shoes/'],
  ['hoodies','Sweatshirts','/hoodies-sweaters/'],
  ['shirts','T-shirts','/t-shirts/'],
  ['jackets','Jackets','/jackets/'],
  ['jerseys','Jerseys','/jersey/'],
  ['accessories','Accessories','/accessories/']
];

function copy(tag, key, en, zh) {
  return `<${tag} data-copy="${escape(key)}" data-zh="${escape(zh)}" lang="en">${escape(en)}</${tag}>`;
}

function guideCards(items) {
  return items.map(guide => `<a class="story" href="/guides/${guide.id}/">${copy('span', 'guide.' + guide.id + '.title', guide.en[0], guide.zh[0])}${copy('small', 'guide.' + guide.id + '.intro', guide.en[1], guide.zh[1])}</a>`).join('');
}

function questionCards(items) {
  return items.map(([id, en, , zh]) =>
    `<a class="story" href="/faq/#${id}">${copy('span', 'faq.' + id + '.question', en, zh)}</a>`).join('');
}

function storySection(key, label, href, cards) {
  return `<section class="section"><div class="section-head"><h2 data-t="${key}">${label}</h2><a class="source" href="${href}" data-t="all">View all</a></div><div class="home-stories">${cards}</div></section>`;
}

function pageHead(key, title, content = '') {
  return `<div class="page-head"><h1 data-t="${key}">${title}</h1>${content}</div>`;
}

const chineseSources = {
  'https://vigorbuy.com/':'VigorBuy 官网',
  'https://vigorbuy.com/beginner-guide':'VigorBuy 新手指南',
  'https://vigorbuy.com/estimation':'VigorBuy 运费估算',
  'https://vigorbuy.com/help-center':'VigorBuy 帮助中心',
  'https://www.cnfanssp.com/AllProducts/6667.html':'CNFansSP · Jersey-60 商品详情',
  'https://weidian.com/item.html?itemID=7632511460':'微店 · 7632511460',
  'https://vigorbuy.com/signUp':'VigorBuy 注册',
  'https://www.cnfanssp.com/AllProducts/':'CNFansSP 商品目录',
  'https://vigorbuywithqc.com/about':'VigorBuy with QC · 各平台链接格式',
  'https://vigorbuyfindsheet.com/guides/how-to-buy/':'VigorBuy Findsheets · 购买流程'
};

function sourceLinks(sources) {
  return `<aside class="sources"><strong data-t="references">Sources</strong><ul>${sources.map(([title, url]) =>
    `<li><a class="source" href="${url}">${copy('span', 'source.' + url, title, chineseSources[url])}</a></li>`).join('')}</ul></aside>`;
}

function renderFaq() {
  const entries = questions.map(([id, en, answer, zh, translation]) =>
    `<details class="faq-item" name="faq" id="${id}"><summary>${copy('span', 'faq.' + id + '.question', en, zh)}</summary>${copy('p', 'faq.' + id + '.answer', answer, translation)}</details>`).join('');
  return `<div class="reading">${pageHead('faq', 'FAQ')}<div class="faq-list">${entries}</div>${sourceLinks([
    ['CNFansSP Catalog', main + catalogPage],
    ['VigorBuy Beginner’s Guide','https://vigorbuy.com/beginner-guide'],
    ['VigorBuy Help Center','https://vigorbuy.com/help-center'],
    ['VigorBuy Estimation','https://vigorbuy.com/estimation']
  ])}</div>`;
}

function article(guide) {
  const prefix = 'guide.' + guide.id;
  const [title, intro, ...sections] = guide.en;
  const [zhTitle, zhIntro, ...zhSections] = guide.zh;
  const paragraphs = sections.map(([heading, body], index) =>
    `<section>${copy('h2', prefix + '.section.' + index + '.heading', heading, zhSections[index][0])}${copy('p', prefix + '.section.' + index + '.body', body, zhSections[index][1])}</section>`).join('');
  return `<article class="reading"><a class="back" href="/guides/" data-t="guides">Guides</a>
  <div class="page-head">${copy('h1', prefix + '.title', title, zhTitle)}${copy('p', prefix + '.intro', intro, zhIntro)}</div>
  ${paragraphs}${sourceLinks(guide.sources)}</article>`;
}

const siteOrigin = 'https://vigorbuyhaul.site';
const sitemapPaths = [
  '/', '/catalog/', '/categories/', '/faq/', '/guides/',
  ...guides.map(guide => '/guides/' + guide.id + '/')
];
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapPaths.map(path => '  <url><loc>' + siteOrigin + path + '</loc></url>').join('\n') +
  '\n</urlset>\n';

function analytics(measurementId) {
  if (!/^G-[A-Z0-9]{6,20}$/.test(measurementId ?? '')) return '';
  return `<script async src="https://www.googletagmanager.com/gtag/js?id=${measurementId}"></script>
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}');
</script>`;
}

function htmlPage(requestPath, title, body, description = 'Browse CNFansSP products and read VigorBuy shopping guides.', status = 200, measurementId) {
  const nav = requestPath.startsWith('/guides/') ? '/guides/' : requestPath;
  const document = page.replace('<!-- TITLE -->', () => escape(title))
    .replace('<!-- DESCRIPTION -->', () => escape(description))
    .replace('<!-- CANONICAL -->', () => escape(siteOrigin + requestPath))
    .replace('<!-- ANALYTICS -->', () => analytics(measurementId))
    .replace(`<a href="${nav}" data-t`, `<a href="${nav}" aria-current="page" data-t`)
    .replace('<!-- MAIN -->', () => body);
  return new Response(document, {
    status,
    headers: {'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store', ...(status === 404 ? {'X-Robots-Tag':'noindex'} : {})}
  });
}

async function getPreview(includeSample) {
  const [catalog, sample] = await Promise.allSettled([
    readPage(catalogPage),
    includeSample ? readPage(samplePage) : Promise.resolve('')
  ]);
  return {
    products: (catalog.status === 'fulfilled' && renderProducts(catalog.value)) || unavailable,
    feature: sample.status === 'fulfilled' ? renderFeature(sample.value) : ''
  };
}

const searchBox = home.match(/<form class="search"[\s\S]*?<\/form>/)[0];

export default {
  async fetch(request, env = {}) {
    const url = new URL(request.url);
    const {pathname} = url;
    const path = pathname.endsWith('/') ? pathname : pathname + '/';
    if (pathname === '/robots.txt') {
      const rules = 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n';
      return new Response(rules, {headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
    if (pathname === '/sitemap.xml') {
      return new Response(sitemap, {headers:{'Content-Type':'application/xml; charset=utf-8'}});
    }
    if (path !== pathname && sitemapPaths.includes(path)) {
      url.pathname = path;
      return Response.redirect(url, 308);
    }
    const measurementId = url.origin === siteOrigin ? env.GA4_MEASUREMENT_ID : undefined;
    const render = (title, body, description, status) =>
      htmlPage(path, title, body, description, status, measurementId);
    if (pathname === '/language.js') {
      return new Response(language, {headers:{'Content-Type':'text/javascript; charset=utf-8','X-Content-Type-Options':'nosniff','Cache-Control':'public, max-age=60'}});
    }
    const locale = pathname.match(/^\/locales\/([a-z]{2})\.json$/)?.[1];
    if (locale && Object.hasOwn(editorialLocales, locale)) {
      return Response.json(editorialLocales[locale], {
        headers: {'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}
      });
    }
    if (pathname === '/vigorbuy-logo.png') {
      const bytes = Uint8Array.from(atob(logo), character => character.charCodeAt(0));
      return new Response(bytes, {headers:{'Content-Type':'image/png','Cache-Control':'public, max-age=86400'}});
    }
    if (path === '/search/') {
      const keyword = url.searchParams.get('keywords')?.trim();
      const destination = new URL(keyword ? '/search.html' : catalogPage, main);
      if (keyword) {
        destination.searchParams.set('channelid', '2');
        destination.searchParams.set('keywords', keyword === '7632511460' ? 'Jersey-60' : keyword);
      }
      return Response.redirect(destination, 302);
    }
    if (path === '/') {
      const {products, feature} = await getPreview(true);
      const stories = storySection('faq', 'FAQ', '/faq/', questionCards(questions.slice(0, 3))) +
        storySection('guides', 'Guides', '/guides/', guideCards(guides.slice(0, 3)));
      return render('VigorBuy Spreadsheet', home
        .replace('<!-- FEATURE -->', () => feature)
        .replace('<!-- PRODUCTS -->', () => products)
        .replace('<!-- STORIES -->', () => stories));
    }
    if (path === '/catalog/') {
      const {products} = await getPreview(false);
      return render('VigorBuy Catalog', pageHead('catalog','Catalog',searchBox) +
        `<div class="grid catalog-grid">${products}</div><p><a class="source" href="${main + catalogPage}" data-t="all">View all</a></p>`);
    }
    if (path === '/categories/') {
      const links = categories.map(([key, label, target]) =>
        `<a class="chip" href="${main + target}" data-t="${key}">${label}</a>`).join('');
      return render('VigorBuy Categories', pageHead('categories','Categories') +
        `<div class="categories">${links}</div><p><a class="source" href="${main + catalogPage}" data-t="all">View all</a></p>`);
    }
    if (path === '/faq/') return render('VigorBuy FAQ', renderFaq());
    if (path === '/guides/') {
      return render('VigorBuy Guides', pageHead('guides','Guides') + `<div class="guide-grid">${guideCards(guides)}</div>`);
    }
    const guide = guides.find(({id}) => path === '/guides/' + id + '/');
    if (guide) return render(guide.en[0], article(guide), guide.en[1]);
    return render('VigorBuy', pageHead('notFound','Page not found') + '<a href="/" class="source" data-t="home">Home</a>', undefined, 404);
  }
};
