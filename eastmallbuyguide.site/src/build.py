import json, base64
from pathlib import Path
p=Path(__file__).parent
s=(p/'index.js').read_text().replace('__EDITORIAL__',(p/'editorial.json').read_text()).replace('__LOCALES__',(p/'locales.json').read_text()).replace('__CSS__',json.dumps((p/'style.css').read_text()))
s=s.replace('__BRAND__',json.dumps(base64.b64encode((p/'brand.png').read_bytes()).decode())).replace('__ICON__',json.dumps(base64.b64encode((p/'favicon.jpg').read_bytes()).decode()))
out=p.parent/'dist/server/index.js';out.parent.mkdir(parents=True,exist_ok=True);out.write_text(s)
