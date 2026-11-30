export const officialGuide = 'https://oopbuy.com/pages/article-details/index?id=1739829963819945985'
export const calculator = 'https://oopbuy.com/estimation'
const listing = 'https://www.cnfanssp.com/AllProducts/6667.html'
const seller = 'https://weidian.com/item.html?itemID=7632511460'
const competitor = 'https://theweidianspreadsheet.com/tools/'
const qcResearch = 'https://finderqc.com/'

export const faq = [
  ['How do I use the Oopbuy spreadsheet?', 'Search the catalog or open a category. Review the CNFansSP listing, then open the Oopbuy link if it is available.'],
  ['How do I find an item by its Weidian ID?', 'Find the numeric itemID in the original Weidian URL. For Jersey-60 it is 7632511460. Use the full seller URL in Oopbuy to resolve the listing.'],
  ['How do I estimate Oopbuy shipping?', 'Open the Oopbuy estimator, select your destination and enter the parcel weight. Include packed dimensions when required by the shipping line.'],
  ['Where does the search box go?', 'Search opens the matching results page on CNFansSP. Start with a short phrase such as Jersey and refine it using the product name.'],
  ['What happens when I select a category?', 'The category opens its original CNFansSP page, where you can continue browsing current listings.'],
  ['Where do product pictures come from?', 'The cards load the main site’s images. Check the seller gallery and warehouse photos separately for the views you need.'],
  ['Where do I register for Oopbuy?', 'Use the Register button to open Oopbuy’s account form. The official form marks the invitation code as optional.'],
  ['Why are there two different numbers for Jersey-60?', '6667 is the CNFansSP page number. 7632511460 identifies the original Weidian listing.'],
  ['Can I paste a Taobao or 1688 link into Oopbuy?', 'Oopbuy supports links from Taobao, 1688 and Weidian. Paste the full seller URL and check the listing that opens.'],
  ['What if the Oopbuy product page is blank?', 'Open the seller page first. If it loads, paste its full URL into Oopbuy’s search and check that the correct item appears.'],
  ['How do I confirm the seller?', 'Compare the seller name and original link with the listing you saved before choosing a variant.'],
  ['How do I choose the correct size?', 'Use the seller’s measurements and compare them with a similar garment laid flat. Confirm whether measurements are in centimeters.'],
  ['When can I see Oopbuy QC photos?', 'After the item arrives and is processed at the warehouse, open User Center and Warehouse to review the available photos.'],
  ['What should I check in warehouse photos?', 'Match color, labels and visible construction to the order. Use any ruler photos to check the measurements that matter to you.'],
  ['What if warehouse photos show the wrong variant?', 'Use the order inquiry or official support to flag the mismatch before submitting the parcel. Include the selected option and the relevant photo.'],
  ['Can I combine several orders?', 'Oopbuy’s guide describes keeping received items in the warehouse and submitting them together. Check their arrival and storage status before combining.'],
  ['What is volumetric weight?', 'It expresses parcel size as a chargeable weight. A bulky package can be billed above its measured weight, depending on the line.'],
  ['Why can the final shipping charge differ from an estimate?', 'Packing changes dimensions and weight. Oopbuy’s guide says the final charge reflects the carrier’s measured parcel.'],
  ['Where can I track an international parcel?', 'Open the parcel in your Oopbuy account and use the tracking number and carrier information shown there.'],
  ['How do I ask about returns or exchanges?', 'Contact Oopbuy from the relevant order as soon as you spot an issue. Confirm the options and seller deadlines before shipping the item overseas.'],
  ['Does changing language translate seller titles?', 'The navigation changes language. Product names and category labels retain the main site’s original wording.'],
  ['Can a shipping line refuse a product?', 'Review the line’s category and destination restrictions in the estimator before planning your parcel.'],
]

export const articles = [
  ['oopbuy-spreadsheet', 'Oopbuy Spreadsheet Guide: Search, Shortlist and Buy', 'Follow a product from the catalog to the seller and agent.', [
    ['Start with a short search', 'Use a neutral term such as Jersey or open the matching category. Search takes you to CNFansSP, where the listed title and thumbnail help you make a shortlist. Keep the product URL together with any seller link you plan to revisit.'],
    ['Read the source page', 'Open Jersey-60 as a worked example. Its main site URL ends in 6667.html, and the detail page shows Weidian ID 7632511460. Record the marketplace and seller ID together so you can compare the same listing when you switch platforms.'],
    ['Confirm the order on Oopbuy', 'Follow the agent link from the source page. Before paying, match the listing, seller, variant and quantity with your shortlist. Budget separately for the purchase and the shipment you will arrange after warehouse receipt.'],
  ], [['CNFansSP example',listing],['Oopbuy ordering guide',officialGuide]]],
  ['weidian-link-converter', 'Oopbuy Link Converter: Verify a Weidian Product URL', 'Use the seller ID to confirm a converted link goes to the right item.', [
    ['Find the marketplace identifier', 'Start from the original seller link. On Weidian, itemID identifies the item. A number from a catalog page or a referral parameter serves a different purpose. For Jersey-60, the relevant source value is 7632511460.'],
    ['Open the published Oopbuy route', 'The source page links to an Oopbuy product route containing /product/weidian/7632511460. A converter can reconstruct a destination from a marketplace and item number. Check that the opened agent page still describes the same seller offer.'],
    ['Recover from a bad link', 'If a link shows a generic page or fails to import a product, open the original listing and paste its full URL into the Oopbuy search box. If the seller listing itself is unavailable, look for a separate active listing and compare its options before ordering.'],
  ], [['Original Weidian listing',seller],['Converter research',competitor],['Oopbuy ordering guide',officialGuide]]],
  ['qc-photos', 'Oopbuy QC Photos: A Warehouse Inspection Checklist', 'Compare the warehouse photos with your saved order.', [
    ['Keep your order reference', 'Save the chosen size, color, quantity and original seller listing as soon as you order. Keep them together with the item ID. This creates a clear reference when you see multiple similar items in the warehouse.'],
    ['Inspect the received item', 'Oopbuy’s workflow includes inspection and photos after warehouse receipt. Check confirming details first, such as color and labels, then inspect seams and visible damage. For sizing, use a measurement photo where offered and check how the ruler was positioned.'],
    ['Raise a clear inquiry', 'Point out the exact discrepancy and attach the relevant photo or original option. Ask what can be done while the item is still at the warehouse. Photos of other buyers’ orders can help you decide what to inspect, but the current order photos are the relevant evidence.'],
  ], [['Oopbuy ordering guide',officialGuide],['QC search research',qcResearch]]],
  ['shipping-calculator', 'Oopbuy Shipping Calculator: Compare Lines Before You Submit', 'Estimate a parcel with the same inputs on each available line.', [
    ['Start with the right destination', 'Choose the country or region you actually plan to ship to. Enter the parcel weight in grams and supply packed dimensions where requested. Run estimates using the same inputs when comparing lines.'],
    ['Compare restrictions as well as prices', 'Read the eligible product categories and parcel size limits before selecting a route. A cheaper option is only useful if it accepts the items and dimensions in your shipment. Compare any available destination and delivery details in the estimator.'],
    ['Recheck after packing', 'Use the warehouse packing figures once available. If you originally estimated a combined parcel, compare its measured size with the assumptions you used. The official guide says final shipping uses carrier-measured dimensions and weight.'],
  ], [['Oopbuy shipping estimator',calculator],['Oopbuy ordering guide',officialGuide]]],
  ['how-to-order', 'How to Order on Oopbuy from Weidian, Taobao or 1688', 'Walk through sourcing, warehouse receipt and parcel submission.', [
    ['Import a complete seller URL', 'Paste the seller link into Oopbuy or follow a catalog’s Oopbuy link. Review the item and configure the variant and quantity. If an imported option is unclear, compare it with the source listing and ask before submitting.'],
    ['Follow purchase and receipt', 'Watch the order in your account. The official guide describes an order inquiry option for questions during purchase. Once the warehouse has taken delivery and processed the item, review its record and any QC photos.'],
    ['Submit the parcel', 'Select the received items you want shipped together. Check the destination, available shipping lines and parcel details before you confirm. Keep the original item and parcel records available in case you need to ask about tracking later.'],
  ], [['Oopbuy ordering guide',officialGuide],['CNFansSP example',listing]]],
  ['warehouse-consolidation', 'Oopbuy Warehouse Consolidation: Plan a Combined Shipment', 'Decide what to ship together and when to compare alternatives.', [
    ['List the items you expect', 'Track which purchases have been received and which are still on the way. The Oopbuy guide describes viewing stored items in the warehouse section and submitting them together after receipt. Check the dates and storage status displayed in your account.'],
    ['Group compatible items', 'Use the shipping estimator to check whether all item categories can use the same line. Let dimensions inform the plan: one bulky item can change the quoted cost or prevent a parcel from meeting the line’s size limits.'],
    ['Compare one parcel with two', 'Estimate the combined package and the most practical split using the same destination. Consider the separate delivery experience and available packing figures alongside the price before deciding.'],
  ], [['Oopbuy ordering guide',officialGuide],['Oopbuy shipping estimator',calculator]]],
  ['volumetric-weight', 'Oopbuy Volumetric Weight: Why Parcel Dimensions Matter', 'Understand chargeable weight before comparing a bulky parcel.', [
    ['Understand the two measurements', 'Measured weight reflects the parcel on a scale. Volumetric weight represents the space it occupies through a calculation based on length, width and height. Check how the line handles both values when it gives a quote.'],
    ['Test a dimension change', 'For a parcel with bulky outer packaging, enter its packed dimensions in the official estimator. Compare with a realistic smaller box at the same weight, keeping the destination and line fixed. This isolates the effect of size.'],
    ['Reconcile the final charge', 'Check which weights and measurements appear on the submitted parcel. If the total differs from the estimate, compare the final dimensions and the selected line before asking Oopbuy about the charge.'],
  ], [['Oopbuy shipping estimator',calculator],['Oopbuy ordering guide',officialGuide]]],
  ['jersey-sizing', 'Oopbuy Jersey Finds: Check Size and Custom Options', 'Use the seller chart and warehouse photos to confirm a jersey order.', [
    ['Measure a garment you already own', 'Lay a similar jersey flat and measure the chest width and back length at the same points used in the seller’s chart. Check whether the chart uses width or circumference and compare like with like.'],
    ['Confirm customized details with the seller', 'The original Jersey-60 listing directs buyers to its picture details for custom jerseys. Check how a custom option is specified before ordering, then retain the exact size, lettering and number that you want.'],
    ['Review the received variant', 'Check labels, color and visible customization in the warehouse after receipt. If a key measurement or printed detail is unclear, ask about the item before including it in an overseas parcel.'],
  ], [['Original Jersey-60 listing',seller],['Oopbuy ordering guide',officialGuide]]],
  ['order-issue', 'Oopbuy Order Inquiry: What to Send About a Wrong Item', 'Document the mismatch clearly before the overseas shipment.', [
    ['Gather the order details', 'Record the order number, seller URL, exact selected variant and quantity. If the issue is a missing option, capture the relevant screen or seller detail and explain where it differs.'],
    ['Attach focused warehouse evidence', 'Use the clearest warehouse photo to show the wrong label, color or missing component. State what you expected and what the image shows. Keep the question in the relevant order so the agent can locate it.'],
    ['Confirm the available action', 'Ask whether the issue can be checked, corrected, exchanged or returned and what deadlines or charges apply. Wait for the order response before submitting the affected item for overseas shipment.'],
  ], [['Oopbuy ordering guide',officialGuide]]],
  ['shipping-tracking', 'Oopbuy Tracking: From Seller Dispatch to International Delivery', 'Identify which leg of the shipment your account is showing.', [
    ['Track the seller-to-warehouse leg', 'After purchase, the first delivery goes to the agent warehouse. In the order record, follow the purchase and inbound stages. Warehouse receipt means you can move on to checking the order after processing.'],
    ['Track the submitted parcel', 'Once you submit an international parcel, use the parcel record and carrier details shown in your account. Keep the parcel ID separate from each purchase order number, especially when shipping several items together.'],
    ['Ask with the right reference', 'If an update looks delayed, identify whether the item is still inbound or the parcel has already shipped overseas. Send the corresponding order or parcel ID and the last status shown when contacting Oopbuy.'],
  ], [['Oopbuy ordering guide',officialGuide]]],
].map(([slug,title,summary,sections,sources],index) => ({slug,title,summary,sections,sources,published: '2026-11-30',rank:index}))
