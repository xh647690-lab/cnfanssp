const initial=__INITIAL__,langNames=__LANGNAMES__,meta=__META__;
let lang=initial.lang,dict=initial.dict,items=initial.items,path=location.pathname,pageNum=Number(new URLSearchParams(location.search).get('page'))||1;
const selector=document.querySelector('#lang'),main=document.querySelector('#main'),mobile=()=>matchMedia('(max-width:850px)').matches;
selector.replaceChildren();for(const [code,name] of Object.entries(langNames))selector.add(new Option(name,code));
const normalizeCode=code=>Object.hasOwn(localeBundle,code)?code:'en';
function render(){
 const openDetails=[...main.querySelectorAll('details[open][id]')].map(d=>d.id);
 const oldSearch=main.querySelector('input[name="keywords"]'),searchValue=oldSearch?.value||'',focused=document.activeElement===oldSearch;
 document.documentElement.lang=lang;document.querySelectorAll('[data-t]').forEach(e=>e.textContent=dict[e.dataset.t]);selector.setAttribute('aria-label',dict.language);selector.value=lang;
 document.querySelectorAll('.links a').forEach(a=>{if(a.getAttribute('href')===path)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 main.innerHTML=renderPage(path,dict,items,meta,pageNum,mobile(),lang);
 const articleIndex=meta.articles.findIndex(a=>path==='/articles/'+a.slug),title=(articleIndex>=0?dict['art'+articleIndex+'title']:(dict[({"/catalog":"catalog","/categories":"categories","/guide":"guide","/faq":"faq","/articles":"articles"})[path]]||dict.siteTitle))+' | FansBuy';
 document.title=title;document.querySelector('meta[name="description"]')?.setAttribute('content',articleIndex>=0?dict['art'+articleIndex+'p0'].slice(0,160):dict.intro);
 const newSearch=main.querySelector('input[name="keywords"]');if(newSearch){newSearch.value=searchValue;if(focused)newSearch.focus({preventScroll:true});}
 for(let id of openDetails){let el=document.getElementById(id);if(el)el.open=true;}if(location.hash){let el=document.getElementById(location.hash.slice(1));if(el?.tagName==='DETAILS')el.open=true;}
}
function setLanguage(code){
 lang=normalizeCode(code);
 dict=localeBundle[lang];
 try{localStorage.setItem('fb-lang',lang)}catch{}
 document.cookie='fb-lang='+encodeURIComponent(lang)+'; Path=/; Max-Age=31536000; SameSite=Lax; Secure';
 render();
}
selector.onchange=()=>setLanguage(selector.value);
main.addEventListener('click',e=>{let b=e.target.closest('[data-page]');if(!b)return;e.preventDefault();pageNum=Number(b.dataset.page);let u=new URL(location.href);u.searchParams.set('page',pageNum);u.hash='';history.replaceState(null,'',u);render();window.scrollTo({top:0,behavior:'smooth'})});
if(path==='/faq'&&/^#faq-\d+$/.test(location.hash))pageNum=Math.floor(Number(location.hash.slice(5))/(mobile()?8:12))+1;
let saved=initial.lang;try{saved=localStorage.getItem('fb-lang')||initial.lang}catch{}
setLanguage(saved);selector.disabled=false;
let isMobile=mobile();window.addEventListener('resize',()=>{if(mobile()!==isMobile){isMobile=mobile();pageNum=1;render()}});
if(['/','/catalog','/categories'].includes(path))fetch('/api/products').then(r=>r.ok?r.json():null).then(data=>{if(data?.length){items=data;render()}}).catch(()=>{});
