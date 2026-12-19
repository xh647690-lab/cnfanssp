import pathlib,json
p=pathlib.Path('worker/index.js').read_text()
data={f.stem:json.loads(f.read_text()) for f in pathlib.Path('content').glob('*.json')}
assert 'en' in data
p=p.replace('/*CONTENT*/{}',json.dumps(data,ensure_ascii=False,separators=(',',':')))
pathlib.Path('dist/server').mkdir(parents=True,exist_ok=True)
pathlib.Path('dist/server/index.js').write_text(p)
print('Languages',len(data),'size',len(p))
