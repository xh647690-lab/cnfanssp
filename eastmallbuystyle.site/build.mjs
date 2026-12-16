import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {languages,dictionary,categoryLabels} from './i18n.mjs';
const editorial=JSON.parse(await readFile('editorial.json','utf8')),translations={};
for(const [code] of languages)translations[code]=JSON.parse(await readFile('locales/'+code+'.json','utf8'));
const count=editorial.labels.length+editorial.faq.length*2+editorial.articles.reduce((n,a)=>n+3+a.sections.length*2,0);
for(const [c] of languages){if(translations[c].length!==count||translations[c].some(s=>typeof s!=='string'||!s.trim()))throw Error('Incomplete '+c);if(Object.keys(dictionary.en).some(k=>!dictionary[c][k]))throw Error('Missing UI '+c)}
const platformNotes=JSON.parse(await readFile('platform-notes.json','utf8'));for(const [c] of languages)if(platformNotes[c]?.length!==3)throw Error('Missing policy note '+c);
const productLabels=JSON.parse(await readFile('product-labels.json','utf8'));for(const [c] of languages)if(productLabels[c]?.length!==5)throw Error('Missing product labels '+c);
const shared='const productLabels='+JSON.stringify(productLabels)+';const platformNotes='+JSON.stringify(platformNotes)+';const languages='+JSON.stringify(languages)+';const dictionary='+JSON.stringify(dictionary)+';const categoryLabels='+JSON.stringify(categoryLabels)+';const editorial='+JSON.stringify(editorial)+';const translations='+JSON.stringify(translations)+';\n'+await readFile('views.mjs','utf8');
const app=shared+'\n'+await readFile('product-name.mjs','utf8')+'\n'+await readFile('app.mjs','utf8');
await mkdir('dist/server',{recursive:true});
await writeFile('dist/server/index.js','const CSS='+JSON.stringify(await readFile('style.css','utf8'))+';const APP='+JSON.stringify(app)+';\n'+shared+'\n'+await readFile('worker.mjs','utf8'));
console.log('Built',languages.length,'locales',editorial.faq.length,'FAQ',editorial.articles.length,'guides',count,'localized strings per language');
