export function localizedProductName(name, lang, categories, extras){
  if(lang==='en'||!name)return name;
  const value=String(name).trim(), words=extras[lang]||extras.en;
  const match=value.match(/^(.+?)([\s_-]*\d+)?$/u);
  const base=match[1].trim(), suffix=match[2]||'';
  const key=base.toLowerCase().replace(/[\s_-]+/g,'').replace(/\//g,'');
  const known={
    shoes:categories[0],shoe:categories[0],sneakers:categories[0],
    hoodie:words[1],hoodies:words[1],sweatshirt:words[2],sweatshirts:words[2],sweaters:words[6],sweater:words[6],
    tshirts:categories[2],tshirt:categories[2],jackets:categories[3],jacket:categories[3],
    pantsshorts:categories[4],pants:words[5],shorts:words[3],headwear:categories[5],
    accessories:categories[6],accessory:categories[6],jersey:categories[7],jerseys:categories[7],
    electronics:categories[8],otherstuff:categories[9],other:categories[9],
    socks:words[4],socsks:words[4],sock:words[4]
  };
  return Object.prototype.hasOwnProperty.call(known,key)?known[key]+suffix:value;
}
