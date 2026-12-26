// Localize generic descriptors without changing source product IDs, price, link or brand/model names.
export const descriptorIndex=[
[/^(?:Jerseys?|Football Jerseys?)$/i,23], [/^Electronics?$/i,21], [/^(?:Other Stuff|Other|Miscellaneous)$/i,22], [/^(?:shoes?|sneakers?)$/i,14], [/^(?:Sweatshirts?)$/i,28], [/^(?:Hoodies?|Sweaters?)$/i,15], [/^(?:T[- ]?shirts?|Tees?)$/i,16], [/^(?:Jackets?|Coats?|Outerwear)$/i,17], [/^Pants\/Shorts$/i,29], [/^Shorts$/i,27], [/^(?:Pants|Trousers|Bottoms)$/i,18], [/^Accessories$/i,19], [/^(?:Headwear|Hats?|Caps?)$/i,20]
];
export function productParts(name){const m=String(name).match(/^(.+?)(\s*[-–—]\s*\d[\w.-]*|\s+\d[\w.-]*)$/);if(!m)return null;const found=descriptorIndex.find(([r])=>r.test(m[1].trim()));return found?{index:found[1],suffix:m[2]}:null}
