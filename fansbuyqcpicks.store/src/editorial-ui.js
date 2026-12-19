const editorial=__EDITORIAL__;
const slugs=['fansbuy-spreadsheet','fansbuy-weidian-link-converter','fansbuy-qc-photos','fansbuy-shipping-calculator','fansbuy-warehouse-storage','fansbuy-haul-consolidation','fansbuy-fees','fansbuy-returns-and-exchanges','fansbuy-tracking','fansbuy-sizing-guide'];
const sourceUrls=['https://fansbuy.com/beginnerGuide','https://fansbuy.com/beginnerGuide','https://fansbuy.com/helpCenter?id=724&type=detail','https://fansbuy.com/estimates','https://fansbuy.com/helpCenter?id=1008&t=1&type=detail','https://fansbuy.com/helpCenter?id=848&type=detail','https://fansbuy.com/helpCenter?id=956&type=detail','https://fansbuy.com/helpCenter?id=736&type=detail','https://fansbuy.com/beginnerGuide','https://fansbuy.com/helpCenter?id=996&t=1&type=detail'];
const faqSources=[0,0,0,0,0,1,1,1,1,9,2,2,2,2,4,5,3,3,6,7,8,8,6,0];
const e=i=>(editorial[lang]||editorial.en)[i]||editorial.en[i];
const route=location.pathname.replace(/\/$/,'')||'/';
let faqPage=Number(new URLSearchParams(location.search).get('page'))||1;
function link(href,str,cls){let a=el('a',cls||'',str);a.href=href;return a}
function faqCard(i){const details=el('details','faq-card');details.append(el('summary','',e(11+2*i)),el('p','',e(12+2*i)),link(sourceUrls[faqSources[i]],e(8),'e-source'));return details}
function articleCard(i){const card=link('/articles/'+slugs[i],'','article-card');card.append(el('h3','',e(59+4*i)),el('span','e-read',e(4)));return card}
function section(title,href,label){let h=el('div','sec-head'),h2=el('h2','',title);h.append(h2,link(href,label,'button outline'));return h}
function pagination(block,path,total,page){const nav=el('nav','pagination');if(page>1)nav.append(link(path+'?page='+(page-1),e(7),'button outline'));nav.append(el('span','',(page)+' / '+total));if(page<total)nav.append(link(path+'?page='+(page+1),e(6),'button outline'));block.append(nav)}
function editorialRender(){
 document.querySelectorAll('[data-e]').forEach(x=>x.textContent=e(Number(x.dataset.e)));
 const extras=document.getElementById('homeExtras');extras.replaceChildren();
 if(route==='/'){let f=el('section','e-col');f.append(section(e(2),'/faq',t(13)));for(let i=0;i<3;i++)f.append(faqCard(i));let a=el('section','e-col');a.append(section(e(1),'/articles',t(13)));for(let i=0;i<3;i++)a.append(articleCard(i));extras.append(f,a)}
 const content=document.getElementById('editorialPage');content.replaceChildren();
 if(route==='/faq'){content.append(el('h1','',e(2)));faqPage=Math.max(1,Math.min(3,faqPage));for(let i=(faqPage-1)*8;i<faqPage*8;i++)content.append(faqCard(i));pagination(content,'/faq',3,faqPage)}
 if(route==='/articles'){content.append(el('h1','',e(1)),el('p','intro',e(3)));const pg=Math.max(1,Math.min(2,faqPage));for(let i=(pg-1)*5;i<pg*5;i++)content.append(articleCard(i));pagination(content,'/articles',2,pg)}
 if(route.startsWith('/articles/')||route==='/guide'){const i=route==='/guide'?0:slugs.indexOf(route.split('/')[2]);if(i>=0){content.append(link('/articles',e(1),'crumb'),el('h1','',e(59+4*i)));for(let j=1;j<4;j++)content.append(el('p','article-para',e(59+4*i+j)));content.append(link(sourceUrls[i],e(9),'button outline'));if(route==='/guide'){content.append(link('https://www.fansbuy.com/register',t(5),'button guide-cta'),link('https://fansbuy.com/item-micro-7632511460.html',t(25),'button outline guide-cta'));}}}
}
