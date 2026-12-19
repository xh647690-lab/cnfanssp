import {copyFile,writeFile} from 'node:fs/promises';
import worker from '../worker/index.js';
await copyFile('worker/index.js','dist/_worker.js');
for(const path of ['/robots.txt','/sitemap.xml']) {const res=await worker.fetch(new Request('https://fansbuyqc.site'+path));await writeFile('dist'+path,await res.text());}
