const blog = 'https://blog.sugargoo.com/';
const order = blog + 'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/';
const weidian = blog + 'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/';
const shipping = blog + 'estimate-international-shipping-costs-sugargoo/';
const qc = blog + 'sugargoo-qc-service-quality-check-guide/';
const returns = blog + 'sugargoo-returns-refunds-guide/';
const tracking = blog + 'shipping-services/tracking-timelines/';
const diy = blog + 'how-to-use-diy-order-on-sugargoo/';
const register = blog + 'how-to-create-a-sugargoo-account/';
const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';

const topics = [
  ['sugargoo-spreadsheet', 'How to use a Sugargoo spreadsheet', 'Find a listing on CNFansSP and check the seller link before ordering.', order, [
    ['Start with one category', 'Browse one category at a time so the options are comparable. For a jersey search, open two or three entries and record the seller price, selected size and whether the listing is for a single jersey or a set. The catalog is a starting point and the seller page is where the current options are displayed.'],
    ['Keep both links', 'Save the CNFansSP detail page for reference and copy the original marketplace link for your Sugargoo order. For example, Jersey-60 uses CNFansSP page 6667 and Weidian item 7632511460. If you come back later, use the seller item ID to confirm that both links still refer to the same listing.'],
    ['Compare the exact variant', 'Open the imported item in Sugargoo and compare its photos, price and variant with the seller page. A low price can apply to one size, an accessory or a different configuration. Check the selected row and quantity before checkout.']
  ], sample],
  ['sugargoo-weidian-link', 'How to open a Weidian link in Sugargoo', 'Copy the full product URL and verify the Weidian item ID after import.', weidian, [
    ['Find the original listing', 'Follow the Weidian link on the CNFansSP product detail page. Check the seller listing title and the number in the itemID query parameter. For Jersey-60 the verified value is 7632511460. A number in the CNFansSP page path identifies that catalog page.'],
    ['Import the link', 'Copy the whole Weidian item URL and paste it into the Sugargoo search box. If you copied a short share link, open it first and use the complete product URL once it resolves. Compare the imported seller page with the original before choosing an option.'],
    ['If the item will not load', 'Reopen the seller page and check whether the listing still exists. If the item is visible but import fails, check whether Sugargoo offers DIY Order for that listing. If Sugargoo displays a purchase restriction, check eligibility with support before continuing.']
  ], sample],
  ['sugargoo-taobao-1688', 'Buying from Taobao and 1688 with Sugargoo', 'Check the unit price, quantity tiers and exact options before submitting an order.', order, [
    ['Use the actual item URL', 'Open the seller listing from your catalog entry and paste its complete Taobao or 1688 product URL into Sugargoo. Confirm that the imported title and product photos match the seller page. Open the size chart separately when the imported view omits it.'],
    ['Check 1688 quantity tiers', 'Some listings show a lower unit price at higher quantities. Read the minimum quantity and applicable price tier on the listing. If you only need one unit, confirm that the seller accepts that quantity and compare the order total with buying from another listing.'],
    ['Review the first payment', 'Check quantity, variant, item subtotal and domestic freight. For example, two units at ¥40 with ¥12 domestic delivery would total ¥92 before other charges. International shipping is assessed separately after the items reach the warehouse and you submit a parcel.']
  ]],
  ['sugargoo-first-order', 'How to place your first Sugargoo order', 'Follow the order from account setup through payment and warehouse arrival.', order, [
    ['Set up your account', 'Open the Sugargoo registration page, complete the required fields and verify your email when prompted. Once signed in, keep the seller link and a note of the exact color, size and quantity you want to order.'],
    ['Check the order before paying', 'Paste the seller URL into Sugargoo and select the exact variant. Review the item subtotal, local shipping and any extra service displayed on the order screen. If your size is unclear, compare the seller chart with a similar garment measured at home.'],
    ['Review the warehouse stage', 'After the seller sends the item to the warehouse, open the warehouse record and inspect the available QC photos. If the item differs from your order, raise the issue before parcel submission. International delivery is a separate step taken after selecting stored items.']
  ], register],
  ['sugargoo-qc-photos', 'How to check Sugargoo QC photos', 'Review warehouse photos against the size, color and quantity in your order.', qc, [
    ['Open the photos for your own item', 'In your Sugargoo account, open the item record associated with the warehouse arrival. Compare the photos with the exact variant on your order confirmation. Pay attention to visible tags, color, quantity, accessories and any marks or damage.'],
    ['Ask for the angle you need', 'If the photo does not show a measurement or an area you are concerned about, check which additional photo services are available. A specific request such as “lay flat and photograph the chest width” gives the warehouse a checkable instruction.'],
    ['Resolve discrepancies before shipping', 'Pair the order screenshot with the QC photo showing the issue. Contact support or use the applicable order action and keep the item out of the parcel until you have a resolution. A photo can show visible condition, while fit and hidden defects may need another check.']
  ]],
  ['sugargoo-shipping-calculator', 'How to use the Sugargoo shipping calculator', 'Compare routes by destination, packed dimensions and chargeable weight.', shipping, [
    ['Enter the destination and package details', 'Use the destination country or region and the best available weight and measurements for the finished package. Select the relevant product category where the estimator asks for it. Recheck the inputs once warehouse packing measurements are available.'],
    ['Compare actual and volumetric weight', 'A bulky, light package may be priced by its dimensions on some routes. Compare the route’s weight basis and rounding rules. Two parcels that weigh the same can produce different quotes if their carton sizes differ.'],
    ['Compare the complete route terms', 'Look at eligibility, estimated delivery time and any protection or packing charges alongside price. Save the quote as a planning reference. Check the route and final shipping amount on the parcel screen once Sugargoo has the packed measurements.']
  ]],
  ['sugargoo-rehearsal-shipping', 'Sugargoo rehearsal shipping and parcel consolidation', 'Prepare a packing request and compare route options using packed dimensions.', order, [
    ['Choose the items that can ship together', 'Select the warehouse items you want to combine and check the restrictions for your destination. A single item with a route restriction can change which services are available for a combined parcel. Compare splitting the parcel if your preferred line is unavailable.'],
    ['Specify the packaging', 'If rehearsal shipping is available, select the eligible items and state what you want kept or removed. Consider retaining protective packaging for fragile items. Compare the result using both packed weight and carton dimensions.'],
    ['Review the quote before submitting', 'Take the resulting dimensions and weight back to the available route list. If smaller packaging changes the chargeable weight, compare that saving with the effect on protection. Make sure the final parcel still contains each item you intended to ship.']
  ], shipping],
  ['sugargoo-diy-order', 'When to use Sugargoo DIY Order', 'Prepare the seller URL, exact variant and price for a manual purchase request.', diy, [
    ['Check why the listing failed to import', 'Try the complete seller product URL and confirm the listing opens on the marketplace. If the listing is gone or the item is restricted, contact support for its status. DIY Order is for eligible purchases that the automatic import does not handle.'],
    ['Write a precise purchase request', 'Include the item URL, seller name if shown, exact color and size, quantity and the seller’s displayed price. Add a reference photo if the order form supports it. For a listing with several options, use the seller’s option text together with your explanation.'],
    ['Confirm changes before payment', 'Review any price adjustment, minimum quantity or domestic freight the purchasing team reports. If the requested option is unavailable, decide whether to accept a clearly identified alternative or cancel the request. Keep your instructions attached to the order.']
  ]],
  ['sugargoo-parcel-tracking', 'How to track a Sugargoo parcel', 'Tell warehouse status from international tracking and know when to contact support.', tracking, [
    ['Open the correct record', 'Check the purchase order for the seller-to-warehouse stage. For overseas delivery, open the submitted parcel record and copy the international tracking number and route name shown there. Several purchase orders can travel under the same parcel number.'],
    ['Read the last scan in context', 'Check the carrier named for the route. A label or shipment information received status can appear before the carrier has recorded a physical scan. After handover to a destination carrier, check whether the parcel record offers local tracking information.'],
    ['Send support the details they need', 'If tracking stalls beyond the route’s stated window or shows an exception, include the parcel reference, tracking number, last status and date. For a failed delivery, check any collection or address instructions shown by the destination carrier.']
  ]],
  ['sugargoo-returns-refunds', 'Sugargoo returns, exchanges and refunds', 'Check eligibility and report a warehouse discrepancy before you ship the parcel.', returns, [
    ['Identify the order and issue', 'Open the affected order and record the exact variant, what was received and when it reached the warehouse. For a wrong color or quantity, attach the order details and a clear photo that shows the discrepancy.'],
    ['Check eligibility and cost', 'Seller terms, item condition, timing and shipment stage can affect whether a return or exchange is available. Ask whether domestic return delivery or other charges apply before accepting the resolution. Custom items may have different seller terms.'],
    ['Keep the item out of the parcel', 'If the item is still stored, leave it out of your international shipment while the request is pending. Follow the order’s after-sales status and verify the refund amount or the replacement variant when the case is completed.']
  ], qc]
];
export const guides = topics.map(([slug, title, description, source, sections, extra]) => ({
  slug, title, description, source, sections, extra, published: '2026-12-02'
}));
export const latestGuides = guides.slice(0, 3);

export const faqs = [
  ['using-the-catalog', 'Using the catalog', [
    ['What is the Sugargoo spreadsheet?', 'It is a browsing directory for discovering seller listings from CNFansSP. Open a detail page to inspect the original marketplace link.'],
    ['Where do product photos come from?', 'The catalog cards reference photos supplied by CNFansSP. Open the source detail page to see what images are available for that listing.'],
    ['Where does the search box send me?', 'It opens CNFansSP results for the query you entered. Try Jersey to find the example listing.'],
    ['Where do the product cards go?', 'The photo, title and details button open the corresponding CNFansSP product page.'],
    ['What is the Jersey-60 product ID?', 'The original Weidian item ID is 7632511460. The CNFansSP detail page uses the page number 6667.'],
    ['Where can I check the latest seller price?', 'Open the original marketplace listing and select the exact option. Then check the imported price and quantity on the Sugargoo order screen.']
  ], guides[0]],
  ['account-and-ordering', 'Account and ordering', [
    ['Where can I register for Sugargoo?', 'Use the Sign up button to open Sugargoo and complete registration there.'],
    ['Can I paste a Weidian link into Sugargoo?', 'Yes. Paste the full seller item URL into Sugargoo search and confirm the imported listing matches the seller page.'],
    ['Can I use Taobao and 1688 seller links?', 'Sugargoo supports ordering from these platforms. Check the exact variant and any minimum quantity before committing.'],
    ['What if the product link will not load?', 'Open the original listing and check the full URL. For an eligible item that fails automatic import, check DIY Order availability.'],
    ['What should I add to a manual order?', 'Use the seller URL, item name, exact color and size, quantity and listed price. Attach a reference if the form allows it.'],
    ['Does the item price cover international shipping?', 'Check the item charge and domestic freight at order placement. Review international shipping when submitting the warehouse parcel.']
  ], guides[3]],
  ['warehouse-and-qc', 'Warehouse and QC', [
    ['Where do I view my QC photos?', 'Open the warehouse item or associated order in your Sugargoo account and view the available photos.'],
    ['Which details should I check first?', 'Compare the ordered variant, quantity, labels and visible condition. For fit checks, use an actual measurement when available.'],
    ['Can I request a closer photo?', 'Check the item’s available photo services and specify which area, angle or measurement you need.'],
    ['What if the warehouse receives the wrong option?', 'Save the order details and a photo showing the mismatch. Open an after-sales request before submitting a parcel.'],
    ['Can I combine items from several orders?', 'Select eligible stored items in the parcel workflow. Check route restrictions for each item before submitting them together.'],
    ['Where can I check the storage deadline?', 'Check the warehouse record for the item and the current platform terms before planning to hold it for other orders.']
  ], guides[4]],
  ['shipping-and-after-sales', 'Shipping and after-sales', [
    ['What does the shipping calculator need?', 'Start with your destination, item type, package weight and dimensions. Compare the routes shown for those inputs.'],
    ['Why can bulky goods cost more to ship?', 'Some routes bill by volumetric weight when it exceeds actual weight. Check the route’s formula and rounding rules.'],
    ['What is rehearsal shipping?', 'It can provide packed measurements so you can compare parcel options before arranging international shipment. Check availability for your selected items.'],
    ['Where do I find international tracking?', 'Open the submitted parcel in your Sugargoo account and copy the tracking number. Look for the latest carrier scan.'],
    ['What should I send support if tracking stalls?', 'Include the parcel reference, tracking number, route, last status and its date.'],
    ['How do I request a return or exchange?', 'Open the order’s after-sales options and check seller eligibility and charges. Keep a warehouse item out of international shipping while the request is pending.']
  ], guides[5]]
];
