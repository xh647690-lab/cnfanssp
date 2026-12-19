import fs from 'node:fs';
const src=fs.readFileSync('src/index.js','utf8');
const brand={logo:fs.readFileSync('assets/logo.svg','utf8'),icon:fs.readFileSync('assets/favicon.ico').toString('base64')};
const translations=JSON.parse(fs.readFileSync('content/translations.json','utf8'));
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js',src.replace('/*EDITORIAL*/',()=>JSON.stringify(translations)).replace('/*BRAND*/',()=>JSON.stringify(brand)));
