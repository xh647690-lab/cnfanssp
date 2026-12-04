import { labels, translated, escape } from './locales.js';
export { labels };
import { faq, guides, references } from './editorial.js';

export const route = (lang, path = '') => (lang === 'en' ? '/' : '/'+lang+'/') + path;
const articlePath = guide => 'guides/'+guide[0]+'/';
const link = (lang, path, label) => `<a href="${route(lang,path)}">${label}</a>`;
const local = (lang, english, chinese) => lang === 'zh' ? chinese : translated(lang, english);
const questionTitle = (lang,q) => escape(local(lang,q[0],q[2]));
const guideTitle = (lang,g) => local(lang,g[2],g[3]);
const guideDescription = (lang,g) => escape(local(lang,g[4],g[5]));

export function previews(lang) {
  const [faqLabel, guidesLabel, all] = labels[lang];
  const questions = faq.slice(0,3).map((q,i) =>
    `<li lang="${lang}">${link(lang,'faq/#question-'+(i+1),questionTitle(lang,q))}</li>`).join('');
  const articles = guides.slice(0,3).map(g =>
    `<li lang="${lang}">${link(lang,articlePath(g),escape(guideTitle(lang,g)))}</li>`).join('');
  return `<div class="editorial-preview section"><section><div class="section-head"><h2>${faqLabel}</h2>${link(lang,'faq/',all)}</div><ul>${questions}</ul></section>
    <section><div class="section-head"><h2>${guidesLabel}</h2>${link(lang,'guides/',all)}</div><ul>${articles}</ul></section></div>`;
}

function pagination(lang, section, current, count) {
  const [, , , , , label] = labels[lang];
  return `<nav class="pagination" aria-label="${label}">${Array.from({length:count},(_,i)=>{
    const path = route(lang,section+'/')+(i ? '?page='+(i+1) : '');
    return `<a aria-label="${label} ${i+1}" ${current === i ? 'aria-current="page"' : ''} href="${path}">${i+1}</a>`;
  }).join('')}</nav>`;
}

export function editorial(lang, section, slug, page) {
  const [faqLabel, guidesLabel, , sourceLabel, more] = labels[lang];
  if (section === 'faq') {
    const size = 5;
    const count = Math.ceil(faq.length/size);
    if (page >= count) return null;
    const rows = faq.slice(page*size,page*size+size).map((q,i)=>
      `<details id="question-${page*size+i+1}" lang="${lang}"><summary>${questionTitle(lang,q)}</summary><p>${escape(local(lang,q[1],q[3]))}</p><p class="related">${link(lang,articlePath(guides[q[4]]),more)}</p></details>`).join('');
    return {title:faqLabel,body:`<h1>${faqLabel}</h1><div class="faq-list">${rows}</div>${pagination(lang,'faq',page,count)}
      <script>function reveal(){const id=location.hash.slice(1);if(/^question-\\d+$/.test(id)){const item=document.getElementById(id);if(item)item.open=true;}}reveal();addEventListener('hashchange',reveal);</script>`};
  }
  if (section === 'guides' && !slug) {
    const size = 4;
    const count = Math.ceil(guides.length/size);
    if (page >= count) return null;
    const cards = guides.slice(page*size,page*size+size).map(g=>
      `<li lang="${lang}"><h2>${link(lang,articlePath(g),escape(guideTitle(lang,g)))}</h2><p>${guideDescription(lang,g)}</p></li>`).join('');
    return {title:guidesLabel,body:`<h1>${guidesLabel}</h1><ul class="guide-list">${cards}</ul>${pagination(lang,'guides',page,count)}`};
  }
  const guide = guides.find(([id])=>id===slug);
  if (!guide) return null;
  const title = guideTitle(lang,guide);
  const sections = guide[6].map(([head,body,zhHead,zhBody])=>
    `<section><h2>${escape(local(lang,head,zhHead))}</h2><p>${escape(local(lang,body,zhBody))}</p></section>`).join('');
  return {title,body:`<p class="breadcrumb">${link(lang,'guides/',guidesLabel)}</p><article lang="${lang}"><h1>${escape(title)}</h1><p class="standfirst">${guideDescription(lang,guide)}</p>${sections}</article>
    <h2 class="sources-title">${sourceLabel}</h2><ul class="source-list">${references(guide[1]).map(url=>`<li><a href="${url}">${new URL(url).hostname}</a></li>`).join('')}</ul>`};
}
