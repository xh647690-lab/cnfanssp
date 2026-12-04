from pathlib import Path
from html import escape
import re

out = Path('dist')
home = Path('home.html').read_text()
brand = '<img src="https://cdn.rizzitgoo.com/commons/logo.png" width="132" alt="RizzitGO">'
home = home.replace('<title>', '<link rel="icon" href="https://rizzitgo.com/favicon.png"><title>',1)
home = re.sub(r'<a class="brand"[^>]*>.*?</a>', f'<a class="brand" href="/">{brand}</a>',home)
home = home.replace('href="#products"','href="/products/"').replace('href="#categories"','href="/categories/"')
home = home.replace('<select id="language"', '<a href="/faq/">FAQ</a><a href="/guides/">Guides</a><select id="language"')
home = home.replace("document.querySelector('#featured').src=catalog.products[0][1];","const featured = document.querySelector('#featured');\nif(featured) featured.src=catalog.products[0][1];")
home = home.replace("for(const [url,name]", "if(document.querySelector('#chips')) for(const [url,name]").replace("for(const [name,src", "if(document.querySelector('#grid')) for(const [name,src")
home = home.replace("translate(language.value);\n});","translate(language.value);\n syncLanguageLinks();\n});")
home = home.replace("const featured =", """function syncLanguageLinks(){
 for(const link of document.querySelectorAll('a[href^="/"]')){
  const target=new URL(link.href);
  target.searchParams.set('lang',language.value);
  link.href=target.href;
 }
}
syncLanguageLinks();
const targetQuestion = document.getElementById(location.hash.slice(1));
if(targetQuestion instanceof HTMLDetailsElement) targetQuestion.open = true;
const featured =""")
home = home.replace('<script src="catalog.js">','<script src="/catalog.js">')
home = home.replace('if(featured) featured.src=catalog.products[0][1];','if(featured) featured.src=catalog.products[0][1];')
home = home.replace('</style>', '''
.brand img{display:block;height:auto;max-width:132px}.editorial{max-width:780px}.editorial h1{font-size:clamp(32px,6vw,54px);margin:20px 0}.editorial details{border-bottom:1px solid #dae1ed;padding:10px 0}.editorial summary{cursor:pointer;font-weight:650}.editorial article{background:white;padding:22px;border-radius:14px}.editorial a,.home-editorial a{color:#2544b8}.home-editorial ul,.guide-list{padding-left:20px}.home-editorial li,.guide-list li{margin:8px 0}.home-editorial ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:12px;list-style:none;padding:0}.home-editorial li{background:white;border:1px solid #dce2eb;border-radius:12px;padding:14px;margin:0}.pages{display:flex;gap:12px;flex-wrap:wrap;margin:16px 0}.pages a{padding:4px 8px;border-radius:8px;background:white}
</style>''')
official = 'https://rizzitgo.com/how-it-work/'
competition = 'https://www.ssfinds.com/rizzitgo-spreadsheet'
catalog = 'https://www.cnfanssp.com/AllProducts/'
source = 'https://www.cnfanssp.com/AllProducts/6667.html'
guides = [
('spreadsheet','RizzitGO spreadsheet','Build a shortlist from CNFansSP','Start with a category or search for a product name. Open the CNFansSP detail and record the seller URL plus the exact size and color you want. Keep one row per variant when comparing sellers.','A spreadsheet card is a starting point. Compare the live seller page with the catalog thumbnail before importing the link, especially when a listing groups several products under one title.',competition),
('weidian','RizzitGO Weidian link','Open a Weidian item with RizzitGO','For Jersey-60, CNFansSP uses detail page 6667 and links to the Weidian item with itemID 7632511460. Copy the seller URL from the details page, then paste it into RizzitGO search if the direct link fails.','During import, compare the item photos and seller options before proceeding. If the number matches but the seller page is empty, verify the source again and check availability.',source),
('taobao','RizzitGO Taobao order','Import a Taobao or Tmall listing','Copy the item page URL from Taobao or Tmall and paste it into the official RizzitGO search box. If you received a share URL, open it first to identify the actual listing.','Compare the product title and variant images against the seller page. Confirm every translated option before putting the item in your bag.',official),
('1688','RizzitGO 1688 order','Check 1688 listing and quantity','Import the complete 1688 offer URL. On the source listing, inspect the minimum order quantity and unit for the selected variant before comparing price.','Compare the selected quantity and domestic shipping in checkout. When the offer bundles multiple items, verify what one unit includes.',official),
('qc','RizzitGO QC photos','Review warehouse QC photos','Open the item in your warehouse and match the inspection photos to your ordered variant. Start with color and visible condition, then look for size labels and any seller-specific details.','If an important part is unclear, check the available warehouse services and request a relevant photo before authorizing international shipping.',official),
('shipping','RizzitGO shipping calculator','Estimate international shipping','Enter your destination in the RizzitGO freight calculator. Use realistic parcel dimensions and weight once warehouse measurements are available. Check the route restrictions for the contents of your parcel.','Compare chargeable weight, delivery estimates and what each service includes. Recheck the quote once packing is finalized, since dimensions and available lines can change.','https://rizzitgo.com/freight-calculator'),
('warehouse','RizzitGO warehouse','Review items before creating a parcel','Follow domestic delivery through the order page. When a product arrives and clears inspection, review it in the warehouse and confirm which items are ready to ship together.','Check the storage deadline shown for each item and resolve any pending inspection or return before finalizing the parcel.',official),
('size','RizzitGO size guide','Compare seller measurements before ordering','Pull up the size chart for the exact listing and measure a similar item you already own. For a jersey, compare chest width and body length using the same units and measurement method.','Write the exact listing option beside your measurements. Where a seller chart is ambiguous, ask for clarification before placing the order.',competition),
('tracking','RizzitGO order tracking','Follow domestic orders and international parcels','Use the order page to follow the seller-to-warehouse leg. After your package ships abroad, open the parcel page and use the tracking number provided for that shipment.','Compare the latest scan and destination with the shipping route. If tracking stalls, share the parcel identifier and last scan with official support.',official),
('cost','RizzitGO buying cost','Compare product cost with parcel cost','Record the product amount and any seller-to-warehouse delivery charge for the chosen variant. When the item reaches the warehouse, use parcel measurements to estimate the international leg.','Keep optional services and any destination charges in the comparison. Review the live checkout breakdown before paying so a low listing price does not hide the overall cost.',official),
]
faq = [
('How do I search for a product?','Enter a keyword in the home search box to see matching CNFansSP results.'),
('Where do categories open?','Every category opens its matching CNFansSP product listing.'),
('Where do product cards open?','Product cards link to the corresponding CNFansSP detail page.'),
('What is the Jersey-60 product ID?','Its Weidian item ID is 7632511460. The CNFansSP detail page uses 6667.'),
('Where do I register?','Open RizzitGO via the registration button in the top navigation.'),
('How do I open a Weidian item?','Copy the original seller URL from the CNFansSP detail and paste it into RizzitGO search.'),
('Can I use a Taobao link?','Paste the full product URL into RizzitGO and check the imported listing.'),
('Can I use a Tmall link?','Copy the item page URL and confirm the variant after import.'),
('How do I check a 1688 listing?','Verify the minimum quantity and what each unit contains on the seller page.'),
('What if a direct link fails?','Open the original seller page and try importing its URL through RizzitGO search.'),
('How do I compare sizes?','Match the seller chart for the exact variant against measurements from a garment you own.'),
('How do I verify a color option?','Compare the option label and seller sample photo before adding it to your bag.'),
('What is domestic shipping?','It covers the seller-to-warehouse leg. Review it in the order breakdown.'),
('When can I review QC?','Check the warehouse record after the product arrives and the inspection is available.'),
('Which details should I check in QC photos?','Start with the selected color, condition, labels and any requested measurements.'),
('Can I request more warehouse photos?','Check the services available for that item in your RizzitGO warehouse.'),
('How do I estimate international shipping?','Use the official freight calculator with your destination and parcel measurements.'),
('Does parcel size affect the quote?','It can. Check how the selected route calculates chargeable weight.'),
('Can I combine items into one parcel?','Review ready items in the warehouse when creating a parcel, then check route restrictions.'),
('How do I track a shipped parcel?','Find its international tracking number in the RizzitGO parcel record.'),
('Where do I check a return?','Open the order in RizzitGO and confirm eligibility and deadlines before shipping it abroad.'),
('Why are product names still in seller language?','The language switch changes the site interface. Product names originate from CNFansSP.'),
]
def write(path, body, title):
    page = re.sub(r'<main>.*?</main>',lambda _: '<main>'+body+'</main>',home,flags=re.S)
    page = re.sub(r'<title>.*?</title>', '<title>'+escape(title)+'</title>',page)
    dest=out/path/'index.html'
    dest.parent.mkdir(parents=True,exist_ok=True)
    dest.write_text(page)

def shell(title, body):
    return '<div class="editorial"><h1>'+title+'</h1>'+body+'</div>'

def guide_link(row):
    return f'<li><a href="/guides/{row[0]}/">{escape(row[2])}</a></li>'

for slug, keyword, title, first, second, ref in guides:
    write('guides/'+slug,shell(escape(title),f'<article><p>{escape(first)}</p><p>{escape(second)}</p><p><a href="{ref}">Reference · {escape(keyword)}</a></p></article><p><a href="/guides/">All guides</a></p>'),title)

write('guides',shell('RizzitGO guides','<ol class="guide-list">'+''.join(map(guide_link,guides))+'</ol>'),'RizzitGO guides')
for offset in range(0,len(faq),8):
    number=offset//8+1
    items=''.join(f'<details id="q{i+1}"><summary>{escape(q)}</summary><p>{escape(a)}</p></details>' for i,(q,a) in enumerate(faq[offset:offset+8],offset))
    links=''.join(f'<a href="/faq/{str(n)+"/" if n!=1 else ""}" {"aria-current=page" if n==number else ""}>{n}</a>' for n in range(1,4))
    write('faq'+(f'/{number}' if number>1 else ''),shell('Frequently asked questions',items+f'<nav class="pages" aria-label="FAQ pages">{links}</nav><p><a href="{official}">RizzitGO official buying guide</a></p>'),'RizzitGO FAQ')
write('products','<section><h2 data-key="products">Products</h2><div class="grid" id="grid" data-limit="6"></div><p><a href="'+catalog+'" data-key="all">Browse all products on CNFansSP</a></p></section>','RizzitGO products')
write('categories','<section><h2 data-key="categories">Categories</h2><div class="chips" id="chips"></div></section>','RizzitGO categories')
cards='<section class="home-editorial"><h2><a href="/faq/">FAQ</a></h2><ul>'+''.join(f'<li><a href="/faq/#q{i+1}">{escape(faq[i][0])}</a></li>' for i in range(3))+'</ul></section><section class="home-editorial"><h2><a href="/guides/">Guides</a></h2><ul>'+''.join(map(guide_link,guides[:3]))+'</ul></section>'
home=home.replace('</main>',cards+'</main>')
for path in out.rglob('index.html'):
    text=path.read_text().replace('of catalog.products)',"of catalog.products.slice(0, Number(document.querySelector('#grid').dataset.limit) || 12))")
    path.write_text(text)
(out/'index.html').write_text(home)
