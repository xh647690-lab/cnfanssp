function escapeText(s){return String(s??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]))}
function localizeProduct(name,t,labels,lang){
 if(lang==='en')return name;
 const [sweatshirts,shorts,product,hoodies]=labels;
 const aliases={
   'electronics':t[30],'electronic':t[30],'electronic products':t[30],
   'sweatshirts':sweatshirts,'sweatshirt':sweatshirts,'hoodies':hoodies,'hoodie':hoodies,
   'hoodies/sweaters':t[23],'hoodies/sweatshirts':t[23],'sweaters':t[23].split('/').pop().trim(),'sweater':t[23].split('/').pop().trim(),
   'other stuff':t[31],'other':t[31],'others':t[31],'miscellaneous':t[31],
   'shoes':t[22],'shoe':t[22],'footwear':t[22],
   'shorts':shorts,'pants/shorts':t[26],'pants':t[26].split('/')[0].trim(),'trousers':t[26].split('/')[0].trim(),
   'jersey':t[29],'jerseys':t[29],'sports jerseys':t[29],
   't-shirts':t[24],'t-shirt':t[24],'t shirts':t[24],'tee shirts':t[24],
   'jackets':t[25],'jacket':t[25],'headwear':t[27],'hats':t[27],'caps':t[27],
   'accessories':t[28],'accessory':t[28],'product':product,'item':product
 };
 // Only replace the catalog's generic category names, never a model, brand or SKU.
 // Preserve the original suffix verbatim (including its number).
 const source=String(name??'').trim(),match=source.match(/^(.*?)([-–— #]+[0-9]+)?$/);
 const key=(match?.[1]||source).toLowerCase().replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ').trim();
 return Object.hasOwn(aliases,key)?aliases[key]+(match?.[2]||''):source;
}
function localizePrice(price,lang){
 const m=String(price).match(/^(\$|CNY )([0-9]+(?:\.[0-9]+)?)$/);
 if(!m)return price;
 try{return new Intl.NumberFormat(lang,{style:'currency',currency:m[1]==='$'?'USD':'CNY',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(m[2]))}catch{return price}
}
function buildPage(data,lang,path,pageIndex=0){
 const {dict,cats,icons,list,base,faq,intros,ui,guides,productLabels}=data;
 const esc=escapeText;
 const t=dict[lang], f=faq[lang], u=ui[lang], intro=intros[lang], labels=productLabels[lang], item=guides.find(g=>path==='/guides/'+g.slug);
 const title='KakoBuy · '+(item?f[item.topic][0]:path==='/faq'?t[4]:path==='/guides'?u[0]:path==='/categories'?t[3]:t[2]);
 const desc=item?intro[item.index]:t[7];
 const nav=[['/',1],['/spreadsheet',2],['/categories',3],['/faq',4],['/guides',null]].map(([p,i])=>'<a '+(path===p||(p==='/guides'&&item)?'aria-current="page" ':'')+'href="'+p+'">'+esc(i===null?u[0]:t[i])+'</a>').join('');
 const search='<form class="search" action="'+base+'/search.html" method="get"><input name="keywords" placeholder="'+esc(t[8])+'" aria-label="'+esc(t[8])+'" required><input type="hidden" name="channelid" value=""><button class="btn">'+esc(t[9])+'</button></form>';
 const gallery=list.length?'<div class="hero-art">'+list.slice(0,3).map(p=>'<a href="'+esc(p.href)+'"><img src="'+esc(p.image)+'" alt="'+esc(localizeProduct(p.name,t,labels,lang))+'"></a>').join('')+'</div>':'<div class="hero-empty"><a href="'+base+'/AllProducts/">'+esc(t[12])+'</a></div>';
 const hero='<section class="hero"><div><span class="eyebrow">KakoBuy · cnfanssp</span><h1>'+esc(t[6])+'</h1><p>'+esc(t[7])+'</p>'+search+'</div>'+gallery+'</section>';
 const pageTop=(title)=>'<section class="page-top"><h1>'+esc(title)+'</h1>'+search+'</section>';
 const sectionHead=(title,href,label)=>'<div class="sectionhead"><h2>'+esc(title)+'</h2>'+(href?'<a href="'+href+'">'+esc(label)+'</a>':'')+'</div>';
 const catCards='<div class="categorygrid">'+cats.map((c,i)=>'<a class="cat" href="'+base+c[1]+'"><i aria-hidden="true">'+icons[i]+'</i>'+esc(t[22+i])+'</a>').join('')+'</div>';
 const category='<section class="section">'+sectionHead(t[10],'/categories',t[3])+catCards+'</section>';
 const visible=path==='/'?list.slice(0,8):list.slice(pageIndex*8,pageIndex*8+8);
 const pager=path==='/spreadsheet'&&list.length>8?'<div class="pager"><button id="prev" class="btn outline" '+(pageIndex===0?'disabled':'')+'>'+esc(u[3])+'</button><span>'+new Intl.NumberFormat(lang).format(pageIndex+1)+' / '+new Intl.NumberFormat(lang).format(Math.ceil(list.length/8))+'</span><button id="next" class="btn outline" '+((pageIndex+1)*8>=list.length?'disabled':'')+'>'+esc(u[4])+'</button></div>':'';
 const productCards=visible.length?'<div class="products">'+visible.map(p=>'<article class="product"><a class="pic" href="'+esc(p.href)+'"><img loading="lazy" src="'+esc(p.image)+'" alt="'+esc(localizeProduct(p.name,t,labels,lang))+'"></a><div class="info"><h3><a href="'+esc(p.href)+'">'+esc(localizeProduct(p.name,t,labels,lang))+'</a></h3><span class="price">'+esc(localizePrice(p.price,lang))+'</span><a class="detail" href="'+esc(p.href)+'">'+esc(t[13])+'</a></div></article>').join('')+'</div>'+pager:'<div class="empty"><p>'+esc(t[14])+'</p><a class="btn" href="'+base+'/AllProducts/">'+esc(t[12])+'</a></div>';
 const products='<section class="section" id="products">'+sectionHead(t[11],base+'/AllProducts/',t[12])+productCards+'</section>';
 function faqDetails(ids){return '<div class="faq">'+ids.map(i=>'<details id="question-'+(i+1)+'"><summary>'+esc(f[i][0])+'</summary><p>'+esc(f[i][1])+'</p></details>').join('')+'</div>'}
 const guideTitle=g=> 'KakoBuy · '+f[g.topic][0];
 function guideCards(gs,compact=false){return '<div class="guidegrid '+(compact?'compact':'')+'">'+gs.map(g=>'<a class="guidecard" href="/guides/'+g.slug+'"><div><h3>'+esc(guideTitle(g))+'</h3>'+(compact?'':'<p>'+esc(intro[g.index])+'</p>')+'</div><span class="guide-read">'+esc(u[1])+'</span></a>').join('')+'</div>'}
 const homeFaq='<section class="section">'+sectionHead(t[4],'/faq',u[2])+ '<div class="guidegrid compact">'+[23,22,21].map(i=>'<a class="guidecard" href="/faq#question-'+(i+1)+'"><div><h3>'+esc(f[i][0])+'</h3></div><span class="guide-read">'+esc(u[1])+'</span></a>').join('')+'</div></section>';
 const homeGuides='<section class="section">'+sectionHead(u[0],'/guides',u[2])+guideCards(guides.slice(-3).reverse(),true)+'</section>';
 let body;
 if(item){
   const sources=item.refs.map(url=>'<li><a href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(new URL(url).hostname.replace(/^www\./,''))+' · '+esc(url.includes('/estimate')?f[17][0]:url.includes('id=51')?f[20][0]:url.includes('id=74')?f[16][0]:url.includes('kakofinds')?f[0][0]:f[1][0])+'</a></li>').join('');
   body='<article class="article"><a class="backlink" href="/guides">'+esc(u[0])+'</a><h1>'+esc(guideTitle(item))+'</h1><p class="intro">'+esc(intro[item.index])+'</p>'+item.sections.map(i=>'<section><h2>'+esc(f[i][0])+'</h2><p>'+esc(f[i][1])+'</p></section>').join('')+'<div class="sources"><h2>'+esc(u[6])+'</h2><ul>'+sources+'</ul></div><a class="btn outline" href="/faq">'+esc(t[4])+'</a></article>';
 }else if(path==='/guides'){body=pageTop(u[0])+'<section class="section">'+guideCards(guides.slice().reverse())+'</section>'}
 else if(path==='/faq'){body=pageTop(t[4])+'<section class="section">'+faqDetails([...Array(24).keys()])+'</section>'}
 else if(path==='/categories'){body=pageTop(t[3])+'<section class="section">'+catCards+'</section><div class="section"><a class="btn" href="'+base+'/AllProducts/">'+esc(t[12])+'</a></div>'}
 else if(path==='/spreadsheet'){body=pageTop(t[2])+products}
 else {body=hero+category+products+homeFaq+homeGuides}

 return {title,desc,nav,body,footer:t[15],brand:t[2],register:t[5],language:u[5]};
}
