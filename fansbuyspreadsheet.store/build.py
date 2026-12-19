import json,base64,pathlib
s=pathlib.Path('src')
out=s.joinpath('locales.js').read_text()+'\n'
for name,p in [('CSS','style.css'),('BRAND','brand.svg'),('FAVICON','favicon.base64')]:
 val=s.joinpath(p).read_text().strip() if name=='FAVICON' else (base64.b64encode(s.joinpath(p).read_bytes()).decode() if name!='CSS' else s.joinpath(p).read_text())
 out+='const '+name+'='+json.dumps(val,ensure_ascii=False)+';\n'
for name,p in [('EDITOR','editorial.json'),('RESEARCH','research.json'),('EXTRA','extra.json')]:
 out+='const '+name+'='+s.joinpath(p).read_text()+';\n'
out+=s.joinpath('index.tail.js').read_text()
pathlib.Path('dist/server').mkdir(parents=True,exist_ok=True)
pathlib.Path('dist/server/index.js').write_text(out)
# An advanced-mode Pages Worker and ordinary Workers deployment use identical code.
pages=pathlib.Path('dist/pages')
pages.mkdir(parents=True,exist_ok=True)
pages.joinpath('_worker.js').write_text(out)
