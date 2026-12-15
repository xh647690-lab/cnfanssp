import { mkdir, writeFile } from 'node:fs/promises';
import { pages, script } from './dist/server/assets.js';
for (const [route,html] of Object.entries(pages)) {
  const dir='deploy-assets'+route;
  await mkdir(dir,{recursive:true});
  await writeFile(dir+'index.html',html);
}
let chars=Array.from(script);
const step=Math.ceil(chars.length/6);
for(let i=0;i<6;i++) await writeFile('deploy-assets/app-'+i+'.txt',chars.slice(i*step,(i+1)*step).join(''));
