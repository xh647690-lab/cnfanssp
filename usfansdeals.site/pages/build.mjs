import {readFileSync,writeFileSync,mkdirSync} from "node:fs";
const source=readFileSync("../worker.js","utf8").replace('const id=env.GA_MEASUREMENT_ID;', 'const id=env.GA_MEASUREMENT_ID||"G-G09S10BXLF";');
mkdirSync("dist",{recursive:true});
writeFileSync("dist/_worker.js",source);
