import {readFile,writeFile,mkdir} from 'node:fs/promises';
import ui from './src/content/ui.js';
import editorial from './src/editorial.js';
import {logo,favicon} from './src/content/brand.js';
let s=await readFile('src/worker.js','utf8');
s=s.replace("import ui from './content/ui.js';",()=> 'const ui='+JSON.stringify(ui)+';')
   .replace("import editorial from './editorial.js';",()=> 'const editorial='+JSON.stringify(editorial)+';')
   .replace("import {logo,favicon} from './content/brand.js';",()=> 'const logo='+JSON.stringify(logo)+';const favicon='+JSON.stringify(favicon)+';');
await mkdir('dist/server',{recursive:true});
await writeFile('dist/server/index.js',s);
