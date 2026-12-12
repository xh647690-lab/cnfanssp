import { catalogUrl, sampleUrl, registration, buyUrl } from './settings.mjs';

export const references = {
  cnfanssp: ['CNFansSP', catalogUrl],
  jersey: ['CNFansSP · Jersey-60', sampleUrl],
  weidian: ['Weidian · 7632511460', 'https://weidian.com/item.html?itemID=7632511460'],
  buy: ['BBDBuy · 7632511460', buyUrl('7632511460')],
  register: ['BBDBuy · Register', registration],
  beginner: ['BBDBuy · Beginner guide', 'https://www.bbdbuy.com/help?article=beginner-guide&cat=daigou-guide'],
  support: ['BBDBuy · Contact', 'https://www.bbdbuy.com/help?article=contact&cat=other'],
  estimator: ['BBDBuy · Shipping estimator', 'https://www.bbdbuyeu.com/estimation'],
  diy: ['BBDBuy · Custom order', 'https://www.bbdbuyeu.com/diy'],
  policy: ['BBDBuy · Return and refund policy', 'https://www.bbdbuy.com/help?article=return-refund&cat=daigou-guide'],
  storage: ['BBDBuy · Storage policy', 'https://www.bbdbuy.com/help?article=storage-period&cat=after-sale'],
  fees: ['BBDBuy · Service fees', 'https://www.bbdbuy.com/help?article=service-fee&cat=daigou-guide'],
  restrictions: ['BBDBuy · Shipping restrictions', 'https://www.bbdbuy.com/help?article=restrictions&cat=delivery'],
  app: ['BBDBuy · App', 'https://www.bbdbuy.com/app'],
  discovery: ['Repsheet · BBDBuy spreadsheet', 'https://repsheet.net/spreadsheet/bbdbuy'],
  workflow: ['BBDBuye · Ordering walkthrough', 'https://bbdbuye.com/en/how-to-order-bbdbuy'],
  links: ['ImgQC · Agent link converter', 'https://www.imgqc.com/link-converter'],
  inspection: ['BBDBuy Spreadsheet · QC & Storage', 'https://bbdbuy.net/qc/'],
  shipping: ['BBDBuy Spreadsheet · Shipping', 'https://bbdbuy.net/shipping/'],
  tools: ['BBDBuy Spreadsheet · Tools', 'https://bbdbuy.net/tools/'],
};

export const faqGroups = [
  ['catalog', 'Catalog and links'],
  ['orders', 'Accounts and orders'],
  ['warehouse', 'Inspection and storage'],
  ['shipping', 'Shipping and support'],
];

export const faqs = [
  ['shipment-stall','shipping','What if parcel tracking stops updating?','Open the international parcel record and save the last scan, its date and the carrier. If it stays past the delivery window or shows an exception, contact BBDBuy from the parcel record.','support'],
  ['qc-mismatch','warehouse','What if QC shows the wrong size or color?','Compare the warehouse size tag and photos with the ordered option. Keep the item in the warehouse while you ask about a return, exchange or additional photos.','policy'],
  ['seller-link','catalog','Which ID should I use for Jersey-60?','Use Weidian item ID 7632511460 when checking the seller listing. CNFansSP uses 6667 for its catalog detail page.','jersey'],
  ['spreadsheet','catalog','What is the BBDBuy spreadsheet?','It is a catalog for finding and checking listings. Here, product names, prices and photos come from CNFansSP. BBDBuy handles the separate ordering process.','cnfanssp'],
  ['search','catalog','How do I find an item from the catalog?','Enter the item name or a short keyword, such as Jersey, in the search box. The keyword is sent to CNFansSP to display the matching results.','cnfanssp'],
  ['categories','catalog','Where do category and product links go?','A category opens its collection on CNFansSP. A product card opens the corresponding CNFansSP detail page, where you can check its source link.','cnfanssp'],
  ['catalog-price','catalog','Does the catalog price include shipping?','The displayed price is the CNFansSP reference price. Check the price of your selected variant, domestic shipping and the later parcel quote in BBDBuy.','fees'],
  ['register','orders','Where can I create an account?','Use the official BBDBuy registration link. You can browse this catalog before creating a BBDBuy account.','register'],
  ['login','orders','Why does the buy link open a login page?','BBDBuy may require sign-in before viewing a product. After signing in, reopen the purchase link or paste the original seller link into its search.','buy'],
  ['import','orders','How do I open a Weidian link in BBDBuy?','Copy the complete product URL from Weidian, paste it into BBDBuy and compare the imported item, seller and option with the original page.','beginner'],
  ['manual','orders','What if BBDBuy cannot import an item?','First check that the original seller page still opens. If an eligible listing cannot import, look for BBDBuy’s manual order form and supply the listing and option details.','diy'],
  ['variants','orders','How do I check the size before paying?','Compare the listing’s measurements and units with a similar item you already own. Save the option label, color and quantity you choose.','beginner'],
  ['payment-stages','orders','When are the item and shipping paid for?','The first payment is for the item order and any listed domestic costs. International shipping is quoted when you submit a parcel after warehouse intake.','beginner'],
  ['qc','warehouse','What are QC photos?','QC photos show an item received at the warehouse. Use the inspection images attached to your own order to check its label, visible condition and contents.','inspection'],
  ['extra-qc','warehouse','Can I ask for measurements or another photo?','Ask BBDBuy about available inspection options. Name the angle or exact measurement needed, and confirm any fee before requesting it.','inspection'],
  ['historical-qc','warehouse','Do photos from an older order verify mine?','Historical QC can show what another buyer received. Match the seller, listing and option, then use the pictures from your own order to judge your unit.','inspection'],
  ['storage','warehouse','Where do I find my storage deadline?','Check the current warehouse status and deadline for each order in BBDBuy. If you are waiting for other items, plan around the earliest deadline.','storage'],
  ['parcel','shipping','Can I ship several orders together?','In the warehouse, select eligible stored items and compare the combined parcel quote with separate shipments. Check dimensions, restrictions and packing options.','shipping'],
  ['estimate','shipping','What inputs does the shipping estimator need?','Have the destination and packed weight ready. Add packed dimensions and any requested details about the items before comparing routes.','estimator'],
  ['billing-weight','shipping','Why is the chargeable weight higher than the scale weight?','Some routes also bill by parcel dimensions. Check the route’s billing rule against the final packed measurements and actual weight.','shipping'],
  ['restricted-items','shipping','Where can I check restrictions before shipping?','Read BBDBuy’s current restrictions and compare routes for your destination and parcel contents. Confirm eligibility before paying, especially for batteries or liquids.','restrictions'],
  ['tracking','shipping','Which tracking number should I use?','Use the seller shipment for updates to the China warehouse. Once BBDBuy dispatches an international parcel, use the tracking number in that parcel record.','app'],
  ['return','warehouse','How do I request a return before shipping?','Open the relevant order, check its current return options and deadline, and attach the relevant inspection photos to your inquiry. Ask who pays domestic return postage.','policy'],
  ['damage','shipping','What should I save if a parcel arrives damaged?','Keep the packaging and label. Photograph the box, contents and affected item, then contact support through the parcel record with the tracking reference.','support'],
];

export const articles = [
  {
    slug:'track-bbdbuy-parcel', title:'BBDBuy tracking: which number to use at each stage',
    summary:'Find the right order or parcel record and report a tracking exception with the details support needs.',
    sections:[
      ['Follow the seller shipment first','Before the item reaches the warehouse, read the timeline on the individual order. “Shipped” can refer to the seller’s domestic leg. A carrier delivery scan can appear before warehouse processing, so check the account again for intake and the inspection record.'],
      ['Switch to the international parcel record','After dispatch, open the parcel record and copy its tracking number along with the carrier name. A single parcel can contain several seller orders, so searching a seller’s domestic number will not show the international delivery. If the account lists a destination carrier, match the handoff by parcel number.'],
      ['Report a delay with a precise timeline','Save the last scan, its date, and any address or delivery exception. Compare the timeline with the delivery estimate for that specific route. If you need help, send support the parcel reference, tracking number and last scan in one message.'],
      ["Read two similar status updates","If the seller shipment says “Delivered” and the international parcel still has no tracking number, use the warehouse order’s intake status to decide what to check. If Package Details already shows an international tracking number and an exception, report it from the parcel record instead."]
    ],
    refs:['app','shipping','support'],
  },
  {
    slug:'bbdbuy-qc-photos', title:'BBDBuy QC photos: inspect the item before shipping',
    summary:'Use a practical warehouse photo check for labels, measurements, visible defects and completeness.',
    sections:[
      ['Match the photo set to the order','Open the inspection record for your own item. Compare its order reference, selected color and size with the confirmation you saved. Seller galleries and photos from previous orders can help explain what to look for, while your own QC set shows the unit the warehouse received.'],
      ['Work from the label to the details','For clothing, compare the size tag, seams and visible marks. If the fit depends on a measurement, identify the exact starting and ending points before asking for a photo with a ruler. For sets, confirm each included piece is visible. Color can shift with lighting, so ask for another angle when the shade matters.'],
      ['Resolve discrepancies while it is still stored','Save the photo that shows the issue and name the option you ordered. Contact BBDBuy through the order before submitting the parcel. Check the available return or exchange action and deadline for that seller and item.'],
      ["Make a specific photo request","For a jersey ordered in size L, ask for the size tag and a flat chest measurement from armpit to armpit in centimeters. Include the order reference and the seller chart value you are comparing against. A clear request lets support identify the exact picture you need."]
    ],
    refs:['beginner','inspection','policy'],
  },
  {
    slug:'bbdbuy-shipping-calculator', title:'BBDBuy shipping calculator: compare quotes on equal terms',
    summary:'Use destination, packed measurements and route restrictions to compare international shipping estimates.',
    sections:[
      ['Get the inputs right','Enter the same destination, packed weight and parcel dimensions for every route you compare. If you only know the product weight, write down which values are estimates. An item’s listed weight usually excludes the outer carton and any added protection.'],
      ['Compare charges and restrictions together','Check route eligibility, any billing increments and what is included in the displayed price. A smaller estimate may reflect a different packing option or a route that does not accept the parcel contents. If dimensional weight applies, compare the actual and billed weight using the rule for that route.'],
      ['Check the final parcel quote','After packing, compare the verified size and weight with your estimate. If the final total changes, review which input changed and whether the service breakdown includes optional handling or insurance. The current parcel quote is the amount to review before paying.'],
      ["Work through a dimensional-weight example","A 40 × 30 × 20 cm carton weighs 4 kg by volume if that route uses a divisor of 6000. With a scale weight of 2.5 kg, a route that bills the higher figure would start from 4 kg before any rounding. Use the divisor and rounding policy shown for the actual route."]
    ],
    refs:['estimator','shipping','restrictions'],
  },
  {
    slug:'use-bbdbuy-spreadsheet', title:'BBDBuy spreadsheet: find the original seller listing',
    summary:'Search the catalog, check the CNFansSP detail page and keep a clear record of the listing you picked.',
    sections:[
      ['Search by product type','Start with a short catalog term such as Jersey, then open the closest result. For a broader search, choose a category and compare the visible product names and prices. Open the detail to check the marketplace and seller URL before saving an item.'],
      ['Keep the two identifiers straight','For Jersey-60, CNFansSP uses detail page 6667, and the Weidian address contains itemID=7632511460. Save the marketplace URL alongside the directory page. The seller URL gives BBDBuy the marketplace and item number it needs to look up the listing.'],
      ['Record the option while it is visible','Compare the seller name, size chart, color and quantity before opening the order. Put the exact option label in your shortlist. If the seller updates the listing later, your record makes it easier to spot a changed price or variant before paying.'],
      ["Keep a shortlist you can compare later","For each candidate, save its CNFansSP URL, seller URL, chosen size and color, and the date you checked the price. If two results have similar names, use the seller item ID to keep them separate. Reopen the seller link before paying to confirm the option is still available."]
    ],
    refs:['cnfanssp','jersey','weidian','discovery'],
  },
  {
    slug:'how-to-order-on-bbdbuy', title:'How to order on BBDBuy from seller link to parcel',
    summary:'Walk through importing a listing, checking the item order and submitting an international parcel.',
    sections:[
      ['Start with a confirmed seller link','Create or sign in to your BBDBuy account, then paste the full marketplace link. Check that the imported seller listing, main photo and product options match the original. If a supported product does not import, check the original page and see whether the manual order form is available.'],
      ['Review the first payment','Compare the selected size, color and quantity to the seller record. Review the item price and any charges for shipping to the warehouse. Keep the order reference and follow the seller’s domestic progress until the item is warehoused.'],
      ['Inspect and create the parcel','Open the received item to check the warehouse photos. Resolve any mismatch before packing. Select eligible items, enter your delivery details and compare available routes. Once dispatched, follow the international tracking number attached to the parcel.'],
      ["Use the confirmation to resolve an option mismatch","If the seller offers two blues, save the option text and a reference image when ordering. Compare both when the warehouse photos arrive. If they differ, provide both references to support while the parcel is still unsubmitted. That gives support the precise option to check with the seller."]
    ],
    refs:['register','beginner','diy','workflow'],
  },
  {
    slug:'bbdbuy-weidian-link', title:'BBDBuy Weidian link converter: preserve the item ID',
    summary:'Use the full Weidian address, verify the matching BBDBuy link and recover if import fails.',
    sections:[
      ['Copy the complete listing URL','Open the seller’s original Weidian page and use the URL that contains itemID. Short links may hide this number until opened. Keep the original URL in your notes because it identifies the marketplace and makes it easier to check both links.'],
      ['Verify the same item on BBDBuy','The Weidian sample 7632511460 uses the BBDBuy path /goods/WEIDIAN/7632511460. Signed-out visitors may see a login page. After signing in, reopen the item and compare seller, photos and available options with Weidian before ordering.'],
      ['Recover from a link that fails','First see whether the Weidian listing still opens. If it does, paste the full seller URL into BBDBuy. If the seller has replaced the item, confirm the new ID and variant before saving a new link. For an eligible listing that still will not import, check the manual order form.'],
      ["Read the addresses side by side","The seller URL contains itemID=7632511460 and the BBDBuy address contains WEIDIAN followed by 7632511460. The marketplace label matters because item numbers are interpreted within the source marketplace. If the BBDBuy page shows a different seller or listing, return to the full original link."]
    ],
    refs:['weidian','buy','diy','links'],
  },
  {
    slug:'bbdbuy-fees-and-deposit', title:'BBDBuy fees: separate order costs from the parcel deposit',
    summary:'Read the item and parcel breakdowns as two separate quotes, then reconcile any difference.',
    sections:[
      ['Record what the item order includes','Write down the chosen variant price, seller’s domestic shipping and any service fee shown for the order. A catalog price can differ from what you see after choosing a variant. Compare the two listings only after selecting the same size, color and quantity.'],
      ['Read the parcel charges individually','When building the parcel, compare freight, packing and any optional handling or insurance. Use the live quote. Select the same services in each route comparison so a cheaper rate does not simply reflect fewer extras.'],
      ['Recheck after packing','A shipping deposit can differ from the final measured charge. Save the initial breakdown and compare it with the final amount after the warehouse measures the parcel. Look at the weight, dimensions and selected services before asking support about an adjustment.'],
      ["Keep a simple item and parcel ledger","For example, an item priced at ¥99 with ¥8 in domestic postage would total ¥107 at the item stage if there were no other charges. Add the international parcel quote separately when available. These illustrative numbers show how to read the two breakdowns."]
    ],
    refs:['fees','beginner','shipping'],
  },
  {
    slug:'bbdbuy-warehouse-storage', title:'BBDBuy warehouse storage: track your earliest deadline',
    summary:'Plan parcel submission around the dates on each stored item and check extension options in time.',
    sections:[
      ['Start with item-level dates','Create a short list showing each order number, warehouse status and displayed storage deadline. A seller delivery scan is separate from the warehouse status. Check the current BBDBuy storage policy and use the deadline recorded for each stored item.'],
      ['Plan around the order arriving last','If you are waiting to consolidate, compare the likely arrival of the last item with the earliest existing deadline. Also allow time to review inspection photos or to resolve an incorrect item. Decide which items you can ship separately if the last order slips.'],
      ['Confirm any extension early','Check the available extension action, the new deadline and any fee before relying on it. If the account does not show the option you need, ask support through the affected order and record their answer with the item reference.'],
      ["Use the shortest remaining window","BBDBuy’s beginner guide describes up to 90 days of free storage from Warehoused. If one item has eight days left and another seller expects to dispatch in seven days, that leaves little time for delivery and inspection. Compare a split parcel with the extension available in your account."]
    ],
    refs:['storage','inspection','support'],
  },
  {
    slug:'consolidate-bbdbuy-parcels', title:'BBDBuy parcel consolidation: one box or separate shipments?',
    summary:'Compare packed dimensions, route rules and protection before deciding how to combine orders.',
    sections:[
      ['Build two comparable scenarios','In the warehouse, list the items you can combine and note which ones have special handling or route restrictions. Compare a single parcel with a realistic split using the same destination and packing choices. Use packed dimensions where available.'],
      ['Check when volume changes the quote','Combining smaller items can reduce duplicate cartons, but a large retail box can push the billed weight up. Compare the route’s dimensional rule with the actual packed weight. Keep protective packaging for items that need it, then compare the adjusted quote.'],
      ['Review eligibility and timing','Check that the route accepts all selected items and that no item is waiting on a quality or return decision. Compare the earliest storage deadline before waiting to add another item. Submit only when the packing choices and the current quote match your plan.'],
      ["Test a packaging change before deciding","If a retail shoe box makes the combined parcel taller, compare the quote with and without the box while keeping protection for the shoes in both scenarios. If the route still bills the same increment, removing the box may offer little savings. Compare the packed quote with a realistic two-parcel option."]
    ],
    refs:['estimator','shipping','restrictions','storage'],
  },
  {
    slug:'bbdbuy-returns-and-refunds', title:'BBDBuy returns and refunds: act while the item is stored',
    summary:'Find the applicable action, collect evidence and confirm the deadline and return cost before approving a parcel.',
    sections:[
      ['Read the order status and policy','Open the relevant order in BBDBuy and check which actions are available. When the item is still in the warehouse, check the deadline and seller conditions shown for that item. An international parcel already dispatched may follow a different support process.'],
      ['Send details that can identify the mismatch','Write down the order reference, the expected variant, and what the inspection photo shows. Attach the size label, defect or missing accessory photograph that best demonstrates the issue. Ask whether a return or exchange is available and what domestic postage would cost.'],
      ['Follow the request through to closure','Keep the order separate from your parcel while the request is open. Track the return status and check the refund amount in your account after it is processed. For damage after delivery, save the shipping label and packaging and contact support through the parcel record.'],
      ["Treat the return window as a separate deadline","The published BBDBuy policy describes a 120-hour window from Warehoused to apply, subject to seller and item conditions. Check the action shown on your order promptly. When support confirms the available remedy, ask for the return freight, possible service charge, and expected refund path."]
    ],
    refs:['policy','support','inspection'],
  },
];

export const interfaceCopy = {
  home: 'Home',
  faq: 'FAQ',
  guides: 'Guides',
  faqHeading: 'BBDBuy frequently asked questions',
  faqIntro: 'Find answers about seller links, orders, inspection, storage, and shipping.',
  guidesHeading: 'BBDBuy shopping guides',
  guidesIntro: 'Practical guides for finding a listing, placing an order, inspecting items, and comparing parcel quotes.',
  latestFaq: 'Latest questions',
  latestGuides: 'Latest guides',
  allFaq: 'View all questions',
  allGuides: 'View all guides',
  catalogHeading: 'BBDBuy spreadsheet',
  catalogIntro: 'Browse recent listings or search the full CNFansSP catalog.',
  categoriesIntro: 'Open a category to view its products on CNFansSP.',
  registerHeading: 'Register on BBDBuy',
  registerIntro: 'Create your account on BBDBuy to place orders and manage warehouse items and parcels.',
  continueRegistration: 'Open official registration',
  sources: 'Sources',
  guideBack: 'All guides',
  relatedQuestions: 'Related questions',
  skip: 'Skip to content',
  supportLink: 'Official BBDBuy help',
  catalog: 'Catalog',
  language: 'Language',
};

