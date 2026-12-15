import { faq, sources, parseGuides } from './editorial.mjs';

const faqLabel = (tag) => '<'+tag+' data-t="faq">FAQ</'+tag+'>';
const sourceNamesZh = {
  help:'CSSBuy 帮助中心', catalog:'CNFansSP', sample:'CNFansSP · Jersey-60', search:'CSSBuy',
  estimate:'CSSBuy 运费计算器', buy:'CSSBuy 代购流程', expert:'CSSBuy 手动代购',
  forward:'CSSBuy 转运', fees:'CSSBuy 费用说明', qc:'CSSBuy 仓库验货', returns:'CSSBuy 官方问答',
  market:'CSSBuy.org · 商品表使用流程', competitor:'CSSBuy Home · 买家指南',
  links:'Pandaback · CSSBuy 微店链接转换', calculator:'CSSBuy Home · 运费计算器指南'
};
const escape = text => text.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const localized = (en, zh=en) => '<span class="localized"><span class="local-en" lang="en">'+escape(en)+'</span><span class="local-zh" lang="zh-CN">'+escape(zh)+'</span><span class="local-other"></span></span>';
const dual = ([en,zh]) => localized(en,zh);
const descriptionsZh = {
  '/': '浏览 CNFansSP 的 CSSBuy 商品目录，了解如何下单、验货和发货。',
  '/catalog/': '按关键词或商品编号浏览、搜索 CNFansSP 商品。',
  '/categories/': '浏览 CNFansSP 商品目录的对应分类。',
  '/faq/': '查看 CSSBuy 注册、CNFansSP 目录、下单、验货图、运费及包裹追踪的常见问题。',
  '/guides/': '查看 CSSBuy 商品链接、下单、仓库验货、转运与发货的实用指南。'
};
const labels = (tag,key, fallback) => '<'+tag+' data-t="'+key+'">'+fallback+'</'+tag+'>';

function entry(href,title,summary,tag='h2') {
  return '<a class="entry" href="'+href+'"><'+tag+'>'+dual(title)+'</'+tag+'>'+(summary ? '<p>'+dual(summary)+'</p>' : '')+'</a>';
}

function section(title, body, summary='') {
  return '<main class="secondary"><header class="page-top"><div class="wrap">'+title+summary+'</div></header>'+body+'</main>';
}

function sourceList(refs) {
  return '<aside class="refs">'+labels('h2','references','References')+'<ul>'+refs.map(key => {
    const [title,url] = sources[key];
    return '<li><a href="'+url+'">'+localized(title,sourceNamesZh[key])+'</a></li>';
  }).join('')+'</ul></aside>';
}

export function renderPages(shell, home, guideText) {
  const guides = parseGuides(guideText);
  const faqEntries = faq.map(([id,en,zh,answerEn,answerZh]) => ({id,title:[en,zh],answer:[answerEn,answerZh]}));
  const faqCards = faqEntries.slice(0,3).map(({id,title}) => entry('/faq/#'+id,title,null,'h3')).join('');
  const guideCards = guides.slice(0,3).map(({slug,title}) => entry('/guides/'+slug+'/',title,null,'h3')).join('');
  const homeEditorial = '<section class="section"><div class="wrap home-editorial">'
    +'<div><div class="head">'+faqLabel('h2')+'<a href="/faq/" data-t="all">View all</a></div><div class="entry-list">'+faqCards+'</div></div>'
    +'<div><div class="head">'+labels('h2','guides','Guides')+'<a href="/guides/" data-t="all">View all</a></div><div class="entry-list">'+guideCards+'</div></div></div></section>';
  const catalog = home.match(/<section id="catalog"[\s\S]+?<\/section>/)[0];
  const categories = home.match(/<section id="categories"[\s\S]+?<\/section>/)[0];
  const search = home.match(/<form class="search"[\s\S]+?<\/form>/)[0];
  const faqList = faqEntries.map(({id,title,answer}) => '<details id="'+id+'"><summary>'+dual(title)+'</summary><p>'+dual(answer)+'</p></details>').join('');
  const pages = {
    '/': ['CSSBuy · Catalog', 'Find CSSBuy products in the CNFansSP catalog and learn how to order, inspect and ship them.', home.replace('%%HOME_EDITORIAL%%',homeEditorial)],
    '/catalog/': ['CSSBuy Catalog', 'Search and browse CNFansSP listings by keyword or product ID.', section(labels('h1','catalog','Catalog'),catalog,search)],
    '/categories/': ['CSSBuy Categories', 'Browse the corresponding categories on the CNFansSP catalog.',section(labels('h1','categories','Categories'),categories,search)],
    '/faq/': ['CSSBuy FAQ', 'Answers about CSSBuy registration, the CNFansSP catalogue, ordering, QC photos, shipping and parcel tracking.',section(faqLabel('h1'),'<div class="editorial faq"><div class="wrap"><div class="faq-grid">'+faqList+'</div><div class="pagination" id="faq-pagination" hidden><button type="button" id="faq-prev" data-t="previous">Previous</button><span id="faq-position" aria-live="polite"></span><button type="button" id="faq-next" data-t="next">Next</button></div>'+sourceList(['catalog','help','buy','expert'])+'</div></div>')],
    '/guides/': ['CSSBuy Guides', 'Practical guides to CSSBuy product links, ordering, warehouse inspection, parcel forwarding and shipping.',section(labels('h1','guides','Guides'),'<div class="editorial"><div class="wrap editorial-grid">'+guides.map(({slug,title,summary})=>entry('/guides/'+slug+'/',title,summary)).join('')+'</div></div>')]
  };
  for (const guide of guides) {
    const {slug,title,summary,sections,refs} = guide;
    const paragraphs = sections.map(([en,zh]) => '<section><h2>'+dual([en[0],zh[0]])+'</h2><p>'+dual([en[1],zh[1]])+'</p></section>').join('');
    const content = '<article class="wrap editorial reading">'+paragraphs+sourceList(refs)
      +'<p><a href="/guides/" data-t="guides">Guides</a> · <a href="/faq/" data-t="faq">FAQ</a></p></article>';
    pages['/guides/'+slug+'/'] = [title[0],summary[0],section('<h1>'+dual(title)+'</h1>',content,'<p>'+dual(summary)+'</p>')];
    descriptionsZh['/guides/'+slug+'/'] = summary[1];
  }
  return Object.fromEntries(Object.entries(pages).map(([path,[title,description,content]]) => [
    path, shell.replace('%%CANONICAL%%','https://cssbuyguide.store'+path).replace('%%TITLE%%',escape(title)).replace('%%DESCRIPTION%%',escape(description)).replace('%%DESCRIPTION_ZH%%',()=>escape(descriptionsZh[path])).replace('%%CONTENT%%',()=>content)
  ]));
}
