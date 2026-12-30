from pathlib import Path
import json,re,html,base64,gzip,zipfile
p=Path(__file__).parent;d=p/'dist'
translations=json.loads((p/'research-translations.json').read_text()) if (p/'research-translations.json').exists() else {f.stem:json.loads(f.read_text()) for f in sorted((p/'research-locales').glob('*.json'))}
input_data=json.loads((p/'translation_input.json').read_text())
keys=input_data['keys']
expected= set(line.split('|',1)[0] for line in (p/'editorial.tsv').read_text().splitlines())
assert set(translations)|{'en','zh'}==expected
assert len(keys)==68
for lang,rows in translations.items():
 assert set(rows)=={str(i) for i in range(1,69)} and all(v.strip() for v in rows.values()),lang
ids={k:i for i,k in enumerate(keys,1)}
for f in [d/'faq/index.html']+sorted((d/'guides').glob('*/index.html')):
 s=f.read_text();counter=[0];relative=str(f.relative_to(d))
 def tag(m):
  k=relative+':'+str(counter[0]);counter[0]+=1
  return 'data-research-id="'+str(ids[k])+'" '+m.group(0)
 s=re.sub(r'data-research-en="[^"]*"',tag,s)
 zh=json.loads((p/'research-zh-full.json').read_text())
 s=re.sub(r'(data-research-id="(\d+)"\s+data-research-en="[^"]*"\s+data-research-zh=")[^"]*(")',lambda m:m[1]+html.escape(zh[m[2]],quote=True)+m[3],s)
 s=re.sub(r'(>Sugargoo · )(order|qc|refund|ship|calc|rehearsal|merge)(</a>)',lambda m:' data-research-ref="'+m.group(2)+'"'+m.group(1)+m.group(2)+m.group(3),s)
 # The previous substitution appended the attribute before the closing >.
 f.write_text(s)
(d/'research-locales.js').write_text('const researchLocales='+json.dumps(translations,ensure_ascii=False,separators=(',',':'))+';\n')
for f in d.rglob('index.html'):
 s=f.read_text();s=s.replace('<script src="/editorial.js"></script>','<script src="/research-locales.js"></script><script src="/editorial.js"></script>');f.write_text(s)
js=d/'editorial.js'
s=js.read_text();s=s[:s.index('function renderResearch(){')]+'''function renderResearch(){
 const l=document.getElementById("lang").value||document.documentElement.lang||"en";
 const locale=editorial[l]?l:"en";
 const localized=researchLocales[locale];
 const content=(n)=>locale==="zh"?n.dataset.researchZh:locale==="en"?n.dataset.researchEn:localized[n.dataset.researchId];
 document.querySelectorAll("[data-research-en]").forEach(n=>{
  const t=content(n);n.lang=locale;
  if(n.hasAttribute("data-research-body")){
   let parts=t.split("\\n\\n");
   if(parts.length===1 && typeof Intl.Segmenter==="function"){
    const sentences=Array.from(new Intl.Segmenter(locale,{granularity:"sentence"}).segment(t),q=>q.segment);
    if(sentences.length>=5){const step=Math.ceil(sentences.length/3);parts=[];for(let i=0;i<sentences.length;i+=step)parts.push(sentences.slice(i,i+step).join("").trim());}
   }
   n.replaceChildren(...parts.map(q=>{const p=document.createElement("p");p.textContent=q;return p;}));
  } else n.textContent=t;
 });
 const refIndices={order:2,qc:3,refund:1,ship:4,calc:4,rehearsal:4,merge:4};
 document.querySelectorAll("[data-research-ref]").forEach(a=>a.textContent="Sugargoo · "+editorial[locale][refIndices[a.dataset.researchRef]]);
 const headline=document.querySelector(".research-article h2[data-research-id]");
 if(headline){document.title=headline.textContent+" | Sugargoo Select";}
}
document.getElementById("lang").addEventListener("change",renderResearch);renderResearch();
'''
js.write_text(s)
# Save human-readable translation source for future updates.
(p/'research-translations.json').write_text(json.dumps(translations,ensure_ascii=False,separators=(',',':'))+'\n')
# Reproducible static deployment bundle; no new back end or database.
files={f.relative_to(d).as_posix():base64.b64encode(f.read_bytes()).decode() for f in sorted(d.rglob('*')) if f.is_file()}
encoded=base64.b64encode(gzip.compress(json.dumps(files,separators=(',',':')).encode(),mtime=0)).decode()
(p/'build.mjs').write_text('import {mkdirSync,writeFileSync} from "node:fs"; import {dirname,join} from "node:path"; import {gunzipSync} from "node:zlib"; const files=JSON.parse(gunzipSync(Buffer.from("'+encoded+'","base64"))); for(const [name,data] of Object.entries(files)){const dest=join("dist",name);mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,Buffer.from(data,"base64"));} console.log("Built",Object.keys(files).length,"files");\n')
zpath=p.parent/'sugargooselect-store-26languages.zip'
with zipfile.ZipFile(zpath,'w',zipfile.ZIP_DEFLATED) as z:
 for f in sorted(d.rglob('*')):
  if f.is_file():z.write(f,f.relative_to(d).as_posix())
print("Languages",len(expected),"translated units",len(keys)*len(translations),"files",len(files),"pages",len(list(d.rglob('index.html'))))
