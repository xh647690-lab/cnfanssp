import json,base64
def safe(p):return open(p).read().replace('<','\\u003c')
shorts={'en':'Shorts','zh':'短裤','zh-TW':'短褲','de':'Shorts','es':'Pantalones cortos','fr':'Shorts','it':'Pantaloncini','pt':'Calções','ja':'ショートパンツ','ko':'반바지','pl':'Szorty','nl':'Korte broeken','sv':'Shorts','da':'Shorts','fi':'Shortsit','ro':'Pantaloni scurți','cs':'Šortky','hu':'Rövidnadrág','el':'Σορτς','tr':'Şort','ru':'Шорты','uk':'Шорти','id':'Celana pendek','vi':'Quần short'}
html=open('app.html').read().replace('__INITIAL__',safe('source-snapshot.json')).replace('__LANGS__',safe('langs.json')).replace('__EDITORIAL__',safe('localized-editorial.json')).replace('__SHORT_NAMES__',json.dumps(shorts,ensure_ascii=False))
en=json.load(open('localized-editorial.json'))['en']
js='const logoBytes='+json.dumps(base64.b64encode(open('logo.png','rb').read()).decode())+';\nconst iconBytes='+json.dumps(base64.b64encode(open('favicon.jpg','rb').read()).decode())+';\nconst page='+json.dumps(html,ensure_ascii=False)+';\nconst editorialData='+json.dumps(en,ensure_ascii=False)+';\n'+open('worker.js').read()
open('dist/server/index.js','w').write(js)
