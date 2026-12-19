const languageLabels={en:'Language',de:'Sprache',es:'Idioma',fr:'Langue',it:'Lingua',pl:'Język',pt:'Idioma',ro:'Limbă',sv:'Språk',nl:'Taal',da:'Sprog',fi:'Kieli',el:'Γλώσσα',cs:'Jazyk',hu:'Nyelv',bg:'Език',sk:'Jazyk',hr:'Jezik',sl:'Jezik',lt:'Kalba',lv:'Valoda',et:'Keel',ga:'Teanga',mt:'Lingwa',zh:'语言',ja:'言語'};
// Product titles in the source commonly consist of a category label and a numeric
// identifier. Translate only the catalog label; retain ID, model and original URL.
const categoryTitle=[
 [/^(?:shoes?|sneakers?|trainers?|footwear|鞋子|鞋)(?=$|[\s\-_/0-9])/i,16],
 [/^(?:hoodies?|sweaters?|sweatshirts?|pullovers?|卫衣|毛衣)(?=$|[\s\-_/0-9])/i,17],
 [/^(?:t[\s-]?shirts?|tees?|T恤)(?=$|[\s\-_/0-9])/i,18],
 [/^(?:jackets?|coats?|夹克|外套)(?=$|[\s\-_/0-9])/i,19],
 [/^(?:pants?|shorts?|trousers?|长裤|短裤)(?=$|[\s\-_/0-9])/i,20],
 [/^(?:headwear|caps?|hats?|帽子)(?=$|[\s\-_/0-9])/i,21],
 [/^(?:accessories|accessory|配件|饰品)(?=$|[\s\-_/0-9])/i,22],
 [/^(?:jerseys?|球衣)(?=$|[\s\-_/0-9])/i,23],
 [/^(?:electronics?|电子产品)(?=$|[\s\-_/0-9])/i,24],
 [/^(?:other|其他)(?=$|[\s\-_/0-9])/i,25]
];
const jerseyLabels={en:'Jersey',de:'Trikot',es:'Camiseta deportiva',fr:'Maillot',it:'Maglia sportiva',pl:'Koszulka sportowa',pt:'Camisola desportiva',ro:'Tricou sport',sv:'Matchtröja',nl:'Sportshirt',da:'Sportstrøje',fi:'Pelipaita',el:'Φανέλα',cs:'Dres',hu:'Mez',bg:'Спортна фланелка',sk:'Dres',hr:'Dres',sl:'Dres',lt:'Sportiniai marškinėliai',lv:'Sporta krekls',et:'Spordisärk',ga:'Geansaí spóirt',mt:'Flokk sportiv',zh:'球衣',ja:'ユニフォーム'};
function productName(p){
 const name=String(p.name||'');if(lang==='en')return name;
 for(const [pattern,index] of categoryTitle){if(pattern.test(name)){const label=index===23?jerseyLabels[lang]:t(index).split(' / ')[0];return name.replace(pattern,label)}}
 return name;
}
function updateLanguageChooser(){
 let names;try{names=new Intl.DisplayNames([lang],{type:'language',languageDisplay:'standard'})}catch{}
 select.setAttribute('aria-label',languageLabels[lang]);
 select.title=languageLabels[lang];
 select.replaceChildren();
 for(const [value,autonym] of Object.entries(languages)){
 let label=value==='zh'?(names?.of('zh-Hans')||autonym):(names?.of(value)||autonym);
 let opt=new Option(label,value);opt.title=autonym;opt.lang=lang;select.add(opt);
 }
 select.value=lang;
}
function pageTitle(){
 if(route==='/faq')return e(2);
 if(route==='/articles')return e(1);
 if(route==='/categories')return t(2);
 if(route==='/spreadsheet')return t(1);
 if(route==='/guide')return e(59);
 if(route.startsWith('/articles/')){let i=slugs.indexOf(route.split('/')[2]);if(i>=0)return e(59+4*i)}
 return t(1);
}
function updateMetadata(){
 document.title='FansBuy — '+pageTitle();
 let description=route==='/faq'?e(2):route==='/articles'?e(3):t(8);
 if(route==='/guide')description=e(60);
 else if(route.startsWith('/articles/')){let i=slugs.indexOf(route.split('/')[2]);if(i>=0)description=e(60+4*i)}
 document.querySelector('meta[name="description"]').setAttribute('content',description);
 document.getElementById('search').setAttribute('aria-label',t(10));
 document.getElementById('heroMedia').setAttribute('aria-label',t(11));
}
