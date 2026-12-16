// Module scope avoids collision with native window properties.
const page=getPage(new URL(location.href));
let code=document.documentElement.lang||'en';try{code=localStorage.getItem('eastmallbuy-lang')||code}catch{}if(!Object.hasOwn(dictionary,code))code='en';
let items=[],catalogState='loading';
const name=p=>localizedProductName(p,code);
function renderProducts(){
 const grid=document.querySelector('#product-grid');if(!grid)return;
 const range=page.kind==='catalog'?items.slice((page.n-1)*8,page.n*8):items.slice(0,page.kind==='categories'?6:12);
 grid.innerHTML=range.map(p=>'<a class="product" href="'+esc(p.url)+'"><span class="photo"><img loading="lazy" referrerpolicy="no-referrer" src="'+esc(p.image)+'" alt="'+esc(name(p))+'" onerror="this.remove()"></span><div class="info"><h3>'+esc(name(p))+'</h3><div class="productfoot"><span class="price">'+(p.price&&Number.isFinite(Number(p.price))?esc(new Intl.NumberFormat(code,{style:'currency',currency:'CNY',maximumFractionDigits:2}).format(Number(p.price))):'')+'</span><span class="source">'+esc(dictionary[code].source)+'</span></div></div></a>').join('');
 const status=document.querySelector('#status');status.hidden=!!range.length;status.dataset.k=catalogState==='loading'?'loading':'unavailable';status.textContent=dictionary[code][status.dataset.k];
 const hero=document.querySelector('#hero-visual');if(hero)hero.innerHTML=items.slice(0,4).map(p=>'<a href="'+esc(p.url)+'"><img src="'+esc(p.image)+'" alt="'+esc(name(p))+'" referrerpolicy="no-referrer" onerror="this.parentElement.remove()"></a>').join('');
}
function persist(){try{localStorage.setItem('eastmallbuy-lang',code)}catch{}document.cookie='eastmallbuy_lang='+encodeURIComponent(code)+'; Path=/; Max-Age=31536000; SameSite=Lax; Secure'}
function localize(){
 const previousY=window.scrollY,previousX=window.scrollX;
 const focused=document.activeElement?.id==='language';
 const keywords=document.querySelector('input[name="keywords"]')?.value;
 const openIds=[...document.querySelectorAll('details[open]')].map(el=>el.id);
 const v=render(new URL(location.href),code),template=document.createElement('template');template.innerHTML=v.body;
 // Replace all generated text, including attributes and source labels. Preserve page and search/FAQ state.
 for(const selector of ['header.header','main.shell','footer']){const old=document.querySelector(selector),next=template.content.querySelector(selector);if(old&&next)old.replaceWith(next)}
 document.documentElement.lang=code;document.title=v.title;document.querySelector('meta[name="description"]').content=v.description;
 const lang=document.querySelector('#language');lang.value=code;
 if(keywords!==undefined){const input=document.querySelector('input[name="keywords"]');if(input)input.value=keywords}
 for(const id of openIds){const el=document.getElementById(id);if(el)el.open=true}
 renderProducts();persist();if(focused)lang.focus({preventScroll:true});window.scrollTo(previousX,previousY);
}
document.addEventListener('change',e=>{if(e.target?.id==='language'&&Object.hasOwn(dictionary,e.target.value)){code=e.target.value;localize()}});
if(code!==document.documentElement.lang)localize();else persist();
if(document.querySelector('#product-grid'))fetch('/api/catalog').then(r=>{if(!r.ok)throw Error();return r.json()}).then(data=>{items=Array.isArray(data.items)?data.items:[];catalogState=items.length?'ready':'unavailable';renderProducts()}).catch(()=>{catalogState='unavailable';renderProducts()});
