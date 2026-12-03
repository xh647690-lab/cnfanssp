import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {buildPages} from './pages.mjs';

await mkdir('dist/server', {recursive: true});
const [template, script, worker, logo, icon] = await Promise.all(
  ['index.html','app.js','worker.mjs','brand/logo.png','brand/favicon.png'].map(path => readFile(path))
);
const assets = {pages:buildPages(template.toString()), script:script.toString(), logo:logo.toString('base64'), icon:icon.toString('base64')};
await writeFile('dist/server/index.js', worker.toString().replace(/^import .*?;\n/, () => 'const {pages, script, logo, icon} = ' + JSON.stringify(assets) + ';\n'));
