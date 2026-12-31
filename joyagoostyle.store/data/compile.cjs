const fs=require('fs'),vm=require('vm'),path=require('path');
const dir=__dirname,read=f=>fs.readFileSync(path.join(dir,f),'utf8');
const langs='en zh de es fr it pl pt ro sv nl da fi el cs hu bg sk hr sl lt lv et ga mt ja'.split(' ');
const old=read('old-app.js').split('const keys =')[0];const context={};vm.createContext(context);vm.runInContext(old+'\nthis.get={words,pageWords,extraWords}',context);
let localized={},translations={};for(const c of langs){localized[c]=JSON.parse(read(c+'.json'));translations[c]=(context.get.extraWords[c]||context.get.words[c]+'|'+context.get.pageWords[c]).split('|');if(localized[c].length!==144||translations[c].length!==13&&translations[c].length!==12)throw Error(c)}
const keys='browse categories register title intro search details buy items source faq guides all'.split(' ');
const styleWords=JSON.parse(read('style-words.json'));for(const c of langs){if(!styleWords[c]||styleWords[c].split('|').length!==12||localized[c].some(x=>typeof x!=='string'||!x.trim()))throw Error('missing language '+c)}
const client='const styleWords='+JSON.stringify(styleWords)+';const localized='+JSON.stringify(localized)+';const translations='+JSON.stringify(translations)+';const keys='+JSON.stringify(keys)+';'+read('client.js');
const pairs={EN:JSON.stringify(localized.en),PAGE:read('page.html'),CLIENT:client,LOGO:read('logo.svg'),ICON:fs.readFileSync(path.join(dir,'icon.png')).toString('base64')};fs.writeFileSync(path.join(dir,'../worker/index.js'),Object.entries(pairs).map(([k,v])=>'const '+k+'='+JSON.stringify(v)+';').join('\n')+'\n'+read('server.js'));
