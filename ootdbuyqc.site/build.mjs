import fs from 'node:fs';
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js',fs.readFileSync('translations.js','utf8').replace('export default ','const T = ')+'\n'+fs.readFileSync('worker.js','utf8'));
