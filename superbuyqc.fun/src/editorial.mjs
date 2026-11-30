export const help = 'https://www.superbuy.com/en/page/help/';
export const tutorial = 'https://login.superbuy.com/en/page/noviceguide/';
export const freight = 'https://www.superbuy.com/en/page/query/freight/';
export const tracking = 'https://www.superbuy.com/en/page/query/package/';
export const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';
export const faq = [
  ['What is a Superbuy spreadsheet?', 'A directory of seller listings. Use this catalog to browse CNFansSP and open listings before deciding what to order.'],
  ['Where do the product photos come from?', 'Product cards load images from CNFansSP. For photos of an item you ordered, open its warehouse record in Superbuy.'],
  ['How do I search by product name?', 'Enter a name such as Jersey. The search opens the corresponding CNFansSP results.'],
  ['Can I search by marketplace ID?', 'Enter the marketplace ID as a keyword. Confirm the ID against the seller URL on the resulting product page.'],
  ['Where do category links go?', 'Each category opens the matching CNFansSP category. The product cards open CNFansSP detail pages.'],
  ['What does 7632511460 identify?', 'It identifies the original Weidian listing for Jersey-60. CNFansSP uses 6667 in its detail URL.', sample],
  ['How do I register for Superbuy?', 'Use the Superbuy Sign up button in the header to open the registration page.'],
  ['How do I import a seller link?', 'Copy the full seller URL and paste it into the Superbuy homepage search box.', 'https://www.superbuy.com/en/'],
  ['What if a seller link does not import?', 'Open the original link first. If Superbuy shows an order form, enter the exact seller options yourself. If a restriction appears, check the stated reason.', tutorial],
  ['Where do I verify the size and color?', 'Read the seller’s size chart and check the selected option in Superbuy before submitting the order.'],
  ['What does the catalog price cover?', 'Treat it as a reference for the item only. Review the current variant price and domestic delivery charges in Superbuy.', tutorial],
  ['When do I pay international shipping?', 'The Superbuy guide shows international shipping at the parcel stage, after items arrive and you select what to ship.', tutorial],
  ['Where do I see purchase progress?', 'Open the order in your Superbuy account and check its status and messages from the agent.', help],
  ['When can I review QC photos?', 'Check the item’s warehouse record after it arrives and inspection is complete.', tutorial],
  ['What should I look for in QC photos?', 'Compare the label, color, quantity and requested options with your order. Ask about any detail that remains unclear before shipping.'],
  ['Can I ask for an additional photo?', 'Check the item’s available services and their charges in Superbuy. Describe the specific view or measurement you need.', help],
  ['Can I combine items in one parcel?', 'Select the stored items for a parcel and check the available routes for that combination.', tutorial],
  ['What if I am waiting for another item?', 'Compare the expected arrival date with the storage deadline displayed for the items already in your warehouse.', help],
  ['How do I estimate Superbuy shipping?', 'Use the official estimator with your destination and a realistic packed weight and dimensions.', freight],
  ['Where do I check a dispatched parcel?', 'Find its tracking number in your parcel record and use Superbuy’s tracking page.', tracking],
  ['How do I request a return?', 'Open the order and check its after-sales options. Give support the order number, warehouse photos and the issue you found.', help],
  ['Can I ship every product by the same route?', 'Compare the routes offered for your destination and item types in the parcel screen. Check restrictions and packing limits before paying.', help],
];
export const guides = [
  ['superbuy-spreadsheet', 'How to use a Superbuy spreadsheet', 'Find, shortlist and verify a product before importing it.', [
    ['Start with a search you can verify', 'Use the product type and one distinguishing word. If the search turns up several similar listings, open the catalog detail pages in separate tabs. Compare the photo, name and source marketplace. For Jersey-60, the CNFansSP detail URL ends in 6667.html and the seller URL contains itemID=7632511460.'],
    ['Make a shortlist by exact option', 'For each candidate, save the marketplace link, seller option, size chart and the price you see when selecting that option. Recheck these together on the day you order. A product card can help you find the listing while the seller page shows the current options.'],
    ['Verify the imported order', 'Paste the seller URL into Superbuy. Review the imported product, selected variant, quantity and any domestic delivery charge. Keep your saved link and selection for comparison when the warehouse photos arrive.']
  ], tutorial],
  ['weidian-product-links', 'How to open Weidian links in Superbuy', 'Use the seller URL and keep the marketplace item ID intact.', [
    ['Copy the source link', 'Open the CNFansSP detail and follow its Weidian link. Use the full seller URL, including its itemID parameter. If someone gives you a redirect or a screenshot, resolve it to an actual seller listing before you proceed.'],
    ['Check the item Superbuy imports', 'Paste the full link into the official Superbuy search box. Compare the listing photo, seller and variant names. For Jersey-60, the source item ID is 7632511460. If the import returns an order form, use the original listing to enter the option names and quantity.'],
    ['Handle missing or changed listings', 'Reload the seller page and check whether your chosen variant can still be selected. Save the seller link and any exact message shown by Superbuy if you need to ask support about an import or purchasing restriction.']
  ], tutorial],
  ['taobao-and-1688-links', 'Taobao and 1688 links in Superbuy', 'Check variants, pack sizes and minimum quantities before buying.', [
    ['Use the seller’s product page', 'Copy the link from the current listing after following any share redirect. A link copied from a search results screen can open a feed or search query instead of the item. Match the title and the selected image once the agent loads the product.'],
    ['Check how the seller counts units', 'On 1688, look for pack sizes, minimum quantities and any price tiers. A set of two and two individual units can be different selections. Calculate the total for the exact quantity in your cart and review the seller’s domestic delivery amount.'],
    ['Record the details for inspection', 'Save the seller option text and reference image alongside measurements or model numbers. Superbuy’s buying guide describes different inspection standards for 1688 purchases, so check the relevant service details before relying on a particular inspection.']
  ], tutorial],
  ['superbuy-qc-photos', 'How to check Superbuy QC photos', 'Use inspection photos to compare the received item with your order.', [
    ['Put the order and photos side by side', 'Open the order record and the corresponding warehouse item. Compare the color, printed size, stated quantity and any identifying label with the option you selected. For a jersey, check the front and back and look for any custom text you requested.'],
    ['Request a view that resolves the question', 'If the angle hides a detail, ask for a close-up of that area. For a measurement, say where to start and end and which unit you need. For example, request the width from armpit seam to armpit seam with the garment laid flat.'],
    ['Handle discrepancies while the item is stored', 'Save the relevant photos and message the agent with the order number and the exact discrepancy. Check the after-sales options before including the item in a parcel.']
  ], help],
  ['superbuy-shipping-calculator', 'How to use the Superbuy shipping calculator', 'Compare routes using the same destination and packed dimensions.', [
    ['Enter a consistent parcel estimate', 'Use your destination and a plausible packed weight. If you have dimensions from a parcel estimate, use those measurements. Packing materials and bulky items can increase the final size, so rerun the comparison if the warehouse measurements change.'],
    ['Compare what each quote includes', 'Read weight limits, transit estimates, tracking and item restrictions together. Check whether the line calculates chargeable weight from actual weight or volume. A bulky but light parcel can change which line gives the lower quote.'],
    ['Verify against the parcel screen', 'Before paying, compare the estimator result with the routes and charges actually offered for your parcel. Review optional services and any destination requirements there.']
  ], freight],
  ['superbuy-warehouse-storage', 'Superbuy warehouse storage explained', 'Track arrivals, inspection and storage dates for each item.', [
    ['Track each order separately', 'A seller shipment and a warehouse receipt are distinct milestones. Use the order record to see whether the item has arrived and the warehouse record to review its inspection and available actions.'],
    ['Plan around the earliest storage deadline', 'Write down the deadline shown for each item. When one is set to expire before the rest are expected, compare sending it separately with the options Superbuy shows for continued storage. Check the current storage terms in the Help Center.'],
    ['Review pending issues before packing', 'Resolve missing photos, incorrect variants and any return requests while you can still identify the individual item in the warehouse. When all items are ready, select them by order reference and confirm the quantities in the parcel.']
  ], help],
  ['superbuy-parcel-consolidation', 'How to consolidate a Superbuy parcel', 'Compare one combined parcel with separate shipments.', [
    ['Start with warehouse-ready items', 'Confirm the options and quantities for each stored item and finish any after-sales requests first. Select a proposed group and note the estimated packed weight, dimensions and the routes the system offers for those items together.'],
    ['Price a second grouping', 'Try separating the heaviest or most restrictive item. Compare the full cost of both shipment plans using the same destination and comparable services. A larger carton can move the combined parcel into a different size or chargeable-weight bracket.'],
    ['Choose packaging before the final review', 'Check whether a protective box or retail packaging is important for your items. Review packing options, add-on charges and the final list of items before submitting the parcel.']
  ], tutorial],
  ['superbuy-order-tracking', 'How to track Superbuy orders and parcels', 'Find the right tracking reference for each shipment stage.', [
    ['Check the order for domestic progress', 'Before storage, look at the purchase order and any domestic shipping update. If the seller has shipped but the warehouse entry has not appeared, record the domestic tracking number and order number for your inquiry.'],
    ['Use the parcel reference after dispatch', 'Once your international shipment has a tracking number, look it up from the parcel record or Superbuy tracking page. Save the carrier name as well as the number, especially if the route uses a separate final-mile carrier.'],
    ['Ask with the latest scan included', 'When sending an inquiry, include the parcel ID, latest tracking timestamp and exact status or exception. This helps support distinguish a label being created from carrier collection or a destination-side delay.']
  ], tracking],
  ['superbuy-returns-and-refunds', 'Superbuy returns and refunds before shipping', 'Document the problem and check the order’s after-sales options.', [
    ['Identify the order and variant', 'Collect the seller link, selected option and warehouse photo showing the issue. A precise description such as “warehouse label says L, ordered M” gives the agent something concrete to verify with the seller.'],
    ['Check the options in the order record', 'Open the order and review its after-sales actions and timing. The seller’s conditions and order status affect which actions are available. Ask the agent for the return or replacement cost before making a decision.'],
    ['Keep the item out of your parcel while you wait', 'Avoid including the item in a parcel until the request is resolved. After the seller responds, verify whether the agent recorded a refund, replacement or another outcome in the order record.']
  ], help],
  ['superbuy-cost-breakdown', 'How to estimate the total cost of a Superbuy order', 'Build a budget from the seller price through final delivery.', [
    ['Start with the selected item', 'Record the price for the exact color, size and quantity, plus the domestic delivery amount shown for your order. If you plan to request additional inspection or packing, list those costs separately.'],
    ['Estimate shipping with the packed parcel', 'Use the Superbuy calculator for your destination. If dimensions are uncertain, compare a smaller and a larger plausible carton. Keep the estimates separate from any amount already paid so you can see what remains.'],
    ['Reconcile before paying for dispatch', 'Compare your budget with the actual parcel screen. Include any optional protection or service you select, and check destination import charges separately where applicable. Compare totals in one currency using the payment rate shown to you.']
  ], freight],
];
