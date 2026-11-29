export const sources = {
  guide: ['Superbuy beginner guide','https://www.superbuy.com/en/page/guide/shoppingagent/'],
  help: ['Superbuy Help Center','https://www.superbuy.com/en/page/help/'],
  qc: ['Superbuy QC and storage overview','https://www.superbuy.com/en/'],
  storage: ['Superbuy warehouse storage rules','https://login.superbuy.com/en/page/guide/feecomposition/'],
  returns: ['Superbuy Help Center · After-sales','https://www.superbuy.com/en/page/help/'],
  terms: ['Superbuy service fees','https://login.superbuy.com/en/page/guide/feecomposition/'],
  catalog: ['cnfanssp catalog','https://www.cnfanssp.com/AllProducts/'],
  freight: ['Superbuy Shipping Calculator','https://www.superbuy.com/en/page/query/freight/'],
  links: ['Superbuy link converter reference','https://pandaback.cc/en/agents/superbuy']
};

export const faqs = [
  ['How do I use this Superbuy spreadsheet?','Search or choose a category, open the cnfanssp product page, and check the seller link and variant before ordering through Superbuy.','catalog'],
  ['Do I need a Superbuy account to browse?','You can browse this directory and open cnfanssp without registering with Superbuy. Use the official registration page when you want to place or manage an order.','guide'],
  ['What do Superbuy and cnfanssp each do?','cnfanssp provides the catalog used here. Superbuy provides agent ordering and coordinates warehouse and shipping services.','guide'],
  ['Can I order from Taobao or 1688?','The Superbuy buying guide explains how to submit Taobao, Tmall and 1688 listings through its search box.','guide'],
  ['How do I submit a Weidian listing?','Copy the complete seller item URL, then try it in Superbuy search. Confirm the seller listing and options on the returned page.','links'],
  ['Why do two product links show different IDs?','A catalog detail ID identifies a record in that catalog. A marketplace item ID identifies a seller listing on a specific marketplace. Keep the full original URL.','links'],
  ['What if a shared product link fails?','Open the original seller page first. If it opens, copy the full item URL and paste it into Superbuy. Check whether the item is still available.','guide'],
  ['Where should I check size and color?','Check the seller’s current variant selector and chart. Compare garment measurements against a similar item you own.','guide'],
  ['Is the catalog price my final total?','Review the live option price and domestic delivery at item checkout, then budget for international shipping after warehouse arrival.','guide'],
  ['Which payments does Superbuy list?','Superbuy lists options including Wise, cards, Alipay and WeChat Pay. Check the methods and any charges shown for your account at payment.','guide'],
  ['When are QC photos available?','Inspection takes place after the warehouse receives and processes the goods. Review your own order’s inspection information before submitting a parcel.','qc'],
  ['What does clothing QC cover?','Compare your order variant and quantity with the inspection images. Request a closer photo if the label or a visible defect is unclear.','qc'],
  ['Can I assess electronics from QC photos?','Photos can document the exterior and included accessories. Confirm with Superbuy which inspection services are available if you need a functional check.','qc'],
  ['How do I report a QC mismatch?','Open the relevant order or contact Superbuy support and name the exact variant you ordered. Attach the inspection photo and point out what differs.','returns'],
  ['How long can shopping-agent items stay in storage?','Superbuy publishes 90 days of free storage after warehouse arrival. Check the date in My Warehouse and review any extension fees before the free period ends.','storage'],
  ['What happens after free storage ends?','The published fee guide lists daily charges after the free period and describes a standard maximum of 180 days. Check the item deadline and the extension option in your account.','storage'],
  ['Can I consolidate several purchases?','Select eligible warehouse items when submitting a parcel. If the system blocks the combination, check the route restrictions or ask Superbuy which item needs separate shipping.','help'],
  ['Why did my shipping quote change?','Superbuy calculates the final amount using package size and weight verified by the carrier. Use the packed measurements when comparing routes.','guide'],
  ['What if no shipping line appears?','Check your destination details, parcel dimensions and each item’s restrictions. If all look correct, ask the Help Center about that parcel.','help'],
  ['Where can I track my package?','After dispatch, use Superbuy’s Parcel Tracking tool with your parcel or tracking number. Keep the parcel number for any support request.','guide'],
  ['Where do I request a return or exchange?','Open the affected order and check the after-sales options available for its status. The seller’s terms and the order’s current status affect eligibility and fees.','returns'],
  ['Can I request a change after international dispatch?','Open the relevant parcel and consult support. If the package is already in carrier custody, available options depend on its status and route.','guide'],
  ['What should I prepare before contacting support?','Keep your order or parcel number and the relevant status, dates and images. Describe the issue and the resolution you are requesting.','help'],
  ['What can affect a no-reason return?','Check the deadline, seller eligibility, condition, packaging and fees in the current order. A quality issue can follow a different process.','returns']
];

export const articles = [
 ['spreadsheet','Superbuy Spreadsheet: Find and Verify a Listing','Shortlist products without losing the seller, source or exact option.','catalog','guide',[
 ['Start with the exact item','Use the catalog search for a product name or distinguishing feature. If the wording is broad, choose a category first and compare the records that match your needs. Open the cnfanssp detail page before adding the item to your shortlist.'],
 ['Keep the source attached','Save the seller link alongside the marketplace, size, color and date you checked it. Two records can have similar photos while pointing to different sellers. Compare the current option price after you open the source in Superbuy.'],
 ['Check that the item is ready to order','Confirm that the variant is selectable and the item comes with the pieces you expect. If the agent page fails to resolve the listing, return to the seller URL and verify it before entering any order remarks.']]],
 ['ordering','How to Order on Superbuy: Item to Parcel','Follow the two payment stages and the warehouse handoff.','guide','help',[
 ['Review the listing','Paste the seller URL into Superbuy, verify the details and select the variant and quantity. If you leave a remark, specify the option the buyer should select and clarify any ambiguous accessory or bundle.'],
 ['Pay for the order and wait for inspection','Review the item price and domestic delivery in checkout. When the item is processed at the warehouse, open the order to confirm the photos, quantity and variant. Raise discrepancies through that order before shipping.'],
 ['Submit the international parcel','Select the warehouse items you want to dispatch, review packing options and compare the eligible routes. Keep the order and parcel numbers so you can find each stage again.']]],
 ['product-links','Superbuy Link Converter Guide for Weidian, Taobao and 1688','Identify the original listing before opening an agent link.','links','guide',[
 ['Recover the seller URL','If the link came from a spreadsheet, start with the product details and copy its seller URL. If you have a short link, open it and confirm the final destination. Keep parameters that identify the actual item.'],
 ['Verify marketplace and ID together','For a Weidian listing, the Superbuy purchase URL carries the full original item address in its url parameter. A marketplace item number by itself omits the source, so preserve the domain and the item identifier together.'],
 ['Check the result before you pay','Compare the seller name and chosen option on both pages. If the converter or agent returns a different product or an empty listing, paste the original seller URL in Superbuy directly.']]],
 ['qc-photos','Superbuy QC Photos: A Warehouse Inspection Checklist','Compare the correct variant and request the right evidence.','qc','returns',[
 ['Review the exact order','Start with your order number, variant and quantity. For clothes, compare the label and visible construction against the original listing. Look at every angle available and compare all included pieces.'],
 ['Ask for one specific measurement','If fit depends on chest width, ask for a flat measurement across the chest and specify where the tape should sit. If your concern is a missing accessory, ask for one photo showing the complete package contents.'],
 ['Escalate before dispatch','If an inspection image shows a mismatch, screenshot it and submit the issue against the warehouse order. For electronics, confirm the scope of the available inspection and arrange a functional check separately if needed.']]],
 ['sizing','Superbuy Sizing Guide: Compare Seller Charts and QC Measurements','Measure a garment you own before choosing a size.','guide','qc',[
 ['Build a reference from a good fit','Lay a comparable garment flat. Measure the same points shown in the seller’s diagram, such as chest width, shoulder seam to shoulder seam and back length. Record the units and whether the chart uses flat width or circumference.'],
 ['Pick the measurement that matters','For an outer layer, compare it with a garment you already wear over a sweater. For trousers, check waist, rise and inseam independently. If a measurement is close to your limit, ask for clarification before ordering.'],
 ['Recheck at the warehouse','When measurements are available, compare them using the same points you used at home. Review the selected variant first and contact after-sales if the warehouse evidence suggests a size mismatch.']]],
 ['shipping-cost','Superbuy Shipping Cost: Estimate Weight, Volume and Fees','Compare quotes using packed measurements and the same destination.','freight','terms',[
 ['Budget for two stages','Start with the item and domestic delivery shown at purchase. Then budget for international freight, the optional services you choose, and any charges applicable to your route and destination. Record quotes with their date and currency.'],
 ['Use comparable parcel inputs','Use the same delivery area for each estimate. Enter parcel weight and outer dimensions after packing, if available. Some routes price by volumetric or chargeable weight, so compare the route rules before choosing a packing option.'],
 ['Review the actual billing basis','The official guide describes final billing from verified parcel measurements. If your quote changes, check the confirmed weight, size and selected services before asking support to explain the difference.']]],
 ['consolidation','Superbuy Warehouse Storage and Parcel Consolidation','Use the storage deadline and route limits to plan consolidation.','storage','help',[
 ['Track the oldest eligible item','Open each warehouse record and note its Warehoused date and displayed deadline. The published fee guide describes 90 days of free storage. Record the displayed expiry and any extension terms for each item. If you plan to wait for another seller, estimate when it will arrive and clear inspection.'],
 ['Build a first parcel draft','Select items that fit your expected route. A fragile or bulky item may change packing needs. If parcel selection fails, test groups of items separately to identify which combination is ineligible.'],
 ['Confirm the final split','Compare the costs and parcel limits for a single package and any practical split. Leave enough time before storage expiry to resolve missing measurements or an after-sales issue.']]],
 ['payment','Superbuy Payment Guide: Item Costs and Parcel Charges','Keep separate records for order payments and parcel shipping.','guide','terms',[
 ['Check what the first payment covers','Review the exact item, variant quantity, domestic delivery and any displayed service charges. The guide lists several payment methods, so use what appears in the official checkout for your transaction.'],
 ['Track costs by order and parcel','Save the item checkout summary and transaction reference. When you submit the international parcel, record its own quote and packing options separately. This makes it easier to identify which stage caused any price difference.'],
 ['Check for duplicates before retrying','If the order remains unpaid after an attempted transaction, check the official payment and order status before trying again. Send the transaction reference through official support when a charge and order status disagree.']]],
 ['returns','Superbuy Returns and Refunds: What to Do Before Shipping','Use the correct order, warehouse evidence and current eligibility.','returns','terms',[
 ['Match the issue to the correct workflow','For a wrong color, damage or missing piece, identify the exact order and include relevant photos. If you changed your mind, check seller eligibility and keep the packaging in a condition that meets the published requirements.'],
 ['Read the request screen early','Open the affected order and look for its available after-sales options, or contact Superbuy support. Check the deadline, available request types and who pays domestic return shipping. Fees can depend on the reason and whether the item has arrived at the warehouse.'],
 ['Track the decision before committing to shipment','Keep your request number and any seller response. If the item has already left the warehouse in an international parcel, open the parcel’s after-sales area to check which options are available at that stage.']]],
 ['tracking','Superbuy Parcel Tracking and Missing Shipping Routes','Diagnose parcel availability before dispatch and track after handoff.','help','guide',[
 ['Resolve an empty route list','Confirm the destination, postcode and available packing measurements. Read the item-level restrictions for each route you were considering. If a mixed parcel is blocked, check whether a separate parcel is viable before paying.'],
 ['Find the shipment record','After dispatch, open the parcel record or the Superbuy Parcel Tracking tool and check the shipping status. Compare the last scan date with the parcel status and save both before opening a support request.'],
 ['Give support a concise timeline','Include the parcel number, dispatch date and last visible update. If it arrived damaged or incomplete, retain packaging and photograph the condition. Request next steps from the appropriate parcel record.']]]
];
