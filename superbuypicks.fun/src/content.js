const official = "https://www.superbuy.com/en/";
const help = official + "page/help/";
const calculate = official + "page/query/freight/";
const catalog = "https://www.cnfanssp.com/AllProducts/";
const jersey = catalog + "6667.html";

export const faqs = [
 ["How do I search the Superbuy spreadsheet?", "Enter an item name in the search box. The matching results open on CNFansSP. Start with Jersey or the exact title if you know it."],
 ["How do I open a Weidian item in Superbuy?", "Copy the complete Weidian listing URL into Superbuy, or use the Superbuy button on the CNFansSP item page. Compare the result with the seller listing."],
 ["What is the difference between QC and listing photos?", "Seller photos show the advertised product. Warehouse QC photos show the item received for your order."],
 ["Where does this catalog get its product data?", "Catalog links and the featured product image come from CNFansSP."],
 ["How do I find jerseys?", "Choose Jerseys under Categories to open the matching CNFansSP category."],
 ["What does 7632511460 identify?", "It is the Weidian item ID for Jersey-60. The CNFansSP detail page uses catalog number 6667."],
 ["Can I register here?", "Use the Sign up button to open Superbuy’s registration page."],
 ["Does searching place an order?", "Searching opens a list of products. You choose the options and submit an order inside Superbuy."],
 ["Why compare the seller name?", "Similar titles can lead to different sellers or listings. Verify the seller together with the item ID and selected variant."],
 ["Why might the imported listing look incomplete?", "A seller page may have changed, or some details may have failed to load. Open the seller URL and compare before ordering."],
 ["Do all sizes cost the same?", "Seller pricing can depend on the selected option. Check the amount after selecting the exact size and color."],
 ["Does the item price include international shipping?", "The purchase page separates the item and domestic delivery from international parcel charges."],
 ["Which measurements go in the shipping calculator?", "Enter the destination, parcel weight, length, width, height and item category requested by the calculator."],
 ["Why can two shipping estimates differ?", "Routes can apply different size, weight and product restrictions. Compare estimates with identical inputs."],
 ["Can I combine orders?", "Superbuy offers parcel consolidation. Compare available services after the items have reached your warehouse."],
 ["Where can I check storage time?", "Open Superbuy’s storage help and check the expiration date displayed for each warehouse item."],
 ["What should I check in QC photos?", "Compare the selected variant, visible condition, quantity, and measurements when the photos show a ruler or tape."],
 ["What if QC shows a mismatch?", "Keep the order details and relevant pictures, then raise the issue through the order before submitting an international parcel."],
 ["Can every item use the same route?", "Available routes depend on destination, parcel measurements and the item's category. Check the calculator and the final parcel options."],
 ["Where do I track a parcel?", "Use the tracking number and carrier shown in your Superbuy parcel record, particularly if the package changes carriers."],
 ["Where are payment options listed?", "The Superbuy Help Center explains payment methods. Confirm the methods and amounts offered for your own order."],
 ["Does changing this site's language translate CNFansSP?", "The picker changes this site’s navigation and home interface. CNFansSP and Superbuy each control their own pages."]
];

const guides = [
 ["spreadsheet-search","Superbuy Spreadsheet Search: From Keyword to Seller","Search CNFansSP, then verify the seller and variant before opening a Superbuy order.",
  [["Search with a product term","Start with a product type such as Jersey. If the result set is broad, use an exact listing title or open its category. This search goes to CNFansSP, where product listings are maintained."],
   ["Match the two IDs","On Jersey-60, 6667 is the CNFansSP page number and 7632511460 is the Weidian item ID. Compare the marketplace ID in the outbound URL instead of copying the catalog page number."],
   ["Review the purchase screen","Open Superbuy from the detail page. Confirm the seller, variant, quantity and current item price. If the title or seller differs, return to the original listing before proceeding."]], [["CNFansSP example listing",jersey],["JadeShip spreadsheet search","https://www.jadeship.com/search/spreadsheet/superbuy"]]],
 ["weidian-link","How to Open a Weidian Link in Superbuy","Keep the original marketplace link with your order so you can verify the imported listing.",
  [["Copy the item URL","Use the seller’s item detail URL. The Weidian itemID identifies a listing, so preserve it when copying the address."],
   ["Import into Superbuy","Paste the complete URL into Superbuy’s product search or use the Superbuy button on CNFansSP. Compare the imported seller and listing before selecting size or color."],
   ["Handle an incomplete import","Open the seller page directly to check that the item still exists. If Superbuy cannot load the options, use its Shopping Enquiry service and give it the original URL and exact variant."]], [["Superbuy product search",official],["CNFansSP example listing",jersey]]],
 ["qc-photos","Superbuy QC Photos: A Warehouse Inspection Checklist","Review the photos of your received item before you submit the international parcel.",
  [["Confirm the variant first","Compare the received color, design and quantity with the line in the order. For clothing, ask for a measurement photo if the visible size label does not establish fit."],
   ["Inspect visible issues","Look at seams, closures, surfaces and any parts shown close up. A photo can document what the camera captured, so record any uncertainty about portions that were out of frame."],
   ["Raise a discrepancy while it is in storage","Save the relevant image and order number. Use the order support channel to explain the mismatch and wait for a response before adding the item to a parcel."]], [["Superbuy inspection help",help],["W2CFind Superbuy spreadsheet","https://www.w2cfind.com/spreadsheet/superbuy"]]],
 ["shipping-calculator","Superbuy Shipping Calculator: Compare Routes Fairly","Use one set of parcel measurements to compare eligible routes for your destination.",
  [["Enter equivalent inputs","Select a destination and warehouse. Enter packed weight in grams, dimensions in centimeters and the item category. Use the same inputs when comparing each route."],
   ["Check route eligibility","Read each route’s size limits and item restrictions. A larger box can change the available routes even when the weight stays the same."],
   ["Repeat with final dimensions","Early estimates from seller information help you budget. When the packed measurements become available, recalculate and compare the actual amount on the parcel screen."]], [["Official shipping calculator",calculate]]],
 ["shipping-cost","Superbuy Shipping Cost: Build an Order Budget","Track the seller purchase, domestic delivery, and international parcel as separate costs.",
  [["Record the cost in China","Write down the item total for your selected quantity and variants. Add the domestic delivery amount shown on the order screen."],
   ["Estimate the overseas parcel","Use the calculator with expected packed dimensions. Include any optional packing or related services you select when comparing totals."],
   ["Compare complete totals","Compare the final domestic and international charges alongside the original item cost. If one route is cheaper, check its size limits and tracking terms before selecting it."]], [["Superbuy buying tutorial",official+"page/noviceguide/"],["Official shipping calculator",calculate]]],
 ["tracking","Superbuy Parcel Tracking: What to Check at Each Handoff","Follow the shipment record to find the carrier and identify the most recent scan.",
  [["Find the parcel record","Open your Superbuy parcel history. Save the dispatch date, route and tracking number shown there."],
   ["Read the event details","The most recent event can indicate domestic handoff, export processing or arrival abroad. Look at its timestamp and location before interpreting a gap in scans."],
   ["Contact the right party","If the route identifies a local delivery carrier, check its status page too. If both records are unclear, ask support using the parcel number and last documented event."]], [["Superbuy delivery help",help]]],
 ["warehouse-storage","Superbuy Warehouse Storage: Plan a Consolidated Parcel","Use the expiry date on each warehouse item to decide when to ship.",
  [["Make a list of arrivals","Record when each order reached the warehouse and check the expiration displayed in your account. Items from different sellers may arrive days apart."],
   ["Compare one parcel with several","Before waiting for an outstanding order, compare the earliest expiry date with the seller’s expected delivery. Check whether adding another item changes eligible shipping routes."],
   ["Review the parcel before submission","Confirm quantities and any packing options. Use the final measurements to compare the remaining routes and choose one that accepts all items."]], [["Superbuy warehouse help",help],["Official shipping calculator",calculate]]],
 ["returns-after-qc","Superbuy Returns After QC: Document a Mismatch","Start from the order record and identify what arrived versus what you selected.",
  [["Describe the discrepancy","Write a short comparison such as ordered black, received blue. Include the order number and relevant QC images so support can identify the item."],
   ["Check the order’s return conditions","Open the current Superbuy returns guidance and check the seller’s available options. Ask whether domestic return shipping or other charges apply."],
   ["Follow the warehouse status","If you request a return or exchange, check the order record for updates before submitting a parcel containing the affected item."]], [["Superbuy returns help",help]]],
 ["payment","Superbuy Payment Methods and Fees: What to Review","Review the currency, charged amount, and any payment fees before confirmation.",
  [["Check the checkout options","Review the payment methods displayed for your account and location. Superbuy lists payment guidance in its Help Center."],
   ["Compare the total in one currency","Record the currency shown on checkout and the amount your provider will charge, including any conversion or transaction fee shown before confirmation."],
   ["Keep payment and parcel records","Save the transaction reference. The item payment and later parcel payment belong to separate stages of the order, so match each receipt to its corresponding record."]], [["Superbuy payment help",help]]],
 ["marketplace-links","Taobao, Weidian and 1688 Links: Verify the Exact Listing","Preserve the marketplace and item identifier together when comparing products.",
  [["Identify the marketplace","Check the hostname before relying on the listing title. Similar names and images across marketplaces can represent listings from different sellers."],
   ["Check the selected variant","Compare the listing title, seller, current price and size or color. On a listing with quantity tiers, verify the minimum quantity and price for the number you intend to purchase."],
   ["Keep the source URL","Store the complete marketplace URL with your notes. When an agent page changes, the source URL gives you a stable reference for comparing the seller and listing ID."]], [["CNFansSP catalog",catalog],["Superbuy shopping guidance",official+"page/shopguidelines/"]]]
];
export const articles = guides.map(([slug,title,description,sections,sources]) => ({slug,title,description,sections,sources}));
