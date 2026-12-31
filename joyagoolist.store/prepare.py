import ast,base64,csv,gzip,json,html,re,subprocess
from pathlib import Path
root=Path('/workspace/sites/joyagoo-finds-preview-509')
p=root/'editorial-drafts'
subprocess.run(['python',str(p/'validate.py')],check=True,stdout=subprocess.DEVNULL)
s=json.loads((p/'translation-status.json').read_text()); routes=[r['slug'] for r in csv.DictReader((p/'keyword-plan.tsv').open(),delimiter='\t')]
locale=json.loads((root/'src/locales.json').read_text())
tree=ast.parse((p/'build-release.py').read_text()); ns=dict(json=json,html=html,re=re);exec(compile(ast.Module(body=[n for n in tree.body if isinstance(n,ast.FunctionDef)],type_ignores=[]),'build','exec'),ns)
js=ns['js']
data={}
for lang in locale:
    docs={slug:ns['article']((p/'articles'/f'{slug}.{lang}.md').read_text()) for slug in routes if lang=='en' or lang in s['translations_by_article'][slug]}
    if docs:data[lang]=base64.b64encode(gzip.compress(js(docs).encode(),mtime=0)).decode()
notice={'en':'English original — translation pending','de':'Englisches Original – Übersetzung ausstehend','es':'Original en inglés — traducción pendiente','fr':'Original anglais — traduction en attente','it':'Originale inglese — traduzione in preparazione','pl':'Angielski oryginał — tłumaczenie w przygotowaniu','pt':'Original em inglês — tradução pendente','ro':'Original în engleză — traducere în curs','sv':'Engelskt original — översättning väntar','nl':'Engels origineel — vertaling volgt','da':'Engelsk original — oversættelse afventes','fi':'Englanninkielinen alkuperäisteksti — käännös tulossa','el':'Αγγλικό πρωτότυπο — εκκρεμεί η μετάφραση','cs':'Anglický originál — překlad se připravuje','hu':'Angol eredeti — a fordítás folyamatban','bg':'Английски оригинал — преводът предстои','sk':'Anglický originál — preklad sa pripravuje','hr':'Engleski izvornik — prijevod u pripremi','sl':'Angleški izvirnik — prevod v pripravi','lt':'Angliškas originalas — vertimas rengiamas','lv':'Oriģināls angļu valodā — tulkojums tiek gatavots','et':'Ingliskeelne originaal — tõlge on valmimisel','ga':'Buntéacs Béarla — aistriúchán ar feitheamh','mt':'Oriġinal bl-Ingliż — traduzzjoni pendenti','zh':'英文原文 — 译文待完成','ja':'英語原文 — 翻訳準備中'}
assets='const LOCALES='+js(locale)+';\nconst BRAND='+js((root/'src/brand.svg').read_text())+';\nconst ICON='+js(base64.b64encode((root/'src/favicon.png').read_bytes()).decode())+';\n'
payload='const ARTICLE_ROUTES='+js(routes)+';\nconst ARTICLE_COMPRESSED='+js(data)+';\nconst PENDING='+js(notice)+';\n'+'''
const docCache=new Map();
async function loadArticles(lang){
 if(!docCache.has(lang)){
  let raw=ARTICLE_COMPRESSED[lang];
  let local=raw?await new Response(new Blob([Uint8Array.from(atob(raw),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).json():{};
  if(lang!=='en'){const original=await loadArticles('en'); for(const slug of ARTICLE_ROUTES){if(!Object.hasOwn(local,slug))local[slug]={...original[slug],pending:true};}}
  if(docCache.size>=5){for(const key of docCache.keys()){if(key!=='en'){docCache.delete(key);break;}}}
  docCache.set(lang,local);
 }
 return docCache.get(lang);
}
'''
r=(p/'render-long.js').read_text()
r=r.replace('function render(lang,path,items,articles,page=1){','function render(lang,path,items,articles,page=1,env={}){')
r=r.replace("esc(articles[routes[i]].title)+'</strong><p>'+esc(articles[routes[i]].description)","esc(articles[routes[i]].title)+(articles[routes[i]].pending?' <small>'+esc(PENDING[lang])+'</small>':'')+'</strong><p>'+esc(articles[routes[i]].description)")
r=r.replace("articles[routes[i]].title)).join('')","articles[routes[i]].title+(articles[routes[i]].pending?' · '+PENDING[lang]:''))).join('')")
r=r.replace("heading(title)+article.html+", """heading(title)+(article.pending?'<p role="status"><strong>'+esc(PENDING[lang])+'</strong></p>':'')+'<div lang="'+(article.pending?'en':lang)+'">'+article.html+'</div>'+""")
r=r.replace("const html='<!doctype",'''const articlePath=path.startsWith('/articles/')&&path!=='/articles/', pending=articlePath&&articles[path.split('/')[2]]?.pending;
 const indexable=status===200&&!pending;
 const canonical='https://joyagoolist.store'+path+(lang!=='en'&&!pending?'?lang='+lang:'');
 const mid=String(env.GA_MEASUREMENT_ID||'');
 const analytics=/^G-[A-Z0-9]+$/.test(mid)?'<script async src="https://www.googletagmanager.com/gtag/js?id='+mid+'"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","'+mid+'");</script>':'';
 const html='<!doctype''')
r=r.replace('<meta name="robots" content="noindex">', '<meta name="robots" content="\'+(indexable?\'index,follow\':\'noindex,follow\')+\'"><link rel="canonical" href="\'+esc(canonical)+\'">\'+analytics+\'')
r=r.replace("'X-Robots-Tag':'noindex'","'X-Robots-Tag':indexable?'index, follow':'noindex, follow'")
r=r.replace("async fetch(req){","async fetch(req,env={}){")
r=r.replace("Disallow: /\\n", "Allow: /\\nSitemap: https://joyagoolist.store/sitemap.xml\\n")
r=r.replace("u.origin+x","'https://joyagoolist.store'+x")
r=r.replace("await loadArticles(lang))","await loadArticles(lang),1,env)")
# Fix language semantics for the English fallback on listing cards; explicit pending notices retained.
out=Path('/tmp/joyagoolist-release')
w=(root/'src/catalog.js').read_text()+'\n'+assets+payload+r
(out/'worker.mjs').write_text(w)
(out/'wrangler.toml').write_text('name = "joyagoolist-store"\nmain = "worker.mjs"\ncompatibility_date = "2026-12-01"\n')
(out/'README.md').write_text('''# joyagoolist.store
Standalone Cloudflare Worker. No database. Catalog is fetched from CNFansSP. 50 English long articles; 50 Simplified Chinese, 50 Spanish and 3 German full translations. Other article translations are explicitly marked pending and served as English originals with noindex. The sitemap contains exactly 56 canonical paths. GA4 uses a site-specific GA_MEASUREMENT_ID environment variable; no existing GA4 property is reused.
''')
subprocess.run(['node','--check',str(out/'worker.mjs')],check=True)
print(len(w.encode()),'bytes')
