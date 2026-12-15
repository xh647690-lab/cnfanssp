import assert from 'node:assert/strict';
import { readFile, mkdir, writeFile, copyFile } from 'node:fs/promises';
const read = file => readFile('src/'+file,'utf8');
const [html,css,app,worker,faqText,guideText,labelText,logo,icon] = await Promise.all([
  ...['index.html','style.css','app.js','worker.js','faq.txt','guides.txt','catalog-labels.json'].map(read),
  readFile('src/cssbuy-logo.svg'),readFile('src/favicon.ico')
]);
const faq = faqText.trim().split('\n').map(row => row.split('|'));
const guides = guideText.trim().split(/\n@@\n/).map(block => {
  const [meta,title,intro,...body] = block.split('\n');
  return {meta:meta.split('|'), title:title.split('|'), intro:intro.split('|'), body:body.map(row => row.split('|'))};
});
if (faq.length !== 24 || faq.some(row=>row.length!==5) || guides.length!==10 ||
    guides.some(g=>g.meta.length!==4 || g.body.length!==6 || [g.title,g.intro,...g.body].some(row=>row.length!==2))) {
  throw new Error('Editorial content is missing a field or translation');
}
const languages = [...app.split('const editorialLabels')[0].matchAll(/^  (?:'([\w-]+)'|([\w-]+)): /gm)]
  .map(([,quoted,plain])=>quoted ?? plain).filter(code=>code!=='en');
assert.equal(languages.length,21);
const catalogLabels = JSON.parse(labelText);
const keys = new Set([
  ...faq.flatMap(row=>row.slice(1,3)),
  ...guides.flatMap(guide=>[guide.title,guide.intro,...guide.body].map(row=>row[0])),
  ...[...worker.matchAll(/localText\('([^']*)','[^']*'\)/g)].map(match=>match[1]),
  ...Object.values(catalogLabels).map(row=>row[0]),
  ...[...html.matchAll(/data-local-text="([^"]*)"/g)].map(match=>match[1]),
  html.match(/<meta name="description" content="([^"]+)">/)[1]
]);
const localeText = Object.fromEntries(await Promise.all(languages.map(async code=>{
  const translations = JSON.parse(await read('locales/'+code+'.json'));
  for (const key of keys) assert.ok(translations[key]?.trim(),code+' · '+key);
  return [code,translations];
})));
const localizedApp = 'const localeText = '+JSON.stringify(localeText)+';\nconst catalogLabels = '+JSON.stringify(catalogLabels)+';\n'+app;
const assets = [html,css,localizedApp,logo.toString('base64'),icon.toString('base64')];
await mkdir('dist/server',{recursive:true});
await writeFile('dist/server/index.js', 'const assets = '+JSON.stringify(assets)+';\nconst editorial = '+JSON.stringify({faq,guides})+';\n'+worker);

await mkdir('dist-pages',{recursive:true});
await copyFile('dist/server/index.js','dist-pages/_worker.js');
