(() => {
 const nodes=[...document.querySelectorAll('[data-editor-guide],[data-editor-faq]')];
 const ui=[...document.querySelectorAll('[data-editor-ui]')];
 const source=new Map(nodes.map(e=>[e,e.textContent]));
 const sourceUi=new Map(ui.map(e=>[e,e.textContent]));
 const originalTitle=document.title;
 const selectorNames={en:'Language',de:'Sprache',es:'Idioma',fr:'Langue',it:'Lingua',pt:'Idioma',pl:'Język',nl:'Taal',zh:'语言',ja:'言語',ko:'언어',sv:'Språk',ro:'Limbă',da:'Sprog',fi:'Kieli',cs:'Jazyk',el:'Γλώσσα',hu:'Nyelv',bg:'Език',sk:'Jazyk',hr:'Jezik',sl:'Jezik',lt:'Kalba',lv:'Valoda',et:'Keel',tr:'Dil'};
 window.sgSetEditorial=(locale)=>{
   const d=window.sgEditorial[locale];
   for(const e of ui)e.textContent=d?.ui?.[Number(e.dataset.editorUi)]??sourceUi.get(e);
   for(const e of nodes){
     const [i,j]=(e.dataset.editorGuide||e.dataset.editorFaq).split(':').map(Number);
     const t=(e.dataset.editorGuide?d?.guides:d?.faq)?.[i]?.[j];
     e.textContent=typeof t==='string'?t:source.get(e);
   }
   document.getElementById('lang')?.setAttribute('aria-label',selectorNames[locale]||'Language');
   const heading=document.querySelector('main h1,main h2');
   document.title=locale==='en'?originalTitle:(heading?.textContent||'Superbuy Guide')+' | Superbuy Guide';
 };
})();
