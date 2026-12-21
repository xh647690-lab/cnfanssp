const {dict,list}=data;
let lang=data.initialLang||'en',pageIndex=0;
try{const stored=localStorage.getItem('lang');if(stored&&dict[stored])lang=stored}catch{}
if(!dict[lang])lang='en';
const selector=document.querySelector('#language');
const persist=()=>{try{localStorage.setItem('lang',lang)}catch{}try{document.cookie='kakobuy_lang='+encodeURIComponent(lang)+'; Path=/; Max-Age=31536000; SameSite=Lax'+(location.protocol==='https:'?'; Secure':'')}catch{}};
selector.innerHTML=Object.entries(dict).map(([k,v])=>'<option value="'+k+'" lang="'+k+'">'+escapeText(v[0])+'</option>').join('');
selector.value=lang;
const path=location.pathname.replace(/\/$/,'')||'/';
selector.onchange=()=>{let open=[...document.querySelectorAll('details[open]')].map(x=>x.id),query=document.querySelector('input[name="keywords"]')?.value;lang=selector.value;persist();render();if(query!==undefined){let input=document.querySelector('input[name="keywords"]');if(input)input.value=query}open.forEach(id=>{let el=document.getElementById(id);if(el)el.open=true})};
function render(){
 const view=buildPage(data,lang,path,pageIndex);
 document.documentElement.lang=lang;document.title=view.title;
 const meta=document.querySelector('meta[name="description"]');if(meta)meta.setAttribute('content',view.desc);
 selector.setAttribute('aria-label',view.language);
 document.querySelector('#register').textContent=view.register;
 document.querySelector('.brand small').textContent=view.brand;
 document.querySelector('#nav').innerHTML=view.nav;
 document.querySelector('#main').innerHTML=view.body;
 document.querySelector('#footer').textContent=view.footer;
 for(const [id,n] of [['prev',-1],['next',1]]){let b=document.querySelector('#'+id);if(b&&!b.disabled)b.onclick=()=>{pageIndex+=n;render();document.querySelector('#products').scrollIntoView({block:'start'})}}
 if(path==='/faq'&&location.hash.startsWith('#question-')){let el=document.getElementById(location.hash.slice(1));if(el){el.open=true;requestAnimationFrame(()=>el.scrollIntoView({block:'center'}))}}
}
persist();render();
