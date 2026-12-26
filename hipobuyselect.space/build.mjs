import fs from 'node:fs';
const read=p=>fs.readFileSync(p,'utf8'), js=v=>JSON.stringify(v).replaceAll('<','\\u003c');
const locales=JSON.parse(read('locales.json')), meta=JSON.parse(read('article-meta.json'));
const html=read('index.html').replace('__LOCALES__',()=>js(locales)).replace('__INITIAL__',()=>js(JSON.parse(read('source-preview.json')))).replace('__META__',()=>js(meta));
fs.mkdirSync('dist/server',{recursive:true});fs.writeFileSync('dist/server/index.js','const HTML='+JSON.stringify(html)+';\nconst META='+js(meta)+';\nconst LOCALES='+js(locales)+';\nconst LOGO='+JSON.stringify(read('brand/logo.png.b64').trim())+';\nconst ICON='+JSON.stringify(read('brand/icon.png.b64').trim())+';\n'+read('worker.js'));
