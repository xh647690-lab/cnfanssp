const cn = 'https://www.cnfanssp.com';
const bbd = 'https://www.bbdbuy.com';
const sample = ['CNFansSP · Jersey-60', cn + '/AllProducts/6667.html'];
const catalog = ['CNFansSP · All Products', cn + '/AllProducts/'];
const help = ['BBDBuy Help Center', bbd + '/help'];
const signup = ['BBDBuy registration', bbd + '/register'];
const seller = ['Weidian · Jersey-60', 'https://weidian.com/item.html?itemID=7632511460'];
const spread = ['BBDSpread · How to Buy', 'https://www.bbdspread.com/how-to-buy'];
const toolbox = ['BBDBuy Spreadsheet · Tools', 'https://bbdbuy.net/tools/'];
const qc = ['QCItems · BBDBuy QC Finder', 'https://qc-items.com/qc-finder/bbdbuy/'];
const journey = ['BBDBuy Spreadsheet · Order Journey', 'https://bbdbuy.spreadsheet.tv/journey'];
const converter = ['ImgQC · Agent Link Converter', 'https://www.imgqc.com/link-converter'];
const search = ['Kakobuy Picklist · Catalog categories and search', 'https://kakobuypicklist.com/'];

export const faqGroups = [
  ['finding','Finding products',[
    ['source','Where do the product listings come from?','CNFansSP supplies the product names, category links, photos and displayed prices. Open the CNFansSP detail to check the listing and find its seller link.'],
    ['search','How do I search the main catalog?','Type a product name or an item type in the search box. The site opens CNFansSP’s own search results with your query. Browse a category if the title you expected does not appear.'],
    ['item-id','What does item ID 7632511460 identify?','It identifies Jersey-60 in Weidian. The same record appears at /AllProducts/6667.html on CNFansSP, which uses its own page number. Keep the original Weidian address for the BBDBuy importer.'],
    ['categories','Where do category buttons go?','Each category button opens the corresponding CNFansSP catalog page. If a listing appears under an unexpected category, try a name search in the main catalog.'],
    ['prices','Which price should I use for my budget?','Use the catalog amount when comparing listings. Use the amount shown for the selected seller option and any separate delivery charges when estimating your order.'],
    ['photo','Is the product photo a quality-control photo?','The catalog photo is a listing image from CNFansSP. Warehouse QC photos concern a particular item received for inspection. Look for your order’s QC photos in BBDBuy.'],
  ]],
  ['ordering','Registration and ordering',[
    ['register','Where do I register for BBDBuy?','Open the Register button in the header. It takes you to the registration page on bbdbuy.com.'],
    ['login','Why does the Buy button open a login page?','The Jersey-60 BBDBuy link opened the sign-in page in an unsigned-in browser. After signing in, reopen the direct link or paste the original Weidian URL into the BBDBuy search field.'],
    ['seller','Where is the original seller link?','Open the CNFansSP product detail and look for the marketplace link next to Buy Link. The Jersey-60 detail links to the original Weidian listing.'],
    ['variant','What should I check before adding an item?','Compare the seller, variant, measurements, quantity and price shown for that exact selection. Save the full seller URL and any seller size chart you used.'],
    ['broken-link','What if the import fails?','Open the seller URL first. If the listing still works, copy the complete URL and try it in BBDBuy search. Ask support about that seller URL if the import still fails.'],
    ['cart','How can I avoid confusing different items in my cart?','Keep a record of the marketplace, seller item ID, option and quantity. Review each cart line against that record before submitting the order.'],
  ]],
  ['quality','Warehouse and QC',[
    ['start-qc','When should I look for QC photos?','Check the BBDBuy order once the warehouse has received and inspected your item. Look at its order status and photo panel to see what is ready for review.'],
    ['compare-qc','What should I look for in my QC photos?','Check that the color, label, size and visible details match the ordered option. Look at any measurements provided and compare equivalent points on the size chart.'],
    ['matching','Can I use other buyers’ QC photos to compare?','Historical photos can help you identify details to inspect. Check the marketplace ID, variant and date before comparing, and review your own warehouse photos once available.'],
    ['more-photos','What if one detail is hidden in the QC photos?','Use the order’s support options to ask about that exact area. Describe the label, seam or measurement you need and include the order line so the warehouse can identify it.'],
    ['return','What if the warehouse received the wrong option?','Keep the QC photo and the selected option together. Check the return or exchange options in that order before sending the item onward. Follow the terms shown for that order.'],
    ['warehouse','Where can I check whether an item is ready to send?','Open the item in your BBDBuy order or warehouse. Confirm that it appears eligible for parcel submission and check whether any inspection or support request is pending.'],
  ]],
  ['delivery','Parcels and delivery',[
    ['estimate','How do I estimate international shipping?','Use BBDBuy’s estimation tool with the destination and the parcel figures the form requests. Refresh the estimate after packing if the dimensions or weight change.'],
    ['weight','Why might measured weight and chargeable weight differ?','Some routes also use package dimensions to calculate a billable weight. Compare the formula and units shown for the route with your packed weight and dimensions.'],
    ['consolidation','What should I check before combining items?','Make sure every item is available to submit. Compare the packed dimensions, route restrictions and quoted charges for one parcel and for separate parcels.'],
    ['shipping-part','When do I review international shipping options?','Review the routes and parcel requirements when the warehouse items are ready. Confirm destination, item restrictions, chargeable weight and available tracking before paying.'],
    ['track','Where do I find parcel tracking?','Use the tracking number and carrier listed for the submitted BBDBuy parcel. Keep the parcel ID handy in case carrier tracking and warehouse status differ.'],
    ['status','What if the tracking page has not updated?','Compare the last carrier event with the parcel status in BBDBuy. If you need to contact support, include the parcel ID, tracking number, carrier and last event date.'],
  ]]
];

export const guides = [
  {
    slug:'bbdbuy-spreadsheet', keyword:'BBDBuy spreadsheet', title:'How to use a BBDBuy spreadsheet to find the right listing',
    intro:'Build a shortlist from CNFansSP, then open a verified seller listing before placing a BBDBuy order. Here is what to keep with each saved item so you can find the same listing again.',
    sources:[catalog,sample,search],
    sections:[
      ['Start with a category, then narrow the search','Pick the closest CNFansSP category to see how titles are written. Search for a short noun first, such as jersey, then add the style or model if those words appear in the titles. A seller-facing catalog may use brief titles, so a long branded query can miss an otherwise relevant card.'],
      ['Save the page and the original marketplace link','Open the detail page and save both links. Jersey-60 is /AllProducts/6667.html on CNFansSP and itemID 7632511460 on Weidian. The catalog page helps you find the research again. The marketplace link identifies what BBDBuy should import. Record the variant separately.'],
      ['Compare one like-for-like detail before ordering','Open the seller page and compare the option, stated measurements and option-level price with your shortlist. If several similar items share one gallery, use the selected option and item ID to resolve the match. Recheck the saved entry in BBDBuy before you order.']
    ]
  },
  {
    slug:'bbdbuy-weidian-link', keyword:'BBDBuy Weidian link', title:'How to open a Weidian product link in BBDBuy',
    intro:'A reliable import starts with the full Weidian seller URL. Use the marketplace and item ID together, and confirm that BBDBuy opens the intended listing.',
    sources:[sample,seller,converter,journey],
    sections:[
      ['Find the itemID in the original address','Open Jersey-60 in CNFansSP and follow the Weidian link. Its itemID is 7632511460. Copy the complete seller URL so the marketplace and item identifier stay together. A local catalog page number works only inside the catalog that assigned it.'],
      ['Try the agent link and the original seller URL','The direct BBDBuy link can lead to sign-in. If you land on the account page, sign in and reopen the link. If the item still does not appear, paste the complete Weidian URL into the BBDBuy search box. A successful import should display the expected seller listing and selectable options.'],
      ['Check which side the error comes from','Open the original Weidian page separately. If it no longer resolves to the expected item, find the seller’s replacement listing and compare the item again. If the source still works and only the import fails, give BBDBuy support the full URL and the message you saw.']
    ]
  },
  {
    slug:'bbdbuy-qc-photos', keyword:'BBDBuy QC photos', title:'How to read BBDBuy QC photos and check your variant',
    intro:'Compare the photos for your own warehouse item with the exact option on your order. Historical QC references help decide what to inspect, while the order photos show what reached the warehouse.',
    sources:[spread,qc,help],
    sections:[
      ['Save the option you actually ordered','Before comparing photos, note the order line’s color, size, quantity and any seller code. Save the seller gallery image for that option. Some listings present multiple colors or batches under a single product title, so the option label matters more than the main gallery image.'],
      ['Inspect labels, measurements and matching views','Read the size and color information first. Compare measurements at the same points shown on the size chart and check visible damage in consistently lit photos. If a seam or tag is obscured, ask for a close-up of the specific spot through the order’s support options.'],
      ['Document a difference before parcel submission','Keep the relevant QC image beside the selected option and contact support through the order. Check what exchange or return actions the order currently offers. Historical photos of another order can help explain which detail differs, while your own order record identifies the item that needs attention.']
    ]
  },
  {
    slug:'bbdbuy-how-to-order', keyword:'how to buy on BBDBuy', title:'How to order on BBDBuy, from seller link to parcel',
    intro:'Follow the order through seller selection, warehouse inspection and international shipping. Keep your seller URL and order reference available so you can check each handoff.',
    sources:[signup,spread,journey],
    sections:[
      ['Set up your account and import a listing','Open the BBDBuy registration page. Start from a seller detail reached through CNFansSP, then paste the original marketplace URL into BBDBuy. Keep the selected SKU, color, size and quantity in a separate note so you can compare them with your cart.'],
      ['Review the order and check warehouse status','Review the item and any domestic delivery shown before submitting. Follow the order as it moves toward the warehouse. When QC photos are available, compare the received item with your selected option. Use the order’s support tools if the photos show a mismatch or the status needs explanation.'],
      ['Prepare the parcel from ready warehouse items','Choose the items available to submit and review the carrier options for your destination. Check the packed dimensions, billable weight and quoted shipping in BBDBuy. Save the parcel ID and the carrier tracking number once the dispatch details appear.']
    ]
  },
  {
    slug:'bbdbuy-taobao-1688-links', keyword:'BBDBuy Taobao 1688 link converter', title:'Importing Taobao and 1688 listings into BBDBuy',
    intro:'Keep the full source URL when moving between a marketplace and an agent. The seller URL anchors your comparison when an item has several variants or appears across multiple storefronts.',
    sources:[toolbox,converter,journey],
    sections:[
      ['Start from the seller detail page','If you have a share link, open it and copy the full address of the resulting listing. Check that the seller page contains the item and the option you want. Short share links and agent URLs can obscure the underlying marketplace.'],
      ['Import once and compare the selected option','Paste the source link in BBDBuy. Verify the imported title and the chosen color, size or bundle. For listings showing multiple quantity tiers, check which tier BBDBuy displays for the quantity in your cart. Take the value shown for that option on the agent page into account when estimating your order.'],
      ['Report an import issue with useful details','If options are missing, capture the marketplace URL and the exact label of the seller option you wanted. Compare the same option on both pages. Give support those details if the importer still presents a different item, seller or quantity.']
    ]
  },
  {
    slug:'bbdbuy-shipping-calculator', keyword:'BBDBuy shipping calculator', title:'How to estimate BBDBuy shipping before submitting a parcel',
    intro:'A shipping estimate depends on the destination, route and parcel measurements. Compare estimates with the same inputs and recheck when the warehouse shows packed dimensions.',
    sources:[toolbox,journey,help],
    sections:[
      ['Prepare the destination and parcel inputs','Use the destination details requested by the estimator. Record the weight and dimensions with their units. For an early estimate, note which measurements are provisional so you can replace them once the parcel is packed.'],
      ['Compare route constraints and quoted amounts','Check which routes accept your item type and parcel dimensions. Compare price, size limits and tracking under identical parcel inputs. If one route prices by chargeable weight, compare using the weight shown by that route and keep the calculation method with the quote.'],
      ['Refresh the estimate after packing','Packing or splitting a parcel can change its length, width, height and weight. Enter the packed figures and recheck the available routes before payment. Record the final quote and any separate service or packaging lines shown by BBDBuy so you can reconcile the total.']
    ]
  },
  {
    slug:'bbdbuy-volumetric-weight', keyword:'BBDBuy volumetric weight', title:'Actual and volumetric weight when comparing BBDBuy routes',
    intro:'A parcel can weigh little on a scale and still be costly to ship when it takes up space. Read the route’s own rules and keep dimensions and weight in the units it specifies.',
    sources:[toolbox,journey,help],
    sections:[
      ['Write down the packed dimensions','Use the outside dimensions of the packaged parcel and the packed scale weight. A shoe box or bulky garment can change the volume even when its contribution to scale weight is modest. A seller’s product dimensions are useful for research, but the route works with parcel measurements.'],
      ['Read how the selected route bills weight','Check the route’s dimensional formula, divisor and units if it publishes them. Compare its computed weight and any rounding with the actual weight figure under the same conditions. Different routes can quote different chargeable weights for the same parcel.'],
      ['Compare packed options while protecting the item','If the account offers alternative packaging, compare its effect on dimensions, protection and chargeable weight. Rerun the estimator with plausible packed figures and review the final measurement before making a decision. Keep the original packing option if the item needs that protection.']
    ]
  },
  {
    slug:'bbdbuy-warehouse-consolidation', keyword:'BBDBuy warehouse parcel consolidation', title:'How to plan a consolidated BBDBuy warehouse parcel',
    intro:'A useful parcel plan starts with warehouse availability, route restrictions and the final box size. Compare one combined parcel with separate parcels using the same destination.',
    sources:[spread,journey,toolbox],
    sections:[
      ['Check which items are ready to submit','List the ready items and note open QC or support questions. Verify the variant and quantity for each order line before selecting items for the parcel. Check the warehouse or account for the storage and submission terms that apply to those orders.'],
      ['Group items around the carrier’s requirements','Review the categories and dimensions the route accepts. An item that needs a specific method can affect the shipping choices for every item grouped with it. Compare a combined parcel and a separate parcel for that item, using quoted shipping and the same destination.'],
      ['Review the packed result and save the parcel reference','Check the dimensions, actual weight and chargeable weight once the parcel details are available. Confirm the address and the full item list. Save the parcel ID with the order lines it contains so you can locate the right shipment later.']
    ]
  },
  {
    slug:'bbdbuy-tracking', keyword:'BBDBuy tracking parcel', title:'How to track a BBDBuy parcel and read status updates',
    intro:'Use the parcel ID to look up warehouse information and the carrier number to look up transport events. Keep both identifiers available if you need support.',
    sources:[spread,['BBDSpread · Track Parcel','https://bbdspread.com/tracking'],help],
    sections:[
      ['Open the submitted parcel record','Find the shipment containing the relevant order lines. Record the parcel ID, carrier and tracking number exactly as displayed. If you submitted multiple parcels, match the number to the correct parcel before opening its transport history.'],
      ['Compare event dates and what each event means','Read the date and wording of the most recent carrier update. A warehouse status describes the order or dispatch workflow, while the carrier page describes a transport event. Check both records when one page has later information.'],
      ['Give support an event they can look up','If you need help, provide the parcel ID, carrier, tracking number and last dated update. Include any separate final-mile number if the carrier shows one. Ask for the clarification relevant to the last recorded stage, such as whether there is a first carrier scan.']
    ]
  },
  {
    slug:'bbdbuy-qc-returns', keyword:'BBDBuy QC return exchange', title:'What to do when BBDBuy QC shows the wrong item or variant',
    intro:'Act while the item is still listed in the warehouse. The order record, selected option and relevant photos show support exactly what you want checked.',
    sources:[spread,qc,help],
    sections:[
      ['Identify the order line and the mismatch','Compare the ordered option with the visible label, measurement or feature in the photo. Record the seller name, item URL and the order line. Describe the difference precisely, for example a different size label, and include the image showing it.'],
      ['Check the return or exchange options shown for that item','Open the account’s support or after-sales options for the relevant order. Review the current terms, any time limit shown and whether the workflow offers a return or exchange. Ask support to confirm what is possible if the seller or order status changes the available actions.'],
      ['Keep the item out of parcel submission during review','Check the status after filing the request and keep the photos and message associated with the order. Revisit the QC photos if a replacement arrives. Only include the item in a parcel when you have reviewed the option you are keeping.']
    ]
  }
];

export const faqKey = (id, part) => 'faq.' + id + '.' + part;
export const guideKey = (slug, part) => 'guide.' + slug + '.' + part;
export const latestFaq = faqGroups[0][2].slice(0,3);
export const latestGuides = guides.slice(0,3);

export function editorialCopy() {
  const entries = {};
  for (const [group,title,items] of faqGroups) {
    entries[faqKey(group,'group')] = title;
    for (const [id,question,answer] of items) {
      entries[faqKey(id,'question')] = question;
      entries[faqKey(id,'answer')] = answer;
    }
  }
  for (const guide of guides) {
    entries[guideKey(guide.slug,'title')] = guide.title;
    entries[guideKey(guide.slug,'intro')] = guide.intro;
    guide.sections.forEach(([heading,paragraph],i) => {
      entries[guideKey(guide.slug,'heading' + i)] = heading;
      entries[guideKey(guide.slug,'paragraph' + i)] = paragraph;
    });
  }
  return entries;
}
