export const sources = {
  catalog: ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/'],
  sample: ['CNFansSP · Jersey-60', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  competitor: ['Kakobuy Picklist', 'https://kakobuypicklist.com/'],
  qcCompetitor: ['CNShopper With QC', 'https://cnshopperwithqc.com/'],
  order: ['CNShopper · How to order', 'https://cnshopper.com/shopping-guide/how-to-order'],
  faq: ['CNShopper · Help and FAQ', 'https://cnshopper.com/blog/faq-cnshopper-help'],
  delivery: ['CNShopper · Delivery and customs', 'https://cnshopper.com/support/delivery-and-customs'],
  tracking: ['CNShopper · Order tracking', 'https://cnshopper.com/buyer-protection/order-tracking'],
  support: ['CNShopper · Contact and after-sales', 'https://cnshopper.com/support/contact-us'],
  register: ['CNShopper · Registration', 'https://cnshopper.com/register'],
} as const;

type Source = keyof typeof sources;
type Guide = {slug:string; title:string; keyword:string; intro:string; sections:[string,string][]; refs:Source[]};
export const guides: Guide[] = [
{
slug:'cnshopper-shipping-calculator', title:'CNShopper shipping calculator: compare estimates before ordering', keyword:'CNShopper shipping calculator', intro:'Build a realistic delivered-cost estimate before paying the seller. The route shown for a sample weight can change once the warehouse measures your parcel.',
sections:[
['Start with the same inputs','Select the same destination, product type and estimated packed weight for each route. Include packaging in the estimate. If dimensions are unknown, compare a compact parcel and a bulkier one to see whether the cheapest route changes. This matters for shoes with boxes and for several bulky garments packed together.'],
['Compare the billable weight','Where the carrier uses dimensional weight, check its divisor and rounding rules. For illustration, a 40 × 30 × 25 cm carton divided by a hypothetical 6,000 divisor gives 5 kg. A 3 kg parcel in that carton could be billed at 5 kg on such a route. Confirm the actual formula and limits displayed for your route.'],
['Add the costs in two stages','Record the seller price and any China domestic delivery separately from international freight. Then add the optional parcel services shown at checkout and check how the route handles duties or taxes. Compare the warehouse quote with your estimate before paying. Save the dimensions, weight and route name so you can explain any change to support.']
],refs:['delivery','order','faq']
},{
slug:'cnshopper-qc-photos', title:'CNShopper QC photos: what to check before shipping', keyword:'CNShopper QC photos', intro:'The seller gallery helps you choose a listing. The warehouse photos attached to your order help you decide whether the actual item is ready to ship.',
sections:[
['Match the exact order','Open the order’s QC record alongside your order notes. Confirm the color, quantity and visible size label. If the listing combines different versions on one page, compare the actual option you ordered. Another buyer’s photos can help you shortlist a product, but they may show a different variant or shipment.'],
['Ask for evidence you can use','For a jersey, ask for a clear photo of the size label, front and back print, or a laid-flat measurement if the service is offered. State exactly where you want the tape placed and compare the result with a garment you already own. For a visible defect, identify the photo and location.'],
['Decide before consolidating','If something looks wrong, leave the disputed item out of the parcel and contact support with the order number and annotated photos. Check whether a return or exchange is available and whether the seller has a deadline. Photos can show visible details, while fit, authenticity and internal functionality require different evidence.']
],refs:['faq','support','qcCompetitor']
},{
slug:'cnshopper-weidian-buying-guide', title:'How to buy from Weidian with CNShopper', keyword:'CNShopper Weidian buying guide', intro:'Use the full marketplace link, check the matched item and record the selected option before submitting the order.',
sections:[
['Start from the listing','Open Jersey-60 in CNFansSP, then follow the Weidian link. The Weidian item ID is 7632511460. Keep the full link, since a numeric ID alone lacks the marketplace and the number in the CNFansSP detail path identifies the catalog page.'],
['Match the result before paying','Paste the original link into CNShopper or open the verified agent detail link. Compare the item photos, seller options and the current price. Check whether a size, color or customization request requires a note. Save the exact variant and seller URL so support can identify the order if the link changes.'],
['If the product cannot be imported','Check that the original listing still opens and that your pasted link contains the correct item ID. If CNShopper presents a manual order option, enter the seller details and options shown on the listing or ask support to verify it. Wait for the warehouse notification and check any QC photos before international shipping.']
],refs:['sample','order','faq']
},{
slug:'cnshopper-spreadsheet', title:'How to use a CNShopper spreadsheet from search to shortlist', keyword:'CNShopper spreadsheet', intro:'Use the catalog to find candidates and the seller or agent page to confirm the item you can actually order.',
sections:[
['Search by product type','Try a short category term such as jersey, then use the matching CNFansSP category for broader browsing. Open product details in separate tabs so you can compare comparable listings. On Jersey-60, the original seller link appears beside the product ID.'],
['Make a shortlist that survives price changes','Save the seller URL, marketplace, exact size or color, and the date you saw the price. Compare two listings only after checking whether they offer the same variant and quantity. The cheapest visible option may be a different configuration.'],
['Use the right photos at each step','Compare seller photos for design or features while browsing. When you have an order, use the warehouse photos associated with that order before selecting it for shipping. If a catalog link opens an unavailable listing, search the same category again and verify the seller and options on the replacement.']
],refs:['catalog','sample','competitor','order']
},{
slug:'cnshopper-taobao-1688-weidian-links', title:'CNShopper product links: Taobao, 1688 and Weidian', keyword:'CNShopper Taobao 1688 Weidian links', intro:'A product number makes sense in the context of its marketplace. Keep the seller URL when moving a listing into CNShopper.',
sections:[
['Find the original URL','Copy the product link from the marketplace, or follow the marketplace link under Buy Link on CNFansSP. If you have a shortened share link, open it to see what listing it resolves to before submitting it.'],
['Check the chosen quantity and options','Read the current variant and price in the imported page. For a quantity-based offer, confirm whether the displayed price depends on a minimum order or tier. For clothing, compare the seller’s chart with measurements from a garment that fits you.'],
['Recover an incomplete result','If the import displays no variants, return to the listing and check whether it is available for your chosen option. Save a screenshot with the relevant option and send the exact URL to support or use manual ordering where offered. Ask for confirmation before submitting payment if the offer is unclear.']
],refs:['catalog','sample','order','faq']
},{
slug:'cnshopper-warehouse-storage', title:'CNShopper warehouse storage: plan before the deadline', keyword:'CNShopper warehouse storage', intro:'Track the deadline of each stored item when combining orders from sellers with different dispatch times.',
sections:[
['Record the date per item','Use the deadline shown in your warehouse account. CNShopper’s FAQ describes free storage for a limited period, which can be up to 90 days, with policy and item differences. Two products in the same account can arrive on different days.'],
['Review orders while you wait','Check whether the slowest item has domestic tracking and review warehouse photos for the items that are ready. If one order may miss the oldest item’s deadline, compare shipping the ready items with the account’s available storage or extension options.'],
['Keep one parcel decision per group','Group items by compatibility and deadline. Check whether any item limits the shipping routes for the full parcel. If a return is in progress, handle it separately while you prepare the rest for shipment. Ask support before the earliest expiry if the account does not show an available action.']
],refs:['faq','tracking','support']
},{
slug:'cnshopper-package-consolidation', title:'CNShopper package consolidation: when to combine orders', keyword:'CNShopper package consolidation', intro:'Combining products can reduce the number of parcels. Compare total packed dimensions, item restrictions and route options before choosing.',
sections:[
['Group by warehouse status','Select items that have arrived and passed your QC review. Leave a pending return or exchange out of the group. If a category is restricted on the route you want, compare shipping it in a separate parcel using an eligible route.'],
['Choose packaging with the item in mind','Check the packaging options offered. Retaining a box may preserve protection or original packaging, while removing it can reduce volume. Avoid removing protection for fragile items merely to lower the quote. Request measurements before comparing routes where that option is available.'],
['Compare split and combined quotes','Using the same destination, compare the combined quote with the total of the separate options. Record each parcel’s route and available tracking or coverage. Review the packed quote after measuring and decide based on both cost and how the items need to be handled.']
],refs:['faq','delivery','order']
},{
slug:'cnshopper-two-step-payment', title:'CNShopper two-step payment: item cost and international freight', keyword:'CNShopper two-step payment', intro:'Plan for the initial product order and the later parcel payment. They are based on different information.',
sections:[
['Review the item payment','Check variant, quantity, unit price and any seller-to-warehouse charge shown when submitting the product order. Save the order summary. If a seller price changes before purchase, review any updated request against that summary.'],
['Review the parcel payment','After warehouse arrival and QC review, submit the eligible items for international delivery. Compare the services and routing options offered for the packed parcel. Costs can change when the dimensions or shipping route differ from the first estimate.'],
['Check your total','Keep order and parcel receipts together. A practical budget has an item subtotal, domestic shipping, international freight and any optional services or destination charges shown. If a line item is unclear, ask support whether it belongs to the item order or the international parcel.']
],refs:['order','delivery','faq']
},{
slug:'cnshopper-order-tracking', title:'CNShopper tracking: seller shipment, warehouse and international parcel', keyword:'CNShopper order tracking', intro:'Start by identifying which shipment you are tracking. The seller’s domestic parcel and your international parcel have different milestones.',
sections:[
['Seller to warehouse','Review the item order for the seller’s dispatch and domestic tracking. A delivery scan can precede warehouse intake and order matching. Save the seller’s tracking number if the order still does not reflect receipt after processing.'],
['Warehouse to destination','Once your parcel is packed and released, check the international tracking number and the route’s tracking page. Export, customs and carrier handover may appear as separate steps. Use the parcel number from your account when contacting CNShopper.'],
['Escalate with useful details','If an update looks unusual or a parcel exceeds the route’s displayed expectations, collect the order number, parcel number, tracking number and latest scan with its date. A delivery exception or address problem usually calls for a different follow-up from an ordinary handover gap.']
],refs:['tracking','delivery','support']
},{
slug:'cnshopper-returns-and-refunds', title:'CNShopper returns and refunds: act while the item is in China', keyword:'CNShopper returns and refunds', intro:'Raise a mismatch as soon as you see it in the warehouse. Available options depend on seller rules and the order’s current status.',
sections:[
['Document the mismatch','Keep the seller URL, selected option, order number and the photo that demonstrates the issue. For example, show the ordered color next to a warehouse photo of the received color. For a measurement concern, describe where and how it was measured.'],
['Request an eligible outcome','Ask whether an exchange, return or another resolution is available for your status. Confirm the deadline, possible domestic return cost and whether the seller must approve it. Keep the item out of parcel submission until you know the next step.'],
['Track the resolution separately','Keep the support reference and check the item’s after-sales status. If the item has already shipped internationally, share both parcel and order numbers and ask what options are available at that stage. Keep proof of any confirmed refund and the related order summary.']
],refs:['faq','support','tracking']
}
];

export const faq: {q:string; a:string; ref:Source}[] = [
{q:'What is a CNShopper spreadsheet?',a:'It is a product directory. Browse this preview for CNFansSP listings, then use CNShopper to place an agent order from a supported seller link.',ref:'catalog'},
{q:'Where does product search go?',a:'Search sends your keyword to the CNFansSP results page. Try “Jersey” to see the sample and related listings.',ref:'catalog'},
{q:'Where can I find Jersey-60?',a:'Open CNFansSP’s Jersey-60 listing. Its original marketplace item ID is 7632511460.',ref:'sample'},
{q:'Why are there two numbers on the sample links?',a:'6667 identifies the CNFansSP page. 7632511460 identifies the original Weidian item.',ref:'sample'},
{q:'Which seller link should I paste into CNShopper?',a:'Copy the complete original marketplace link from the product detail page so the agent can identify the marketplace and listing.',ref:'order'},
{q:'Does CNShopper accept Weidian, Taobao and 1688?',a:'Its ordering guide covers those marketplaces. Confirm that the individual listing resolves and shows the option you want.',ref:'order'},
{q:'What can I do if the CNShopper import is incomplete?',a:'Check the original seller page and its availability. If an option is missing, ask support or use the manual-order workflow where offered.',ref:'order'},
{q:'Where do I create a CNShopper account?',a:'Use CNShopper’s official registration page. The invitation code field is optional.',ref:'register'},
{q:'Which price should I use to place an order?',a:'Review the current variant price and domestic delivery shown on the order before paying. Catalog prices can change.',ref:'order'},
{q:'How do I choose a size?',a:'Use the seller’s exact variant and chart. Compare the measurements with a garment you already own and save your selection.',ref:'order'},
{q:'When do I pay international shipping?',a:'Review the parcel options after items reach the warehouse and you submit them for international shipping.',ref:'delivery'},
{q:'What does QC mean?',a:'QC means quality check. Warehouse photos may be available so you can review visible details on your received item.',ref:'faq'},
{q:'What can I check in QC photos?',a:'Compare the color, label, quantity, visible defects and condition with the chosen option. Ask about extra photos if an important detail is missing.',ref:'faq'},
{q:'How long can an item stay in the warehouse?',a:'Use the deadline shown for the item. CNShopper describes limited free storage that may extend to 90 days depending on its policy.',ref:'faq'},
{q:'Can I combine purchases from different sellers?',a:'Select eligible items once they are in the warehouse. Check item restrictions and packaging options before confirming a combined parcel.',ref:'order'},
{q:'Why can the packed shipping quote change?',a:'The final route charge may depend on the actual packed dimensions, weight and parcel contents.',ref:'delivery'},
{q:'Can I ship items with batteries or liquids?',a:'Check the routes available for the specific item and destination. Restrictions can vary with product type and carrier.',ref:'faq'},
{q:'How do I check customs or duties?',a:'Review the selected route’s terms and the destination’s rules. Customs handling and charges can vary by shipment and jurisdiction.',ref:'delivery'},
{q:'Which tracking number should I use?',a:'Use domestic tracking for seller-to-warehouse delivery and the parcel’s international tracking number after dispatch abroad.',ref:'tracking'},
{q:'What if tracking stops updating?',a:'Check the latest scan and route expectations. Contact support with the parcel and tracking numbers if the status looks unusual.',ref:'tracking'},
{q:'Can I return an item after QC?',a:'Ask about the seller’s return eligibility and deadline before adding the item to your parcel. Share the order number and relevant pictures.',ref:'faq'},
{q:'What should I include when contacting support?',a:'Include the applicable order or parcel number, the product link, tracking number if relevant and a photo or screenshot of the issue.',ref:'support'}
];
