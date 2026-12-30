const BASE='https://www.cnfanssp.com';
const paths=['/AllProducts/','/shoes/','/hoodies-sweaters/','/t-shirts/','/jackets/','/pants-shorts/','/headwear/','/accessories/','/short-sets/','/electronics/','/other-stuff/','/jersey/'];
const ui=Object.fromEntries(Object.keys(L).map(k=>[k,L[k][1].split('|')]));
const words=Object.fromEntries(Object.keys(X).map(k=>[k,X[k].split('|')]));
const faqs=Object.fromEntries(Object.keys(E).map(k=>[k,E[k].split('\n').map(x=>x.split('~'))]));
const route=location.pathname.replace(/\/+$/,'')||'/';
const langMenu=document.querySelector('#language');
let lang='en';try{const saved=localStorage.getItem('outfits-locale');if(L[saved])lang=saved}catch{}
let state='loading',data=null,indices=[0,0,0];
const t=i=>ui[lang][i],x=i=>words[lang][i],q=i=>faqs[lang][i][0],a=i=>faqs[lang][i][1];
function node(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function link(href,cls,txt){const n=node('a',cls,txt);n.href=href;return n}
function title(n,txt){return node(n,'',txt)}
function row(parent,...children){parent.append(...children);return parent}
function categoryIndex(url){try{return paths.findIndex(p=>p.toLowerCase()===new URL(url).pathname.toLowerCase())}catch{return -1}}
function catName(c){const i=categoryIndex(c.url);return i>=0?x(18+i):c.name}
function productName(p){const m=p.name.match(/^(shoes|sweatshirts|t-shirts|jackets|pants\/shorts|pants|shorts|headwear|accessories|short sets|electronics|other stuff|jersey)([-\s]+\d+)$/i);if(!m)return p.name;const n={'shoes':1,'sweatshirts':2,'t-shirts':3,'jackets':4,'pants/shorts':5,pants:5,shorts:5,headwear:6,accessories:7,'short sets':8,electronics:9,'other stuff':10,jersey:11}[m[1].toLowerCase()];return x(18+n)+m[2]}
function photo(p,cls){const el=link(p.url,cls);if(p.image){const im=node('img');im.src=p.image;im.alt=productName(p);im.loading='lazy';im.addEventListener('error',()=>im.remove(),{once:true});el.append(im)}return el}
function price(p){return node('span','price',p.price?x(13)+': '+p.price:'')}
function productCard(p){const n=node('article','item');n.append(photo(p,'photo'));const body=node('div','item-copy');body.append(link(p.url,'item-name',productName(p)),price(p),link(p.url,'details',x(8)));n.append(body);return n}
function message(){let n=node('div','message',state==='loading'?t(11):t(12));if(state!=='loading')n.append(document.createElement('br'),link(BASE+'/AllProducts/','text-link',t(10)));return n}
function search(){const form=node('form','search');form.action=BASE+'/search.html';form.method='get';const h=node('input');h.type='hidden';h.name='channelid';h.value='2';const i=node('input');i.type='search';i.name='keywords';i.placeholder=t(14);i.setAttribute('aria-label',t(14));i.required=true;const b=node('button','dark',t(6));form.append(h,i,b);form.addEventListener('submit',ev=>{if(i.value.trim()==='7632511460'){ev.preventDefault();location.href=BASE+'/AllProducts/6667.html'}});return form}
function blockHead(h,href,label){const n=node('div','section-head');n.append(title('h2',h));if(href)n.append(link(href,'text-link',label));return n}
function guideTitle(g){return 'Sugargoo · '+q(g[1][0])}
function guideCard(g){const n=link('/guides/'+g[0]+'/','editorial-card');n.append(title('h3',guideTitle(g)),node('p','',a(g[1][0])),node('span','read',x(11)));return n}
function faqItem(i){const d=node('details','faq');d.append(node('summary','',q(i)),node('p','',a(i)));return d}
function group(i){return data?.groups?.[i]||[]}
function itemPicker(p,idx){const n=node('article','picker-item');n.append(photo(p,'pick-photo'));const copy=node('div','pick-copy');copy.append(link(p.url,'pick-name',productName(p)),price(p));const b=node('button','swap','↻');b.type='button';b.title=x(33);b.setAttribute('aria-label',x(33));b.addEventListener('click',()=>{indices[idx]++;drawLook()});copy.append(b);n.append(copy);return n}
function heroPick(){const n=node('div','look-grid');n.id='look-grid';return n}
function drawLook(){const n=document.querySelector('#look-grid');if(!n)return;n.replaceChildren();if(!data){n.append(message());return}const sets=[group('top'),group('bottom'),group('shoes')];if(sets.some(s=>!s.length)){n.append(message());return}sets.forEach((s,i)=>n.append(itemPicker(s[indices[i]%s.length],i)))}
function drawProducts(){const n=document.querySelector('#products');if(!n)return;n.replaceChildren();let items=route==='/'?data?.featured?.slice(0,12):data?.featured;if(!items?.length){n.append(message());return}items.forEach(p=>n.append(productCard(p)))}
function drawCats(){const n=document.querySelector('#cats');if(!n)return;n.replaceChildren();if(!data?.categories?.length){n.append(message());return}data.categories.filter(c=>categoryIndex(c.url)!==0).forEach(c=>{const a=link(c.url,'category',catName(c));const pic=data.categoryImages?.[new URL(c.url).pathname.toLowerCase()];if(pic){const img=node('img');img.src=pic;img.alt=catName(c);img.loading='lazy';img.addEventListener('error',()=>img.remove(),{once:true});a.prepend(img)}n.append(a)})}
function catalogSection(){const s=node('section','wide catalog');s.append(blockHead(x(7),BASE+'/AllProducts/',t(10)));const g=node('div','product-grid');g.id='products';s.append(g);return s}
function categoriesSection(){const s=node('section','wide');s.append(blockHead(x(6),route==='/'?'/categories/':BASE+'/AllProducts/',route==='/'?x(18):t(10)));const c=node('div','category-grid');c.id='cats';s.append(c);return s}
function latest(){const n=node('section','wide latest');n.append(blockHead(x(9),'/guides/',x(31)));const g=node('div','editorial-grid');G.slice(0,3).forEach(v=>g.append(guideCard(v)));n.append(g,blockHead(x(10),'/faq/',x(32)));const f=node('div','faq-grid');[21,22,23].forEach(i=>f.append(faqItem(i)));n.append(f);return n}
function heading(h,p){const n=node('section','wide subhead');n.append(title('h1',h));if(p)n.append(node('p','',p));return n}
function sourceLinks(list){const s=node('div','sources');s.append(title('h2',x(12)));list.forEach(i=>s.append(link(R[i],'source-link',R[i].replace('https://',''))));return s}
function home(){const fragment=document.createDocumentFragment();const hero=node('section','hero wide');const left=node('div','hero-copy');left.append(node('p','kicker',x(15)),title('h1',x(4)),node('p','lead',x(5)),search(),link('/spreadsheet/','primary',x(16)));hero.append(left,heroPick());fragment.append(hero,categoriesSection(),catalogSection(),latest());return fragment}
function draw(){
 document.documentElement.lang=lang;
 langMenu.value=lang;langMenu.setAttribute('aria-label',x(30));
 const nav=[['/',t(0)],['/spreadsheet/',x(16)],['/categories/',t(2)],['/guides/',x(1)],['/faq/',x(2)]];
 const n=document.querySelector('nav');n.replaceChildren();
 for(const [url,label] of nav){const a=link(url,'',label);if((url.replace(/\/+$/,'')||'/')===route)a.setAttribute('aria-current','page');n.append(a)}
 document.querySelector('#register').textContent=t(3);
 const footer=document.querySelector('footer');footer.replaceChildren(node('p','',x(14)),link('/about/','text-link',x(3)),link(BASE,'text-link','CNFansSP'));
 const main=document.querySelector('main');main.replaceChildren();
 let pageTitle='Sugargoo · '+x(0);
 if(route==='/')main.append(home());
 else if(route==='/spreadsheet'){pageTitle='Sugargoo · '+x(16);main.append(heading(pageTitle,t(5)));let sb=node('div','wide');sb.append(search());main.append(sb,catalogSection())}
 else if(route==='/categories'){pageTitle='Sugargoo · '+t(2);main.append(heading(pageTitle),categoriesSection())}
 else if(route==='/faq'){pageTitle='Sugargoo · '+x(2);const content=node('section','reading');for(let i=0;i<24;i++)content.append(faqItem(i));content.append(sourceLinks([0,1,2,3,4,5,6]));main.append(heading(pageTitle),content)}
 else if(route==='/guides'){pageTitle='Sugargoo · '+x(1);const cards=node('div','wide editorial-grid');G.forEach(g=>cards.append(guideCard(g)));main.append(heading(pageTitle),cards)}
 else if(route==='/about'){pageTitle='Sugargoo · '+x(3);let article=node('article','reading');article.append(node('p','',x(14)),title('h2',q(0)),node('p','',a(0)),title('h2',q(23)),node('p','',a(23)),sourceLinks([0,1,2]));main.append(heading(pageTitle),article)}
 else {const g=G.find(g=>route==='/guides/'+g[0]);if(g){pageTitle=guideTitle(g);const article=node('article','reading');g[1].forEach(i=>article.append(title('h2',q(i)),node('p','',a(i))));const relevant=g[0]==='qc-photos'?[2,6]:g[0]==='haul-shipping'?[4,5,6]:[1,2,6];article.append(sourceLinks(relevant),link('/guides/','primary',x(31)));main.append(heading(pageTitle),article)}else main.append(heading(x(3),x(14)))}
 document.title=pageTitle;
 document.querySelector('meta[name=description]').content=route==='/'?x(5):pageTitle+' · '+x(14);
 drawLook();drawProducts();drawCats();
}
for(const [k,v] of Object.entries(L)){const o=node('option','',v[0]);o.value=k;langMenu.append(o)}
langMenu.addEventListener('change',()=>{lang=langMenu.value;try{localStorage.setItem('outfits-locale',lang)}catch{}draw()});
draw();
if(['/','/spreadsheet','/categories'].includes(route))fetch('/api/catalog').then(r=>{if(!r.ok)throw Error('source');return r.json()}).then(d=>{data=d;state='ready';drawLook();drawProducts();drawCats()}).catch(()=>{state='error';drawLook();drawProducts();drawCats()});
