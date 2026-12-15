import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});
const content=fs.readFileSync('content.json','utf8'),translations=fs.readFileSync('translations.json','utf8'),source=fs.readFileSync('worker/index.js','utf8'),products=fs.readFileSync('product-locales.json','utf8');
fs.writeFileSync('dist/server/index.js','const CONTENT='+content+';\nconst CONTENT_TRANSLATIONS='+translations+';\nconst PRODUCT_LOCALES='+products+';\n'+source);
