const jerseys={en:'Jersey','zh-CN':'球衣','zh-TW':'球衣',es:'Camiseta deportiva',fr:'Maillot',de:'Trikot',it:'Maglia sportiva',pt:'Camisola desportiva',nl:'Sportshirt',pl:'Koszulka sportowa',ro:'Tricou sportiv',sv:'Matchtröja',da:'Sportstrøje',fi:'Pelipaita',cs:'Dres',hu:'Sportmez',el:'Αθλητική φανέλα',tr:'Forma',ja:'ユニフォーム',ko:'유니폼',id:'Jersi',vi:'Áo đấu'};
const types=[
 [/^(?:shoes?|sneakers?)$/i,0],[/^(?:t[- ]?shirts?|tees?)$/i,1],[/^(?:hoodies?|sweaters?|sweatshirts?)$/i,2],[/^(?:jackets?|coats?)$/i,3],[/^(?:pants|shorts|pants\s*\/\s*shorts)$/i,4],[/^accessor(?:y|ies)$/i,5],[/^(?:headwear|hats?|caps?)$/i,6],[/^short sets?$/i,7],[/^electronics?$/i,8],[/^(?:other (?:stuff|items?))$/i,9],[/^jerseys?$/i,10]
];
export function productName(name,code,categoryLabels){
 if(code==='en')return name;
 const match=String(name).trim().match(/^(.+?)\s*[-–—]\s*(\d+)$/);
 if(!match)return name;
 const rule=types.find(([re])=>re.test(match[1].trim()));
 if(!rule)return name;
 const localized=rule[1]===10?jerseys[code]:categoryLabels[code]?.[rule[1]];
 return localized?localized+' · '+match[2]:name;
}
export function pageTitle(page,d,articleTitle,number){
 if(page==='article'&&articleTitle)return articleTitle+' | CSSBuy '+d.catalog;
 const label=page==='faq'?d.faq:page==='guides'?d.guides:page==='categories'?d.categories:d.catalog;
 return 'CSSBuy '+label+(Number(number)>1?' · '+number:'');
}
