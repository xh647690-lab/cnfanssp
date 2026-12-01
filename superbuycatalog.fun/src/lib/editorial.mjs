const official = 'https://www.superbuy.com/en/page/';
const help = official + 'help/';
const guide = official + 'noviceguide/';
const catalog = 'https://www.cnfanssp.com/AllProducts/';
const jersey = catalog + '6667.html';
const competitor = 'https://repsheet.net/spreadsheet/superbuy';

export const articles = [
  {
    slug: 'superbuy-spreadsheet', title: 'How to use a Superbuy spreadsheet',
    summary: 'Find a listing, verify its source, and carry the right variant into an order.',
    sections: [
      ['Start with the catalog', 'Search by item type on CNFansSP, or open the relevant category. Keep the product detail URL so you can return to the exact card after comparing similar items.'],
      ['Identify the seller listing', 'Open the original marketplace link and confirm the seller, product title, and available variants. For Jersey-60, the catalog detail ends in 6667.html and the seller link carries itemID=7632511460.'],
      ['Review the imported order', 'Open the listing in Superbuy and compare the image, option, quantity, and current charge with the seller page. Keep a note of the chosen variant, especially when several options look similar.']
    ], sources: [['CNFansSP example listing', jersey], ['Superbuy user guide', guide], ['Repsheet keyword reference', competitor]]
  },
  {
    slug: 'superbuy-weidian-links', title: 'How to open Weidian links in Superbuy',
    summary: 'Keep the marketplace and item ID together when moving a listing between sites.',
    sections: [
      ['Copy the full seller URL', 'Start with the Weidian link shown on the CNFansSP product detail. For a standard Weidian item link, itemID identifies the listing. A store profile or search URL identifies a different page.'],
      ['Check the Superbuy import', 'Use the Superbuy button on the catalog detail when provided, or paste the original seller URL into Superbuy search. Compare the imported title and options with the source listing.'],
      ['Troubleshoot the source first', 'If the import is blank, reopen the original link. Note any seller-side message or missing variant. If the seller page is available and Superbuy still cannot import it, use official shopping enquiry with the original URL.']
    ], sources: [['CNFansSP Jersey-60', jersey], ['Superbuy user guide', guide], ['Weidian link troubleshooting', 'https://superbuytab.com/articles/superbuy-links-not-working/']]
  },
  {
    slug: 'superbuy-qc-photos', title: 'How to review Superbuy QC photos',
    summary: 'Check the warehouse photos against the variant and details you ordered.',
    sections: [
      ['Prepare a short checklist', 'Save the seller option label and size chart before ordering. Identify details that matter for this purchase, such as the size tag, measurements, color, or included accessories.'],
      ['Inspect the actual order', 'Open the inspection photos associated with your warehouse item. Compare the order variant with the visible label and garment details. Lighting and camera angle can affect how color or scale appears.'],
      ['Follow up on specific gaps', 'If a crucial detail is unreadable, identify the exact view or measurement you need and ask through Superbuy. Keep the order number and photo reference handy if the item appears different from the order.']
    ], sources: [['Superbuy inspection information', help + '#p4_55_helpId1172'], ['QC search topic reference', 'https://onlyfinds.net/qc/superbuy']]
  },
  {
    slug: 'superbuy-shipping-calculator', title: 'How to use the Superbuy shipping calculator',
    summary: 'Compare routes using the same destination, weight, and dimensions.',
    sections: [
      ['Enter one shipment scenario', 'Start with the destination and realistic estimates for the packed weight and dimensions. Record the inputs so that two route quotes describe the same parcel.'],
      ['Read the route details', 'Check each route’s published limits, estimated delivery window, and item restrictions. For bulky items, compare actual weight and the dimensional weight rule shown for the route.'],
      ['Update the estimate before paying', 'Replace guesses with the latest available package measurements. Check the amount and route shown when submitting the parcel, and record the assumptions behind your comparison.']
    ], sources: [['Superbuy shipping calculator', official + 'query/freight/'], ['Superbuy cost guide', official + 'guide/feecomposition/']]
  },
  {
    slug: 'superbuy-shipping-fees', title: 'Superbuy fees from item price to parcel',
    summary: 'Build a budget that includes each checkout stage and optional services.',
    sections: [
      ['Start with the product order', 'Write down the selected variant price, quantity, and domestic shipping shown at checkout. Use the live quote because the CNFansSP catalog price is a reference.'],
      ['Budget for the parcel', 'Add a freight estimate using the destination and likely packed measurements. List any packaging or inspection services you choose as separate line items.'],
      ['Reconcile currency and totals', 'Compare figures in one currency and check the payment screen for the actual amount. Replace the estimate with the final parcel charge when it becomes available.']
    ], sources: [['Superbuy cost breakdown', official + 'guide/feecomposition/'], ['Superbuy shipping calculator', official + 'query/freight/']]
  },
  {
    slug: 'superbuy-warehouse-storage', title: 'Managing items in the Superbuy warehouse',
    summary: 'Track incoming orders and plan one parcel around eligible items.',
    sections: [
      ['Review each arriving order', 'Match the warehouse entry to the order number and selected options. Open its inspection details and record any issue before choosing items for shipment.'],
      ['Set a decision date', 'Check the storage information for each item in your account. If you are waiting for another delivery, compare the displayed time remaining across the items you hope to ship together.'],
      ['Compare parcel options', 'Check whether the combined shipment meets the chosen route’s size and item rules. Compare one combined parcel with separate parcels using the same destination and packaging assumptions.']
    ], sources: [['Superbuy storage help', help + '#p118_119_helpId1439'], ['Superbuy shipping calculator', official + 'query/freight/']]
  },
  {
    slug: 'superbuy-packing-estimates', title: 'Superbuy parcel packing and weight estimates',
    summary: 'Decide which packaging to keep and revisit freight after measuring.',
    sections: [
      ['Identify bulky packaging', 'List items with rigid boxes or protective shells. Decide which packaging you need for protection, gifting, or resale before requesting changes.'],
      ['Compare weight and dimensions', 'A larger box may change which routes accept the parcel or how they calculate chargeable weight. Compare the dimensions as well as the scale weight.'],
      ['Give clear packing instructions', 'If asking Superbuy for help, specify which boxes to retain and which items need protection. Review the resulting measurements and route options before paying for the parcel.']
    ], sources: [['Superbuy shipping services', official + 'transport/'], ['Superbuy shipping calculator', official + 'query/freight/']]
  },
  {
    slug: 'superbuy-order-status', title: 'Reading Superbuy order and parcel status',
    summary: 'Find the right reference for seller orders, warehouse items, and parcels.',
    sections: [
      ['Identify the stage', 'Use the purchase order while the seller is preparing or sending the item. Once it reaches the warehouse, review the received item and inspection details in the account.'],
      ['Track the outgoing parcel', 'After international dispatch, use the parcel tracking number and the carrier shown for that shipment. Save the last visible scan and timestamp if the history stops updating.'],
      ['Send a focused enquiry', 'Give support the purchase order or parcel reference appropriate to the issue. Include the last displayed status, the date, and a specific question.']
    ], sources: [['Superbuy order status help', help + '#p0_14_helpId21'], ['Superbuy contact page', official + 'about/contactus/']]
  },
  {
    slug: 'superbuy-returns-refunds', title: 'Superbuy returns and refunds checklist',
    summary: 'Collect evidence and check the available action before shipping.',
    sections: [
      ['Document the discrepancy', 'Save the order number, selected option, seller description, and relevant warehouse photo. Describe exactly what differs, such as the printed size or the quantity received.'],
      ['Check the order’s available actions', 'Open the return or after-sales option on the order. Review eligibility, timing, and any fees that apply to that item before confirming a request.'],
      ['Keep the item out of the parcel while reviewing', 'If you are considering a return, check the available option while the item is in the warehouse. Keep a record of the request and review Superbuy’s response before making a shipping decision.']
    ], sources: [['Superbuy returns and refunds help', help + '#search_helpId145'], ['Superbuy contact page', official + 'about/contactus/']]
  },
  {
    slug: 'superbuy-taobao-1688-links', title: 'Taobao and 1688 links in Superbuy',
    summary: 'Check the marketplace, price basis, and quantity before importing.',
    sections: [
      ['Retain the source address', 'Save the original marketplace URL and selected variant. If a share link redirects, check that the final page shows the intended product and seller.'],
      ['Read the price basis', 'Look for minimum quantities, prices that change with quantity, and variant-specific charges. Confirm whether the displayed price applies to the unit or quantity you want.'],
      ['Compare the imported purchase line', 'Paste the seller link into Superbuy and compare the order quantity and selected option. If the listing does not import as expected, use Superbuy’s shopping enquiry with the seller link and the details you need.']
    ], sources: [['Superbuy user guide', guide], ['Superbuy product-link search', 'https://www.superbuy.com/'], ['Marketplace keyword reference', 'https://rep.tools/guides/superbuy-spreadsheet']]
  }
];

export const faq = [
  ['Where do I search for products?', 'Use the search box on this site to open matching results on CNFansSP. Try Jersey-60 as a sample.'],
  ['Where do categories and product cards lead?', 'Each category opens its corresponding CNFansSP category. Each product card opens the individual CNFansSP detail page.'],
  ['What is a Superbuy spreadsheet?', 'It is a product directory that helps you find seller links and review listings before opening a purchasing service.'],
  ['Where do I register for Superbuy?', 'Use the Register on Superbuy button to open Superbuy’s official registration entry.'],
  ['Which ID belongs to Jersey-60?', 'The original Weidian item is 7632511460. CNFansSP uses 6667 for its catalog detail page.'],
  ['How do I open a seller link in Superbuy?', 'Use the purchase button when provided, or paste the original product URL into Superbuy search.'],
  ['Can I paste a marketplace store link?', 'Use the exact product page to import a specific item and compare its options.'],
  ['What if a product import is blank?', 'Reopen the seller URL and verify the item is still listed. Then try the original link in Superbuy or send it to shopping enquiry.'],
  ['How do I choose a size?', 'Check the seller measurements against a similar garment you own and note the units and measuring points.'],
  ['Where can I confirm the current price?', 'Open the seller listing and review the selected option and current quote in Superbuy.'],
  ['What should I check before ordering from 1688?', 'Confirm the selected variant, any minimum order quantity, and the price for your requested quantity.'],
  ['What costs should I budget for?', 'Record the item cost, domestic shipping if shown, international shipping, and any optional services you select.'],
  ['When can I view my warehouse inspection photos?', 'Open the warehouse or order entry after the item has been received and inspection information appears.'],
  ['What should I look for in a QC photo?', 'Compare the label, visible details, and condition with your order. Request a specific view when an important detail is unclear.'],
  ['Where can I check storage time?', 'Open the warehouse entry and consult the storage information that Superbuy displays for the item.'],
  ['Can I combine multiple purchases?', 'Review the warehouse items available for shipment together and check the route limits for the combined parcel.'],
  ['How do I estimate international shipping?', 'Use Superbuy’s shipping calculator with the destination and estimated packed weight and dimensions.'],
  ['Why might the parcel quote change after packing?', 'Measured package dimensions and weight may differ from the figures used in the original estimate.'],
  ['What is dimensional weight?', 'It is a size-based weight figure. Check the calculation and chargeable-weight rule published for the selected route.'],
  ['Where can I check delivery restrictions?', 'Read the item and package restrictions for your destination and intended route before submitting the parcel.'],
  ['How do I track a shipped parcel?', 'Open the parcel in Superbuy and use its tracking number with the listed carrier.'],
  ['What should I do if the item differs from my order?', 'Save the order reference and relevant photos, and review the available after-sales options before submitting the parcel.'],
  ['Where can I check return eligibility?', 'Check the available return or after-sales options for your order, including its deadline and any displayed fees.'],
  ['What should I include in a support enquiry?', 'Give the order or parcel reference, the last visible status, and the specific question you need answered.']
];
