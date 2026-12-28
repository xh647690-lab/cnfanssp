import fs from 'node:fs';
import path from 'node:path';
const domain='https://superbuydeals.site';
const analytics='<script>if(location.hostname==="superbuydeals.site"){window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag("js",new Date());gtag("config","G-SQM8B00DTF");const script=document.createElement("script");script.async=true;script.src="https://www.googletagmanager.com/gtag/js?id=G-SQM8B00DTF";document.head.appendChild(script)}</script>';
const pages=JSON.parse(fs.readFileSync('src/content.json','utf8'));
const html=fs.readFileSync('src/home.html','utf8').replace('</head>',analytics+'</head>');
const out='dist';fs.mkdirSync(out,{recursive:true});fs.cpSync('public',out,{recursive:true});
const styles=html.match(/<style>[\s\S]*?<\/style>/)[0];
const nav='<header><div class="nav"><a class="brand" href="/"><img src="/superbuy-logo.svg" alt="Superbuy" width="145" height="29"><span>Deals</span></a><nav class="navlinks"><a href="/" data-t="home">Home</a><a href="/catalog/" data-t="catalog">Catalog</a><a href="/categories/" data-t="categories">Categories</a><a href="/coupons/" data-t="coupons">Coupons</a><a href="/guides/" data-t="guide">Guides</a><a href="/faq/" data-t="faq">FAQ</a></nav><select id="language" aria-label="Language"></select></div></header>';
const links=pages.map(([slug,title])=>'<li><a href="/guides/'+slug+'/">'+title+'</a></li>').join('');
const foot='<footer class="footer"><span data-t="disclaimer">Independent shopping directory, not the official Superbuy website.</span>  <a href="https://cnfanssp.com/">cnfanssp.com</a></footer>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const write=(slug,title,description,main)=>{let f=path.join(out,slug,'index.html');fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,'<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | Superbuy Deals</title><meta name="description" content="'+esc(description)+'"><link rel="canonical" href="'+domain+'/'+slug+'/"><link rel="icon" type="image/png" href="/favicon.png">'+styles+'<style>.article{max-width:850px;margin:auto;background:white;padding:clamp(20px,4vw,48px);border-radius:14px}.article h1{font-size:clamp(30px,4vw,48px);line-height:1.12}.article p{font-size:17px;line-height:1.8}.article a{color:#19674a;text-decoration:underline}.article li{margin:12px 0}.article details{border-bottom:1px solid #d9e3db;padding:14px 0}.article summary{cursor:pointer;font-weight:bold}.navlinks{flex-wrap:wrap}</style>'+analytics+'</head><body>'+nav+'<main class="wrap"><article class="article"><h1>'+esc(title)+'</h1>'+main+'</article>'+foot+'</main><script src="/content-l10n.js"></script><script src="/app.js"></script></body></html>');};
const home=html.replace('<footer class="footer">','<section class="info"><h2 data-t="offers">Shopping guides &amp; offers</h2><p data-t="cost">Compare the full cost before ordering.</p><p><a href="/coupons/" data-t="officialCoupons">Official coupons</a> · <a href="/guides/" data-t="guide">Shopping guides</a> · <a href="/faq/" data-t="questions">Frequently asked questions</a></p><ul>'+pages.slice(0,3).map(([s,t])=>'<li><a href="/guides/'+s+'/">'+t+'</a></li>').join('')+'</ul></section><footer class="footer">');
fs.writeFileSync(path.join(out,'index.html'),home);
const catalog=html.replace('<title>Superbuy Deals | Independent product directory</title>','<title>Product catalog | Superbuy Deals</title>').replace('href="https://superbuydeals.site/"','href="https://superbuydeals.site/catalog/"').replace(/<section class="hero">[\s\S]*?<\/section>/,'').replace('<main class="wrap">','<main class="wrap"><h1 data-t="catalog">Product catalog</h1>');
fs.mkdirSync(path.join(out,'catalog'),{recursive:true});fs.writeFileSync(path.join(out,'catalog','index.html'),catalog);
const cats=['shoes','hoodies-sweaters','t-shirts','jackets','pants-shorts','headwear','accessories','Jersey','electronics','other-stuff'];
write('categories','Browse product categories','Find original product categories on the source website.','<p>Choose a category to see the full catalog and seller information at the source.</p><ul>'+cats.map(c=>'<li><a href="https://cnfanssp.com/'+c+'/">'+c.replaceAll('-',' ')+'</a></li>').join('')+'</ul>');
write('coupons','Superbuy shipping offers and coupons','Check current official coupons and estimate shipping fees.','<p>Offers change. Check eligibility and expiry on Superbuy before submitting a package.</p><ul><li><a href="https://m.superbuy.com/en/sharepack/">Official coupon share pack</a></li><li><a href="https://www.superbuy.com/en/page/newguide/usertask/">Official new user tasks</a></li><li><a href="https://www.superbuy.com/en/page/query/freight/">Official shipping calculator</a></li></ul><p>No unverified codes or guaranteed discounts are listed by this directory.</p>');
write('guides','Superbuy shopping guides','Plan your budget and learn the shopping agent workflow.','<p>Practical reading before selecting, ordering and shipping a product.</p><ul>'+links+'</ul>');
const qa=[
['What is Superbuy Deals?','An independent directory linking listings and practical guides; it is not the official agent.'],
['Where does product data come from?','Product listings and photos are sourced from cnfanssp.com. Check the source for current information.'],
['Can I buy directly on this site?','No. Follow the original product listing and use the official shopping agent.'],
['How do I find a product?','Use the search box or select a source category.'],
['Are listed prices guaranteed?','No. Check the current price and variant on the listing.'],
['Are shipping fees included?','Not necessarily; check domestic delivery and international shipping separately.'],
['Where do I find official coupons?','Use the official coupon share pack or your account wallet.'],
['Do coupon codes expire?','Yes. Offer dates, terms and account eligibility may vary.'],
['How can I estimate freight?','Use the official shipping calculator with your destination and parcel measurements.'],
['What is QC?','Quality control is an inspection of visible product conditions, often using photographs.'],
['Do QC photos prove authenticity?','No. Photos cannot prove authenticity, invisible defects or long-term quality.'],
['Can I request extra photos?','Review the agent’s current services and applicable fees in your account.'],
['How do I choose a size?','Compare the seller’s actual garment measurements and size chart.'],
['How do I track a parcel?','Use the tracking information on the official agent account.'],
['Can I return an item?','Eligibility depends on the seller and agent policy; review terms before ordering.'],
['Why does a seller link change?','Sellers can update listings, remove variants or stop stocking goods.'],
['How do I register?','Use the official Superbuy registration link. Do not share credentials here.'],
['Does the site store payment details?','No. Purchases and payments are handled by the official agent.'],
['What should I check before shipping?','Review the product, packing measurements, route restrictions and charges.'],
['Are all products eligible for every route?','No. Route restrictions depend on destination, product classification and carrier policy.'],
['Where can I compare shopping guides?','Open the guides page to review budgeting, QC and shipping information.']
];
write('faq','Frequently asked questions','Answers about Superbuy shopping, source listings, QC and shipping.','<p>Review common questions before placing an order or choosing a parcel shipping method.</p>'+qa.map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join(''));
for(const [slug,title,p1,p2] of pages)write('guides/'+slug,title,p1,'<p>'+esc(p1)+'</p><p>'+esc(p2)+'</p><p><a href="/guides/">All shopping guides</a> · <a href="/coupons/">Official offers and calculator</a> · <a href="/catalog/">Browse listings</a></p>');
const slugs=['','catalog','categories','coupons','guides','faq',...pages.map(([s])=>'guides/'+s)];fs.writeFileSync(path.join(out,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+slugs.map(s=>'<url><loc>'+domain+'/'+(s?s+'/':'')+'</loc></url>').join('')+'</urlset>');
console.log('Built',slugs.length,'pages');
