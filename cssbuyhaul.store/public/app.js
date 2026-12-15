const langs={en:'English',de:'Deutsch',es:'Español',fr:'Français',it:'Italiano',pl:'Polski',pt:'Português',ro:'Română',sv:'Svenska',nl:'Nederlands',da:'Dansk',fi:'Suomi',el:'Ελληνικά',cs:'Čeština',hu:'Magyar',bg:'Български',sk:'Slovenčina',hr:'Hrvatski',sl:'Slovenščina',lt:'Lietuvių',lv:'Latviešu',et:'Eesti',ga:'Gaeilge',mt:'Malti',zh:'中文',ja:'日本語',ko:'한국어'};
const select=document.querySelector('#language');
let language='en';
try{const saved=localStorage.getItem('language');if(localeBundle[saved])language=saved}catch(e){}
select.innerHTML=Object.entries(langs).map(([k,v])=>'<option value="'+k+'">'+v+' · '+k.toUpperCase()+'</option>').join('');
select.value=language;
function productLabel(original,labels,ui){
 if(language==='en')return original;
 const entry=productLocales[original];
 if(!entry)return original;
 return (entry.socks?ui.socks:labels[entry.key])+'-'+entry.number;
}
function render(){
 const selected=localeBundle[language]||localeBundle.en;
 const {labels,ui}=selected;
 document.documentElement.lang=language;
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=labels[el.dataset.t]);
 document.querySelectorAll('[data-ph]').forEach(el=>el.placeholder=labels[el.dataset.ph]);
 document.querySelectorAll('[data-ui]').forEach(el=>el.textContent=ui[el.dataset.ui]);
 document.querySelectorAll('[data-ui-aria]').forEach(el=>el.setAttribute('aria-label',ui[el.dataset.uiAria]));
 document.querySelectorAll('[data-page-label]').forEach(el=>el.setAttribute('aria-label',ui.page.includes('{n}')?ui.page.replace('{n}',el.dataset.pageLabel):ui.page+' '+el.dataset.pageLabel));
 document.querySelectorAll('[data-product-title]').forEach(el=>el.textContent=productLabel(el.dataset.productTitle,labels,ui));
 document.querySelectorAll('[data-product-alt]').forEach(el=>el.alt=productLabel(el.dataset.productAlt,labels,ui));
 document.title=labels[document.body.dataset.title];
 document.querySelector('meta[name=description]').content=labels[document.body.dataset.desc];
}
select.onchange=()=>{language=select.value;try{localStorage.setItem('language',language)}catch(e){}render()};
render();
document.querySelectorAll('.paginated').forEach(widget=>{let pages=Array.from(widget.querySelectorAll('.page-group'));let buttons=Array.from(widget.querySelectorAll('.page-button'));function show(n,scroll=false){pages.forEach((p,i)=>p.hidden=i!==n);buttons.forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-current',i===n?'page':'false')});if(scroll)widget.scrollIntoView({block:'start',behavior:'smooth'})}buttons.forEach((b,i)=>b.onclick=()=>show(i,true));let id=location.hash.slice(1);let target=id&&document.getElementById(id);let index=target?pages.findIndex(p=>p.contains(target)):0;show(Math.max(index,0));if(target&&target.tagName==='DETAILS'){target.open=true;setTimeout(()=>target.scrollIntoView({block:'center'}),150)}});
