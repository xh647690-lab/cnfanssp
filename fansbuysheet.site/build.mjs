import fs from 'node:fs';
const snapshot=JSON.parse(fs.readFileSync('snapshot.json','utf8'));
const template=fs.readFileSync('page.html','utf8');
const renderer=fs.readFileSync('renderer.js','utf8');
const client=fs.readFileSync('client.js','utf8');
const languageNames=JSON.parse(fs.readFileSync('language-names.json','utf8'));
const meta=JSON.parse(fs.readFileSync('content-meta.json','utf8'));
const locales=Object.fromEntries(Object.keys(languageNames).map(code=>[code,JSON.parse(fs.readFileSync('locales/'+code+'.json','utf8'))]));
let keys=Object.keys(locales.en);
for(const [code,d] of Object.entries(locales)){if(Object.keys(d).length!==keys.length||keys.some(k=>typeof d[k]!=='string'||!d[k].trim()))throw new Error('Missing translation '+code)}
const worker=fs.readFileSync('handler.mjs','utf8');
const vars={snapshot,template,client,rendererSource:renderer,languageNames,meta,locales,brandLogo:fs.readFileSync('brand/logo.svg','utf8'),brandIcon:fs.readFileSync('brand/favicon.base64','utf8').trim()};
fs.writeFileSync('generated-worker.mjs',Object.entries(vars).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')+'\n'+renderer+'\n'+worker);
