import json,base64,pathlib
root=pathlib.Path('.')
editorial=json.load(open('editorial.json')); translations=json.load(open('translations.json'))
assert len(editorial['faq'])==24 and len(editorial['guides'])==10
assert all(len(v)==183 for v in translations['dict'].values())
s=pathlib.Path('worker-template.js').read_text()
for k,v in [('TRANSLATIONS',translations),('EDITORIAL',editorial),('CSS',pathlib.Path('base.css').read_text()),('LOGO',base64.b64encode(pathlib.Path('brand/logo.png').read_bytes()).decode()),('FAVICON',base64.b64encode(pathlib.Path('brand/favicon.ico').read_bytes()).decode())]:
 s=s.replace('/*'+k+'*/null',json.dumps(v,ensure_ascii=False,separators=(',',':')))
pathlib.Path('dist/server/index.js').write_text(s)
print('Built',len(translations['langs']),'languages',len(s),'chars')
