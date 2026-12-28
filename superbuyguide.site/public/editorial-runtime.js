(() => {
  const nodes=[...document.querySelectorAll('[data-editor-guide],[data-editor-faq]')];
  const ui=[...document.querySelectorAll('[data-editor-ui]')];
  const source=new Map(nodes.map(e=>[e,e.textContent]));
  const sourceUi=new Map(ui.map(e=>[e,e.textContent]));
  const notice=document.getElementById('translate-notice');
  const message=document.getElementById('translate-message');
  const retry=document.getElementById('translate-retry');
  const modelCache=new Map(), phraseCache=new Map();
  let run=0, current='en';
  const show=(text,allowRetry=false)=>{notice.hidden=false;message.textContent=text;retry.hidden=!allowRetry};
  const hide=()=>{notice.hidden=true;retry.hidden=true;message.textContent=''};
  function restore(){for(const [element,text] of source)element.textContent=text;}
  function applyStatic(locale){
    const d=window.sgEditorial[locale];
    for(const e of ui)e.textContent=d?.ui?.[Number(e.dataset.editorUi)]??sourceUi.get(e);
    let count=0;
    for(const e of nodes){
      const [i,j]=(e.dataset.editorGuide||e.dataset.editorFaq).split(':').map(Number);
      const t=(e.dataset.editorGuide?d?.guides:d?.faq)?.[i]?.[j];
      if(typeof t==='string'){e.textContent=t;count++}
    }
    return count===nodes.length;
  }
  async function translate(locale,gesture,serial){
    if(!('Translator' in self)){
      if(serial===run)show('Article translation is unavailable in this browser. English content is shown.');
      return;
    }
    const options={sourceLanguage:'en',targetLanguage:locale};
    let translator;
    try{
      const available=await Translator.availability(options);
      if(serial!==run)return;
      if(available==='unavailable'){show('Article translation is unavailable for this language. English content is shown.');return}
      if(!modelCache.has(locale)){
        if(available!=='available'&&!gesture){show('Translate article content on this device.',true);return}
        show('Preparing article translation…');
        const promise=Translator.create({...options,monitor(m){m.addEventListener('downloadprogress',e=>{if(serial===run)show('Preparing language pack '+Math.round(e.loaded*100)+'%')})}});
        modelCache.set(locale,promise);
        promise.catch(()=>modelCache.delete(locale));
      }
      translator=await modelCache.get(locale);
      if(serial!==run)return;
      show('Translating article content…');
      let cache=phraseCache.get(locale);
      if(!cache){cache=new Map();phraseCache.set(locale,cache)}
      // Translate all original phrases before updating DOM to avoid partial results.
      const originals=[...new Set(source.values())];
      for(const phrase of originals){
        if(serial!==run)return;
        if(!cache.has(phrase)){
          const translated=await translator.translate(phrase);
          if(!translated.trim())throw Error('Empty translated phrase');
          cache.set(phrase,translated);
        }
      }
      if(serial!==run)return;
      for(const [e,text] of source)e.textContent=cache.get(text);
      hide();
    }catch(err){if(serial===run)show('Article translation could not finish. English content is shown.',true);}
  }
  window.sgSetEditorial=(locale,gesture=false)=>{
    const serial=++run;
    current=locale;
    restore(); hide();
    if(applyStatic(locale)||locale==='en'||nodes.length===0)return;
    translate(locale,gesture,serial);
  };
  retry.addEventListener('click',()=>window.sgSetEditorial(current,true));
})();
