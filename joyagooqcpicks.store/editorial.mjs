import { editorLabels, localized, textEscape } from './locale.mjs';
import { guides, faqs, sources } from './content.mjs';

export const groups = ['catalogue', 'order', 'warehouse', 'shipping'];
const date = '2026-12-04';
function guideText(guide, lang) {
  if (lang === 'en' || lang === 'zh') return guide[lang];
  const [title, summary, ...flat] = localized[lang].guides[guides.indexOf(guide)];
  const sections = [];
  for (let i = 0; i < flat.length; i += 2) sections.push(flat.slice(i, i + 2));
  return [title, summary, ...sections];
}

function faqText(faq, index, lang) {
  if (lang === 'en') return faq.slice(1, 3);
  if (lang === 'zh') return faq.slice(3, 5);
  return localized[lang].faq[index];
}
const pageLink = (path, lang) => `${path}${lang === 'en' ? '' : '?lang=' + lang}`;
const chineseSources = {
  buy: 'JoyaGoo 购物指引', register: 'JoyaGoo 账户注册', fees: 'JoyaGoo 代购费用',
  weight: 'JoyaGoo 计费重量', rehearsal: 'JoyaGoo 预打包', storage: 'JoyaGoo 仓库存放',
  status: 'JoyaGoo 订单状态', aftercare: 'JoyaGoo 包裹签收与退换',
  services: 'JoyaGoo 增值服务', sample: 'CNFansSP Jersey-60', weidian: '微店 Jersey-60',
  competitor: 'JoyaGoo 商品清单购物指南', competitorQC: 'ChinaGrails JoyaGoo 商品目录',
};
const sourceLink = (key, lang) => `<a href="${sources[key][0]}">${textEscape((lang === 'zh' ? chineseSources[key] : localized[lang]?.sources[key]) ?? sources[key][1])}</a>`;
const localDate = (value, lang) => new Intl.DateTimeFormat(lang, {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(value + 'T00:00:00Z'));

function guideCards(items, lang) {
  return items.map(item => {
    const [title, summary] = guideText(item, lang);
    return `<article class="editor-card"><time datetime="${item.date}">${localDate(item.date, lang)}</time><h3><a href="${pageLink('/guides/' + item.slug + '/', lang)}">${textEscape(title)}</a></h3><p>${textEscape(summary)}</p></article>`;
  }).join('');
}

export function homeEditorial(lang) {
  const labels = editorLabels[lang];
  const cards = faqs.slice(0, 3).map((faq, i) => {
    const [question, answer] = faqText(faq, i, lang);
    return `<article class="editor-card"><time datetime="${date}">${localDate(date, lang)}</time><h3><a href="${pageLink('/faq/', lang)}#q-${i + 1}">${textEscape(question)}</a></h3><p>${textEscape(answer)}</p></article>`;
  }).join('');
  return `<section><div class="section-head"><h2>${labels[2]}</h2><a href="${pageLink('/faq/', lang)}">${labels[4]}</a></div><div class="editor-grid">${cards}</div></section><section><div class="section-head"><h2>${labels[3]}</h2><a href="${pageLink('/guides/', lang)}">${labels[5]}</a></div><div class="editor-grid">${guideCards(guides.slice(0, 3), lang)}</div></section>`;
}

export function editorialPage(path, lang, params) {
  const labels = editorLabels[lang];
  const home = `<a href="${pageLink('/', lang)}">${labels[7]}</a>`;

  if (path === '/faq/') {
    const group = groups.includes(params.get('topic')) ? params.get('topic') : groups[0];
    const nav = groups.map((key, i) => `<a ${key === group ? 'aria-current="page"' : ''} href="/faq/?topic=${key}&amp;lang=${lang}">${labels[i + 9]}</a>`).join('');
    const items = faqs.map((faq, i) => {
      if (faq[0] !== group) return '';
      const [question, answer] = faqText(faq, i, lang);
      return `<details id="q-${i + 1}"><summary>${textEscape(question)}</summary><p>${textEscape(answer)}</p><p>${sourceLink(faq[5], lang)}</p></details>`;
    }).join('');
    return {title: labels[0], body: `<main class="wrap reading"><p class="trail">${home}</p><h1>${labels[0]}</h1><nav class="chips topic-nav" aria-label="${labels[0]}">${nav}</nav><div class="faq-list">${items}</div><script>const item = document.getElementById(location.hash.slice(1)); if (item instanceof HTMLDetailsElement) item.open = true;</script></main>`};
  }

  if (path === '/guides/') {
    const page = params.get('page') === '2' ? 2 : 1;
    const pages = [1, 2].map(index => `<a ${index === page ? 'aria-current="page"' : ''} href="/guides/?page=${index}&amp;lang=${lang}">${labels[13]} ${index}</a>`).join('');
    return {title: labels[1], body: `<main class="wrap reading"><p class="trail">${home}</p><h1>${labels[1]}</h1><div class="editor-grid guide-index">${guideCards(guides.slice((page - 1) * 5, page * 5), lang)}</div><nav class="chips topic-nav" aria-label="${labels[1]}">${pages}</nav></main>`};
  }

  const guide = guides.find(item => path === '/guides/' + item.slug + '/');
  if (!guide) return null;
  const [title, description, ...sections] = guideText(guide, lang);
  const sectionHTML = sections.map(([heading, body]) => `<section><h2>${textEscape(heading)}</h2><p>${textEscape(body)}</p></section>`).join('');
  return {title, description, body: `<main class="wrap reading"><p class="trail">${home} / <a href="${pageLink('/guides/', lang)}">${labels[1]}</a></p><article><time datetime="${guide.date}">${localDate(guide.date, lang)}</time><h1>${textEscape(title)}</h1><p class="standfirst">${textEscape(description)}</p>${sectionHTML}</article><section class="references"><h2>${labels[6]}</h2><ul>${guide.source.map(key => `<li>${sourceLink(key, lang)}</li>`).join('')}</ul></section></main>`};
}
