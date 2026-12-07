const help = 'https://mgt.orientdig.com/help-center/';
const shopping = help + 'shopping-assistant-guidance/';
const inspection = help + 'the-inspection-scope-of-the-shopping-agent-service/';
const services = help + 'value-added-services/';
const weight = help + 'actual-weight-and-volumetric-weight/';
const returns = help + 'terms-of-promised-returns-with-no-reasons/';
const tracking = help + 'how-to-check-logistics-information-after-the-package-was-sent-out/';
const catalog = 'https://www.cnfanssp.com/AllProducts/6667.html';
const competitor = 'https://orientdigwithqc.com/';
const linkGuide = 'https://spreadsheet-orientdig.com/orientdig-link-guide';
const packingGuide = 'https://ac-buyspreadsheet.net/orientdig-spreadsheet';

export const articles = [
  {
    slug:'orientdig-spreadsheet', title:'How to use the OrientDig spreadsheet', keyword:'OrientDig spreadsheet',
    intro:'Use the directory to narrow your choices, then verify the seller and variant before opening an order.',
    sections:[
      ['Start with a product type','Search for a product name such as Jersey, or open a category to compare listings from CNFansSP. If a full phrase returns little, remove the color and size first. Keep the product name and marketplace link together as you shortlist.'],
      ['Read both identifiers','Jersey-60 appears on CNFansSP at /AllProducts/6667.html. Its marketplace item ID is 7632511460. The first number locates the directory page. The second identifies the original Weidian item that OrientDig imports.'],
      ['Recheck the live option','Open the CNFansSP detail and then the seller or OrientDig item page. Compare the selected variant, price, availability and domestic delivery fee. The directory price is a reference, and the total depends on what you select and how you ship.']
    ], sources:[catalog,shopping,'https://spreadsheet-orientdig.com/orientdig-spreadsheet']
  },
  {
    slug:'weidian-link', title:'How to open a Weidian link in OrientDig', keyword:'OrientDig Weidian link',
    intro:'Start with the complete seller URL so the marketplace and item ID travel together.',
    sections:[
      ['Copy the seller address','Open the catalog detail and choose the Weidian link. In the Jersey-60 example, itemID=7632511460 identifies the listing. Keep the full address with the hostname and query string when copying it.'],
      ['Check the OrientDig result','Paste the link into the OrientDig search box. The direct product route references that same ID with shop_type=weidian. Verify the photos and selected option before adding anything to your cart.'],
      ['When the item does not load','Try the original Weidian page first. A seller page that no longer opens may require a fresh link. If the seller page works but OrientDig fails to import it, keep the full URL and share the error with OrientDig support.']
    ], sources:[catalog,shopping,linkGuide]
  },
  {
    slug:'taobao-1688', title:'Taobao and 1688 links in OrientDig', keyword:'OrientDig Taobao 1688',
    intro:'Taobao and 1688 product links are supported. Check the seller’s option and quantity before placing your order.',
    sections:[
      ['Open the original listing','Copy the Taobao or 1688 product address and paste it into OrientDig. If you searched for the item by name, compare seller details and the exact product photos before choosing one result.'],
      ['Read the quantity rules','The OrientDig guide calls out minimum order quantities on 1688. Verify whether the price shown corresponds to your requested quantity and whether a minimum applies to the exact variant you want. Save the variant label with your order notes.'],
      ['Compare the amount due','Look at the checkout total for the chosen color, size and quantity, including local delivery. Overseas shipping is a later stage. If the option or quantity differs from the page you copied, resolve it before paying.']
    ], sources:[shopping,linkGuide]
  },
  {
    slug:'qc-photos', title:'How to check OrientDig QC photos', keyword:'OrientDig QC photos',
    intro:'Inspect warehouse photos for your own order before the item joins an international parcel.',
    sections:[
      ['Match the photo to the order','Check the order line, color, size label and count. A seller gallery illustrates a listing. Warehouse images are your evidence for the actual item received, so keep the two sets of photos separate while reviewing.'],
      ['Check the views you need','Look at visible seams, closures, print placement or hardware depending on the item. If a necessary detail is missing, ask for a specific angle or measurement. OrientDig lists additional detailed photos as a value-added service.'],
      ['Act while the item is in storage','Save the relevant photo and point out the exact discrepancy in the order. Check return eligibility and contact support before packing. Appearance inspection can help spot a mismatch, but you may need additional evidence for measurements or hidden defects.']
    ], sources:[inspection,services,competitor]
  },
  {
    slug:'shipping-estimate', title:'How to estimate OrientDig shipping', keyword:'OrientDig shipping estimate',
    intro:'Compare routes for the same destination and package assumptions, then recheck the quote after packing.',
    sections:[
      ['Split the total into stages','At checkout, record the item amount and any Chinese domestic shipping. Add optional warehouse services and international freight separately. This makes it possible to compare two parcels without confusing seller charges with shipping charges.'],
      ['Measure the package you plan to send','Use the packed weight and outer dimensions if available. If you only have the item weight, leave room for packaging and treat the result as provisional. Compare routes against the same package dimensions.'],
      ['Recheck after packing','OrientDig says the warehouse weighs and measures the packed parcel. Compare the final eligible route and billed weight with your initial estimate before payment. A quote for a different country, package size or shipping line can change the result.']
    ], sources:[shopping,weight,packingGuide]
  },
  {
    slug:'rehearsal-packing', title:'When to request OrientDig rehearsal packing', keyword:'OrientDig rehearsal packing',
    intro:'Rehearsal packing helps when actual packed weight can change your parcel decision.',
    sections:[
      ['Decide what you are comparing','Use it when you are evaluating a bulky item, several warehouse orders together or the effect of retaining protective packaging. Decide which items belong in the parcel before you ask for the service.'],
      ['Specify packaging requirements','Tell the warehouse what needs to remain protected and which optional packaging changes you are evaluating. OrientDig lists rehearsal packing as a way to request actual parcel weight before submitting a parcel order.'],
      ['Review the proposed route','Use the new measurements to compare eligible shipping lines. Check whether the route bills by volume, actual weight or its own rules. If you change the parcel contents after the rehearsal, allow for the quote to change.']
    ], sources:[services,weight,packingGuide]
  },
  {
    slug:'volumetric-weight', title:'OrientDig volumetric weight explained', keyword:'OrientDig volumetric weight',
    intro:'A light parcel can still cost more to send when its outer dimensions make it bulky.',
    sections:[
      ['Record both measurements','Actual weight comes from the scale. Volumetric weight is a size-based figure that uses the parcel’s outer length, width and height and the route’s divisor. Compare the two using the packed box, including protective material.'],
      ['Use the line’s actual rules','Apply the divisor, units, rounding and billed-weight method shown for the selected route. Avoid reusing a divisor from another carrier or country. Confirm which figure determines the final charge for this specific parcel.'],
      ['Compare packaging with protection in mind','An oversized box may drive up the size-based figure. If you consider repacking, check whether the product needs rigid protection and whether removing packaging affects return eligibility. Recheck the quote once the package is measured again.']
    ], sources:[weight,services,returns]
  },
  {
    slug:'returns-exchanges', title:'OrientDig returns and exchanges before shipping', keyword:'OrientDig returns and exchanges',
    intro:'Review the item and open any dispute while the parcel is still under warehouse control.',
    sections:[
      ['Find the exact order line','Open the order in OrientDig and compare the selected size, color and quantity with the warehouse photos. Save any photo that shows the discrepancy and include the seller listing when describing the issue.'],
      ['Read the seller and platform conditions','Check the deadline displayed for the order, possible domestic return costs and any category exclusions. The policy includes exceptions such as custom products. If you plan to remove tags or packaging, check eligibility first.'],
      ['Wait for the order decision','Submit the request through OrientDig and keep the item out of the outbound parcel while it is being handled. A warehouse return and an issue reported after overseas delivery have different steps, so follow the status of the specific request.']
    ], sources:[returns, help+'what-do-i-do-if-there-is-something-wrong-after-i-received/']
  },
  {
    slug:'parcel-tracking', title:'How to track an OrientDig parcel', keyword:'OrientDig parcel tracking',
    intro:'Start with the parcel record and distinguish seller-to-warehouse delivery from international shipping.',
    sections:[
      ['Open the parcel record','After dispatch, sign in and open User Center, then Parcel and Tracking Details. Copy the carrier and tracking number from that entry. An item reaching the warehouse is a different event from an international parcel leaving it.'],
      ['Look for the latest confirmed scan','Compare the parcel record with the carrier’s site or 17TRACK. During handoffs between carriers, updates can lag. Note the date and location of the last scan before drawing conclusions from a status label.'],
      ['Escalate a specific issue','If tracking reports a failed delivery or return, save the tracking number, latest scan and any carrier notice. Share those details with OrientDig support so they can identify the route and parcel.']
    ], sources:[tracking,help+'status-of-the-shopping-agent-orders/']
  },
  {
    slug:'warehouse-consolidation', title:'How to combine OrientDig warehouse orders', keyword:'OrientDig warehouse consolidation',
    intro:'Choose what to ship together after each item arrives and passes your own QC review.',
    sections:[
      ['Wait for the right status','Check each order for warehouse arrival and review the inspection photos. If one order is still in transit or awaiting a return decision, keep it out of your parcel plan until its status is clear.'],
      ['Check route eligibility for the group','Use the destination and packed sizes to compare one parcel with separate parcels. A line’s constraints apply to the combined package, including its contents. Check current limits and applicable storage deadlines in your account.'],
      ['Review the final parcel list','Confirm quantities, packaging options, delivery address and route before paying. Keep the list of included order lines so you can match them to the parcel record later.']
    ], sources:[shopping,services,help+'logistics-platform-introduction/']
  }
];

export const faqs = [
  ['search','How do I search CNFansSP?','Enter a product name such as Jersey. The search opens matching results on CNFansSP. Try a shorter name if your first query returns little.'],
  ['sample-id','What is the ID for Jersey-60?','7632511460 is the Weidian item ID. The CNFansSP detail page is /AllProducts/6667.html.'],
  ['listing-vs-qc','Are catalog photos the same as warehouse QC photos?','Catalog images come from CNFansSP. To see the inspection evidence for the item in your order, check its warehouse photos in OrientDig.'],
  ['directory','What does the spreadsheet show?','It shows CNFansSP listings, categories and reference prices. Open a product detail to see the original seller link.'],
  ['categories','Where do category links go?','Each category opens its corresponding CNFansSP listing page.'],
  ['register','Where do I register?','Use Register in the header to open the OrientDig registration page.'],
  ['buy','Where do I pay for an item?','After checking the CNFansSP listing, open the OrientDig purchase page and review the selected variant before checkout.'],
  ['supported','Which seller links can I paste into OrientDig?','Its shopping guide lists Weidian, Taobao, Tmall and 1688. Use the complete seller URL.'],
  ['broken-link','What if an item link fails?','Check the original seller listing first. If it still opens, copy the full link and report the import error to OrientDig support.'],
  ['1688','What should I check on 1688?','Check the minimum order quantity and price for your exact variant and quantity.'],
  ['diy','What is a DIY order?','OrientDig offers a manual order workflow for some links the normal import does not support. Check the requirements with OrientDig.'],
  ['currency','How should I read the catalog price?','The displayed CNY amount is a reference from CNFansSP. Check the live option price and local freight at checkout.'],
  ['fees','Is international freight included?','OrientDig describes international parcel shipping as a later step. Check the estimate for your destination and parcel.'],
  ['warehouse','When do warehouse photos appear?','OrientDig takes inspection photos after the product reaches its warehouse. Check the individual order.'],
  ['extra-photo','Can I ask for more QC photos?','OrientDig lists additional detailed photos as a value-added service. Specify the exact angle or measurement you need.'],
  ['rehearsal','What is rehearsal packing?','It lets you request the actual parcel weight before submitting the parcel order. Check the available options in your account.'],
  ['weight','What is volumetric weight?','It is a size-based billing figure. Calculate it from the packed parcel’s outer dimensions using the chosen line’s rules.'],
  ['combine','Can I ship orders together?','Review the warehouse items and eligible routes first. Use the parcel submission workflow to select the orders you plan to send together.'],
  ['restrictions','Where do I check shipping restrictions?','Check the route restrictions for the destination and item type before paying for the parcel. OrientDig lists sending limitations in its help center.'],
  ['return','What if the wrong size arrives?','Save the order and warehouse photos, then ask OrientDig about return or exchange eligibility before shipping the item abroad.'],
  ['tracking','Where do I find tracking?','After dispatch, open User Center, Parcel, then Tracking Details in OrientDig.'],
  ['tracking-delay','Why can tracking pause between scans?','International parcels can change carriers or transit points. Compare the last confirmed scan with the carrier’s current tracking record.']
];
export const faqSources = [catalog, shopping, inspection, services, weight, returns, tracking];
