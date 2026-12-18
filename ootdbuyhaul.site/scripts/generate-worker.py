from pathlib import Path
import json,base64
root=Path(__file__).resolve().parents[1]; c=root/'content'
trans=json.loads((c/'translations.json').read_text())
assert len(trans)==22, len(trans)
assert all(len(x['faq'])==22 and len(x['articles'])==10 for x in trans.values())
# Preserve brand name when the translation service's spelling varies.
def polish(o):
 if isinstance(o,str): return o.replace('OOTDBy','OOTDBuy').replace('OOTDBuyy','OOTDBuy')
 if isinstance(o,list): return [polish(x) for x in o]
 if isinstance(o,dict): return {k:polish(v) for k,v in o.items()}
 return o
trans=polish(trans)
def js(x):return json.dumps(x,ensure_ascii=False,separators=(',',':'))
ui=(c/'locale-ui.js').read_text()
code=ui+'\nconst PAGE='+js((c/'template.html').read_text().replace('/*UI*/',ui))+';\nconst TRANSLATIONS='+js(trans)+';\n'
for p,k in [('logo.png','LOGO'),('favicon.ico','FAVICON')]:code+='const '+k+'='+js(base64.b64encode((c/p).read_bytes()).decode())+';\n'
code+=(c/'runtime.js').read_text()
(root/'worker/index.js').write_text(code)
