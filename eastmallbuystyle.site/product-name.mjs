// All titles derive from source names/categories and an actual listing identifier.
function localizedProductName(p,code){
 const source=String(p.name||'').trim();
 if(code==='en')return source||productLabels[code][0];
 const m=source.match(/^(.+?)[\s_\-–—]*(\d+)$/u);
 const prefix=(m?m[1]:source).toLowerCase().normalize('NFKC').replace(/[^a-z]/g,'');
 const labels=categoryLabels[code],words=productLabels[code];
 const index={jersey:10,jerseys:10,shoe:0,shoes:0,sneaker:0,sneakers:0,tshirt:1,tshirts:1, jacket:3,jackets:3,pant:4,pants:4,trousers:4,accessory:5,accessories:5,headwear:6,hat:6,hats:6,cap:6,caps:6,shortset:7,shortsets:7,electronics:8,electronic:8,otherstuff:9,otheritems:9}[prefix];
 const type={sock:1,socks:1,socsks:1,hoodie:2,hoodies:2,sweater:3,sweaters:3,short:4,shorts:4}[prefix];
 const label=type!==undefined?words[type]:index!==undefined?labels[index]:Number.isInteger(p.category)&&p.category>=0&&p.category<labels.length?labels[p.category]:words[0];
 const id=m?.[2]||String(p.url||'').match(/\/(\d+)\.html(?:$|\?)/)?.[1]||'';
 return id?label+' '+id:label;
}
