const help = 'https://www.lovegobuy.com/article/index?article_id=';
export const sources = {
  buy: ['LoveGoBuy purchasing guide', help + '10003'],
  costs: ['LoveGoBuy cost breakdown', help + '10019'],
  estimate: ['LoveGoBuy shipping estimator', 'https://m.lovegobuy.com/shipping/estimation/index'],
  storage: ['LoveGoBuy warehouse storage FAQ', 'https://lovegobuy.com/article/index?article_id=10075'],
  consolidation: ['LoveGoBuy consolidation guide', help + '10093'],
  example: ['CNFansSP Jersey-60 listing', 'https://www.cnfanssp.com/AllProducts/6667.html'],
  converter: ['LoveGoBuy Finder link converter guide', 'https://www.lovegobuyfinder.com/link-converter/'],
  qc: ['LoveGoBuy Findsheet QC and buying guide', 'https://lovegobuyfindsheet.com/guide/how-to-buy/'],
  aftersales: ['LoveGoBuy product-page return guidance', 'https://www.lovegobuy.com/product?id=614560951833&shop_type=taobao'],
};

const article = (slug, title, description, sections, references) => ({
  slug, title, description, sections, references, published: '2026-12-01',
});

export const articles = [
  article('lovegobuy-spreadsheet', 'How to use a LoveGoBuy spreadsheet', 'Find a product in CNFansSP and carry the correct seller listing into LoveGoBuy.',
    [
      ['Start with a broad query', 'Search CNFansSP by a product type such as jersey or hoodie. If the results are too broad, open the matching category first and compare several product pages. Save the detail link for each candidate so you can return to the exact listing.'],
      ['Match the two IDs', 'Jersey-60 is on CNFansSP page 6667. Its seller listing is Weidian item 7632511460. Copy the full original seller URL so the marketplace and product ID stay together. A title can be shared by several sellers, so compare the seller, item ID and chosen variant.'],
      ['Check the order on LoveGoBuy', 'Open the LoveGoBuy buy link when available or paste the seller URL into its search box. Verify the imported variant, stock and item subtotal. Keep the CNFansSP page handy for reference and use the agent listing for the current terms before you pay.'],
    ], ['example', 'buy', 'qc']),
  article('how-to-buy-on-lovegobuy', 'How to buy on LoveGoBuy, from link to parcel', 'Follow the order from seller link through warehouse inspection and international dispatch.',
    [
      ['Before paying for the item', 'Paste a full Taobao, Tmall, Weidian or 1688 listing URL into LoveGoBuy. Check the seller, colour, size and quantity. For a size or set that is labeled ambiguously, ask support or clarify in the order notes before the agent buys it.'],
      ['When the order arrives', 'Open the warehouse item and compare the inspection photos with the selected variant. Check labels, count pieces in a set, and look at areas that would affect use. If a problem appears, contact support with the order reference while the item is at the warehouse.'],
      ['When the item is ready to ship', 'Select the warehouse items to send, check the delivery address, compare the available routes and review the parcel total before paying. After dispatch, save the parcel reference and monitor the Parcels page for updates.'],
    ], ['buy', 'qc']),
  article('lovegobuy-qc-photos', 'LoveGoBuy QC photos: what to check', 'Use warehouse photos to check the received item before approving international shipping.',
    [
      ['Open the inspection for your order', 'Seller photos describe the listing. Use the photos attached to your warehouse item to check what arrived. Open the full images and match the item and option against the order before looking for defects.'],
      ['Check the angles that matter', 'For clothing, compare the front, back, labels and seams. For shoes, compare both shoes, labels and soles. When measurements matter, look for a straight, fully visible tape placement and compare it with the same measurement on a piece you already own.'],
      ['Request specific evidence', 'If a detail is unclear, name it precisely when contacting support. For instance, ask for a photo of the size tag and a flat chest measurement from seam to seam. If the item differs from the order, keep the photos and report the discrepancy before dispatch.'],
    ], ['buy', 'qc']),
  article('lovegobuy-link-converter', 'LoveGoBuy link converter: Weidian, Taobao and 1688', 'Identify the marketplace and seller listing before importing a product.',
    [
      ['Start with the full seller URL', 'Open a short or shared link to find its original product page. A Weidian URL commonly shows itemID, Taobao commonly uses id, and a 1688 listing typically carries the offer number in its path. Keep the marketplace with the number.'],
      ['Import the listing', 'The official purchasing guide describes pasting a seller URL into LoveGoBuy search. A converter can help when you only have a link from another agent. For the sample on CNFansSP, the LoveGoBuy product route identifies the marketplace as weidian and uses 7632511460 as the product ID.'],
      ['Verify after conversion', 'A product link identifies a listing, while settings such as size or colour may still need to be selected manually. Check the seller and variant before ordering. If the short link is broken, return to the original CNFansSP detail or ask for the full seller URL.'],
    ], ['buy', 'converter', 'example']),
  article('lovegobuy-shipping-calculator', 'How to use the LoveGoBuy shipping calculator', 'Compare route estimates using the same destination, item category and package inputs.',
    [
      ['Collect comparable inputs', 'Choose the destination and item category, then enter weight and the dimensions of the outer box. Use measured parcel dimensions where available. When the order is still with the seller, label any estimates so you can update them after packing.'],
      ['Compare routes on the same basis', 'For each available route, record the quoted price, package limits and any item restrictions shown. Enter the same parcel details for each comparison. An option that disappears after changing the box size may have a size or weight limit.'],
      ['Update the estimate before dispatch', 'Use the warehouse measurement to refresh the comparison. Review the final price shown by the agent after any packing options, and check that the selected route can carry every item in the parcel.'],
    ], ['estimate', 'costs']),
  article('lovegobuy-volumetric-weight', 'LoveGoBuy volumetric weight explained', 'See how package dimensions can affect billed weight and what to compare before shipping.',
    [
      ['Use the route’s own divisor', 'Dimensional weight is the parcel’s length multiplied by width and height, divided by the factor shown for that route. Use centimetres if the calculator uses centimetres. A 40 × 30 × 20 cm parcel is 24,000 cm³. At a divisor of 6,000 it works out to 4 kg before any rounding.'],
      ['Check the billed weight', 'If that parcel actually weighs 2 kg, a route billing the greater of actual and dimensional weight would use 4 kg in this example. Divisors and rounding can vary. Read the rule alongside the displayed price for the selected route.'],
      ['Compare packaging scenarios', 'If appropriate for the contents, compare the original dimensions with compact packing. Evaluate both delivery cost and protection. Confirm measured dimensions and billed weight in the final quote before submitting the parcel.'],
    ], ['estimate', 'costs']),
  article('lovegobuy-warehouse-consolidation', 'LoveGoBuy warehouse and parcel consolidation', 'Plan which warehouse items to ship together and when to compare separate parcels.',
    [
      ['Track arrival dates per order', 'Record the stored date and review the warehouse deadline shown for each item. Orders from different sellers may arrive on different days. If one item is delayed, check the oldest item’s remaining time before waiting for everything.'],
      ['Build a parcel in the warehouse', 'Once the items you plan to send have cleared inspection, select them together and compare available routes. Check whether any item changes the eligible parcel category, size or weight.'],
      ['Compare one parcel with two', 'Run estimates for a single package and for separate packages using the same destination. If a combined box exceeds a route limit, compare different packing and grouping options. Save the parcel reference for each package you submit.'],
    ], ['storage', 'consolidation', 'estimate']),
  article('lovegobuy-shipping-cost', 'LoveGoBuy shipping cost and order budget', 'Track item charges and international parcel charges in a single budget.',
    [
      ['Record the item subtotal', 'Start with product price, chosen quantity and domestic shipping from the seller to the warehouse. Keep a record of what the agent quotes at the item stage. Compare identical variants when evaluating prices across several listings.'],
      ['Add a separate parcel estimate', 'Choose your destination and enter the likely package measurements in the official estimator. Include optional packing or services only if you plan to use them. If several items share a parcel, keep the parcel estimate separate from each item subtotal.'],
      ['Reconcile the displayed total', 'Replace the initial estimate with the warehouse quote before sending. Check the selected route, displayed charges and any charges shown separately in checkout. Use the order and parcel receipts to reconcile what you paid.'],
    ], ['costs', 'estimate', 'buy']),
  article('lovegobuy-parcel-tracking', 'LoveGoBuy parcel tracking after dispatch', 'Find the right parcel reference and make a useful support request if scans stop.',
    [
      ['Identify the shipment stage', 'Before international dispatch, use the order or warehouse record to follow the seller-to-warehouse leg. After you submit an international shipment, open the Parcels page and select the package that contains the item.'],
      ['Save the tracking details', 'Record the parcel ID, tracking number, carrier and latest scan date. If you split your order into multiple packages, save a separate record for each. Use the carrier shown on that parcel for a second tracking view when available.'],
      ['Contact support with a specific update', 'If the status looks inconsistent, share the parcel ID, last scan, destination and any action the carrier requested. Ask whether LoveGoBuy needs more information from you. Keep screenshots of the parcel record and the latest carrier status.'],
    ], ['buy']),
  article('lovegobuy-returns-exchanges', 'LoveGoBuy returns and exchanges before shipping', 'Prepare the information support needs to review a warehouse discrepancy.',
    [
      ['Check the terms on your item', 'Open the item and order record as soon as you see a discrepancy. Read the return terms and applicable deadline shown for that listing. A seller’s requirements and the available agent actions can depend on the order and its current stage.'],
      ['Document the mismatch', 'Save your order ID, the chosen size or colour, and the warehouse photos that show the difference. State whether you want a return or an exchange and, for an exchange, specify the exact replacement variant.'],
      ['Wait for the order to reflect the outcome', 'Check what support confirms about eligibility, fees and the next action. Keep the affected item out of any parcel while you wait for resolution. If a replacement arrives, review the new warehouse photos before sending it internationally.'],
    ], ['buy', 'aftersales', 'qc']),
];

export const faqGroups = [
  ['Catalog & links', [
    ['Where does the catalog search go?', 'Search submits your keywords to CNFansSP. Try a broad product word such as “jersey,” then narrow the results on the main site.'],
    ['Where do category buttons open?', 'Each category opens the matching CNFansSP category. The full catalog link opens All Products.'],
    ['Where does a product card open?', 'Each card links to the original CNFansSP detail page, where you can review the product and its seller URL.'],
    ['Which ID belongs to Jersey-60?', 'The Weidian item ID is 7632511460. CNFansSP uses 6667 for the directory page.'],
    ['Which seller marketplaces can I import?', 'LoveGoBuy’s purchasing guide describes importing Taobao, Tmall, 1688 and Weidian product links.'],
    ['What if the direct buy link fails?', 'Copy the original seller URL from CNFansSP and paste it into the search box on LoveGoBuy. Match the seller and item before ordering.'],
  ]],
  ['Account & purchase', [
    ['Where do I register?', 'Use Sign up in the header to open the LoveGoBuy registration route.'],
    ['How do I place an order from CNFansSP?', 'Open the listing, identify the seller URL, import it into LoveGoBuy and confirm the variant and item subtotal.'],
    ['What do I verify on the agent listing?', 'Check the marketplace, seller, colour, size, quantity and current availability before payment.'],
    ['How do I pick a clothing size?', 'Compare the seller’s garment measurements with a similar garment you own. Check the units and where the seller measured.'],
    ['When do I pay international shipping?', 'The international parcel is submitted separately after the items reach the warehouse. Confirm the amount shown when selecting a route.'],
    ['What can change the order total?', 'Quantity, domestic shipping, optional services and the international route can affect the total. Review each quote when it becomes available.'],
  ]],
  ['Warehouse & inspection', [
    ['Where are my order’s QC photos?', 'Open the received item in the LoveGoBuy warehouse to find its inspection photos.'],
    ['How do I use those photos?', 'Match the item and options to your order. Check tags, seams, visible damage and the number of pieces received.'],
    ['Can I ask for a clearer inspection photo?', 'Contact support with the item reference and identify the exact angle, tag or measurement that you need to see.'],
    ['How do I request a return or exchange?', 'Check the terms for the item and contact support with the order ID, selected variant and photos while it is still in the warehouse.'],
    ['Where do I find the storage deadline?', 'Check the stored date and deadline in the warehouse and review LoveGoBuy’s storage FAQ.'],
    ['Can several orders go in one parcel?', 'You can select multiple eligible warehouse items together. Compare routes and parcel limits before submitting them.'],
  ]],
  ['Shipping & tracking', [
    ['What inputs does the shipping calculator need?', 'Use the destination, item category, parcel weight and dimensions to compare route estimates.'],
    ['What is volumetric weight?', 'It uses outer-box length × width × height divided by the route’s factor. Check the factor shown for the route you are comparing.'],
    ['What if a route is unavailable?', 'Review parcel dimensions, weight, destination and item restrictions. Recheck the calculator using confirmed package measurements.'],
    ['How do I compare one parcel and two?', 'Quote both configurations with the same destination and item categories, then compare costs and the eligible routes.'],
    ['Where is the international tracking number?', 'Open the shipment in the LoveGoBuy Parcels page after dispatch to check its tracking details.'],
    ['What should I include in a tracking request?', 'Send support the parcel reference, tracking number, last recorded scan and the date you noticed the issue.'],
  ]],
];
