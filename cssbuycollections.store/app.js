import {languages,dictionary,categoryLabels} from '/i18n.js';
import {editorial} from '/locales.js';
import {productName, pageTitle} from '/localization.js';
const main='https://www.cnfanssp.com';
const categories=['shoes','t-shirts','hoodies-sweaters','jackets','pants-shorts','accessories','headwear','short-sets','electronics','other-stuff','Jersey'];
const page=document.body.dataset.page;
const lang=document.querySelector('#language');
if(!lang.options.length)for(const [code,label] of languages)lang.add(new Option(label,code));
let preferred=document.documentElement.lang||'en';
try{preferred=localStorage.getItem('cssbuy-catalog-language')||preferred}catch{}
lang.value=Object.hasOwn(dictionary,preferred)?preferred:'en';
function translate(){
 const code=lang.value,d=dictionary[code],words=editorial[code];
 if(!d||!words)return;
 // All dictionaries are bundled; update every text node in the same render pass.
 document.documentElement.lang=code;
 lang.setAttribute('aria-label',d.language);
 document.querySelector('.brand').setAttribute('aria-label','CSSBuy '+d.catalog);
 document.querySelectorAll('[data-k]').forEach(el=>{if(d[el.dataset.k]!==undefined)el.textContent=d[el.dataset.k]});
 document.querySelectorAll('[data-placeholder]').forEach(el=>el.placeholder=d[el.dataset.placeholder]);
 document.querySelectorAll('[data-cat]').forEach(el=>el.textContent=categoryLabels[code][Number(el.dataset.cat)]);
 document.querySelectorAll('[data-text]').forEach(el=>{const value=words[Number(el.dataset.text)];if(value!==undefined)el.textContent=value});
 document.querySelectorAll('[data-product-name]').forEach(el=>{const value=productName(el.dataset.productName,code,categoryLabels);if(el.tagName==='IMG')el.alt=value;else el.textContent=value});
 document.querySelectorAll('[data-price]').forEach(el=>{const value=Number(el.dataset.price);if(Number.isFinite(value))el.textContent=new Intl.NumberFormat(code,{style:'currency',currency:'CNY',maximumFractionDigits:2,minimumFractionDigits:0,currencyDisplay:'narrowSymbol'}).format(value)});
 const h=document.querySelector('h1[data-text]');
 document.title=pageTitle(page,d,h?.textContent,new URLSearchParams(location.search).get('page'));
 const desc=document.querySelector('meta[name="description"]'),descIndex=Number(desc.dataset.descIndex);
 desc.content=descIndex>=0?words[descIndex]:d.intro;
 try{localStorage.setItem('cssbuy-catalog-language',code)}catch{}
 document.cookie='cssbuy_locale='+encodeURIComponent(code)+'; Path=/; Max-Age=31536000; SameSite=Lax; Secure';
}
lang.addEventListener('change',translate);
const cg=document.querySelector('#category-grid');if(cg)categories.forEach((name,i)=>{const a=document.createElement('a');a.className='category';a.href=main+'/'+name+'/';a.dataset.cat=i;cg.append(a)});
function img(src,name){const el=new Image();el.src=src;el.dataset.productName=name;el.alt=productName(name,lang.value,categoryLabels);el.loading='lazy';el.referrerPolicy='no-referrer';el.onerror=()=>el.remove();return el}
function render(data){const grid=document.querySelector('#product-grid');if(!grid)return;const items=data.items;
 grid.replaceChildren();for(const p of items.slice(0,page==='home'?12:8)){const a=document.createElement('a');a.href=p.url;a.className='product';if(p.image)a.append(img(p.image,p.name));const info=document.createElement('div');info.className='product-info';const strong=document.createElement('strong');strong.dataset.productName=p.name;info.append(strong);if(p.price){const b=document.createElement('b');b.dataset.price=p.price;info.append(b)}const detail=document.createElement('span');detail.className='detail';detail.dataset.k='source';info.append(detail);a.append(info);grid.append(a)}
 const feature=document.querySelector('#feature');if(feature){feature.replaceChildren();if(items[0])feature.href=items[0].url;items.slice(0,2).forEach(p=>{if(p.image)feature.append(img(p.image,p.name))})}
 document.querySelector('#status').hidden=items.length>0;translate();
}
translate();if(document.querySelector('#product-grid'))fetch('/api/catalog').then(r=>{if(!r.ok)throw Error();return r.json()}).then(render).catch(()=>{document.querySelector('#status').dataset.k='unavailable';translate()});
