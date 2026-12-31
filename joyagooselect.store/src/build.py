from pathlib import Path
import json,base64
root=Path(__file__).parent
locale={p.stem:json.loads(p.read_text()) for p in (root/'locales').glob('*.json')}
extra={a[0]:a[1:] for a in [s.split('|') for s in (root/'extra.txt').read_text().splitlines()] if a}
assert set(locale)==set(extra) and len(locale)==26
assert all(len(v)==144 and all(isinstance(s,str) and s.strip() for s in v) for v in locale.values())
assert all(len(v)==20 and all(s.strip() for s in v) for v in extra.values())
out=root.parent/'dist/server/index.js'
out.parent.mkdir(parents=True,exist_ok=True)
decls={'editorial':locale,'extra':extra,'LOGO':(root/'logo.svg').read_text(),'ICON':base64.b64encode((root/'icon.png').read_bytes()).decode()}
out.write_text((root/'base.js').read_text()+'\n'+''.join('const '+k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':'))+';\n' for k,v in decls.items())+(root/'site.js').read_text())
