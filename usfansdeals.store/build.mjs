import fs from 'node:fs';
const dict=JSON.parse(fs.readFileSync('locales.json','utf8'));
const meta=JSON.parse(fs.readFileSync('editorial-meta.json','utf8'));
const localization=fs.readFileSync('localization.mjs','utf8');
const html=fs.readFileSync('index.html','utf8').replace('__LOCALIZATION__',()=>localization).replace('__LOCALES__',()=>JSON.stringify(dict).replaceAll('<','\\u003c')).replace('__ARTICLES__',()=>JSON.stringify(meta));
const logo=fs.readFileSync('brand/logo.webp').toString('base64');
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js','const HTML = '+JSON.stringify(html)+';\nconst DICT = '+JSON.stringify(dict)+';\nconst META = '+JSON.stringify(meta)+';\nconst LOGO = '+JSON.stringify(logo)+';\n'+localization+'\n'+fs.readFileSync('worker.mjs','utf8'));
