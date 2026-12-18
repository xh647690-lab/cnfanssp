import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});
const locales=JSON.parse(fs.readFileSync('src/locales.json','utf8'));
const brand={logo:fs.readFileSync('src/brand/logo.png').toString('base64'),favicon:fs.readFileSync('src/brand/favicon.ico').toString('base64')};
fs.writeFileSync('dist/server/index.js','const BRAND = '+JSON.stringify(brand)+';\nconst LOCALES = '+JSON.stringify(locales)+';\n'+fs.readFileSync('src/worker.js','utf8'));

