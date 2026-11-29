export const official = 'https://www.litbuy.com/';
export const help = 'https://litbuy.com/help';
export const catalogue = 'https://www.cnfanssp.com/AllProducts/';
const converter = 'https://litbuy.tools/en/link-converter/';
const orderGuide = 'https://litbuy.tools/en/how-to-order-from-china/';
const qcGuide = 'https://litbuywithqc.com/';
const shippingGuide = 'https://litbuydeals.com/tools/';

export const faqs = [
  ['What is the LitBuy spreadsheet?', 'It is a browsing interface for the cnfanssp catalogue. Open a listing on cnfanssp to review its product information before deciding whether to order.'],
  ['How do I find an item?', 'Search by product name or a short product description. The search form opens the matching results directly on cnfanssp.'],
  ['Where can I see product categories?', 'Use the Categories page to open a matching cnfanssp category, or browse the full catalogue with its own filters.'],
  ['Where can I register for LitBuy?', 'The Sign up button opens the LitBuy registration route. It uses the official domain and contains no invitation code.'],
  ['How do I order through LitBuy?', 'Copy the original seller URL, open LitBuy, and use its product search. Review the seller, variation and amount on the resulting product page before submitting an order.'],
  ['Which seller links can I use?', 'Start with the full product URL from Taobao, Weidian or 1688. A shop homepage or an image URL usually lacks the item information needed to open a specific listing.'],
  ['Why does searching by a product ID return nothing?', 'The catalogue search can miss IDs that only appear in a marketplace URL. Try the product name, and confirm the marketplace and seller before using the numeric ID elsewhere.'],
  ['Why does the agent show another version?', 'A seller may have replaced the listing, or the pasted link may identify a different marketplace or seller. Compare the source URL and selected variation.'],
  ['How do I check a size?', 'Compare the seller’s measurements for your chosen variant with a similar garment you own. Check whether the listing uses body measurements or flat garment measurements.'],
  ['What are QC photos?', 'QC means quality control. Warehouse inspection photos can help check the variant, visible condition and labels after the order arrives.'],
  ['Can I use older QC photos to judge my order?', 'Use earlier photos to identify typical details. Check the pictures taken for your own warehouse order before sending your parcel.'],
  ['What if the warehouse item differs from the listing?', 'Save the listing, variant and warehouse photos. Open the relevant order and check LitBuy’s after-sales options before requesting international dispatch.'],
  ['Why can the product price change?', 'Seller pricing, stock and variant surcharges can change. Review the live checkout amount and currency for your chosen option.'],
  ['What costs should I compare before ordering?', 'Check the item subtotal, domestic shipping, agent charges if shown, international freight and any destination charges separately.'],
  ['How can I estimate international shipping?', 'Use the LitBuy freight estimator with the destination and parcel measurements. Recheck the amount after the warehouse records the packed size and weight.'],
  ['Why are parcel dimensions important?', 'Some routes bill by dimensional weight. A large but light parcel may cost more to send than its scale weight suggests. Check how your chosen route calculates it.'],
  ['Should I consolidate several items?', 'Compare a combined parcel against separate shipments. Include packaging size, route limits and the item arrival dates when comparing.'],
  ['How long can an item stay in the warehouse?', 'Check the Storage Period page in the LitBuy Help Center and the date shown for that individual order. Plan around the earliest deadline when combining items.'],
  ['How can I track a parcel?', 'Open the shipment in your LitBuy account and compare the tracking number and status with the carrier’s tracking page.'],
  ['What if tracking has not updated?', 'Record the latest scan and date. Check the selected route’s published timing and contact LitBuy support with your parcel ID if it goes beyond that guidance.'],
  ['Can I return or exchange an item?', 'Eligibility depends on the order, seller terms, timing and warehouse status. Check the relevant LitBuy Help Center rule and the options visible inside the order.'],
  ['Where should I check restricted items?', 'Read LitBuy’s Prohibited Items guidance, then review restrictions for the destination and shipping line before buying.'],
];

export const guides = [
  {
    slug: 'litbuy-spreadsheet', title: 'How to Use a LitBuy Spreadsheet', source: qcGuide, keyword: 'LitBuy spreadsheet',
    intro: 'A spreadsheet is a starting point for comparing products. The useful part is the path from a catalogue entry to the original seller and the exact variation you intend to buy.',
    sections: [
      ['Start with a specific search', 'Use a product type plus one distinguishing detail, such as jersey size, material or closure type. Open the cnfanssp result and compare its images with the description. A short search will usually be easier to refine than a full product title.'],
      ['Keep the original listing', 'Copy the marketplace URL shown on the detail page if available. Record the item title, marketplace, seller and chosen variation together. If a new listing replaces an old one, these fields give you something concrete to compare.'],
      ['Check what you will actually pay', 'Open the URL in LitBuy and reselect the variation. Use the amounts in the agent order screen for the item decision. Review freight independently, because the packed parcel can differ in size and weight from the original estimate.'],
    ],
  },
  {
    slug: 'how-to-order', title: 'How to Order with LitBuy', source: orderGuide, keyword: 'how to order with LitBuy',
    intro: 'An agent order includes a seller purchase and a separate international shipment. Check the details at each stage, especially on a first order.',
    sections: [
      ['Prepare the seller URL', 'Start with the full Taobao, Weidian or 1688 product page. Paste it into LitBuy and compare the returned listing with the original. Enter the variant and quantity only after confirming the live price.'],
      ['Review the warehouse order', 'When the parcel arrives at the warehouse, compare the inspection photos against the seller listing and your selected size and color. Keep the order reference handy if you need to ask about a discrepancy.'],
      ['Create your international parcel', 'Select the approved warehouse items, enter the destination and compare the currently available routes. Check the final delivery address and packed dimensions before submitting. Save both the product order and shipment references.'],
    ],
  },
  {
    slug: 'litbuy-qc-photos', title: 'LitBuy QC Photos Checklist', source: qcGuide, keyword: 'LitBuy QC photos',
    intro: 'Warehouse photos are most useful when you have a list of things to check, plus a clear record of the variation you ordered.',
    sections: [
      ['Check the identity of the item', 'Start with the color, label and any features that distinguish the variation. Compare the front and back when both are visible, and check quantity or accessories for multi-piece orders.'],
      ['Look for condition and measurement evidence', 'Inspect seams, closures and surfaces that can show visible damage. If there is a measurement photo, check that its starting point matches the seller chart. Perspective and lighting can affect what you see.'],
      ['Document a mismatch before dispatch', 'Save the original listing and identify the exact photo that shows the issue. Send a specific request through the order, such as verification of the size label. Check the available after-sales options while the item is at the warehouse.'],
    ],
  },
  {
    slug: 'shipping-calculator', title: 'How to Use the LitBuy Shipping Calculator', source: shippingGuide, keyword: 'LitBuy shipping calculator',
    intro: 'A good freight comparison uses the same destination, items and parcel assumptions for each route.',
    sections: [
      ['Enter the destination and parcel assumptions', 'Choose your country and any destination fields requested by the estimator. Use a plausible packed weight and enter carton measurements where supported. Record which inputs were estimates.'],
      ['Compare the details behind the price', 'Read the current billing method, limits and terms. If taxes, insurance or a remote-area surcharge appear separately, record them on separate lines so the quotes stay comparable.'],
      ['Replace estimates with warehouse measurements', 'When packing information is available, compare the routes again with the measured values. Keep the estimate and final quote so you can tell which input changed and why the selected route costs what it does.'],
    ],
  },
  {
    slug: 'link-converter', title: 'LitBuy Link Converter Guide', source: converter, keyword: 'LitBuy link converter',
    intro: 'Link conversion only works reliably when you can identify both the marketplace and the product ID from the original listing.',
    sections: [
      ['Expand shared links', 'Open the shared URL first and copy the full product address once it resolves. Keep the original seller URL in your notes. Avoid hand-editing the numeric ID without knowing which marketplace it belongs to.'],
      ['Identify the marketplace and item', 'A Weidian item URL commonly uses an itemID parameter, Taobao uses an id parameter and 1688 can show the number in an offer path. The same digits on two different platforms can point to different products.'],
      ['Validate the resolved page', 'Check that LitBuy displays the expected title, seller and variant. Review the resulting URL for any referral parameters, particularly with third-party tools. A generated link does not establish that a seller still has the item in stock.'],
    ],
  },
  {
    slug: 'weidian-links', title: 'How to Open Weidian Links in LitBuy', source: converter, keyword: 'Weidian to LitBuy',
    intro: 'A Weidian product page and a shop homepage serve different purposes. Start from the page for the specific item you want.',
    sections: [
      ['Find the original item link', 'Open the seller listing and look for item.html with an itemID in the URL. If a shared link opens a shop, locate the specific product again instead of using a shop number as the item ID.'],
      ['Confirm the item after pasting', 'Compare the LitBuy result with the original seller photos and options before ordering. If the agent cannot load the item, check whether the original works or whether the seller has posted a replacement.'],
      ['Verify size and availability', 'Seller descriptions may cover several versions in one listing. Review selected variants and current stock in the agent interface. Keep a record of the exact listing and size for your later warehouse inspection.'],
    ],
  },
  {
    slug: 'taobao-links', title: 'How to Order from Taobao through LitBuy', source: 'https://litbuy.tools/en/how-to-order-from-taobao/', keyword: 'Taobao to LitBuy',
    intro: 'Taobao share links can look different from their final product pages. Confirm the product first so the agent order uses the intended item.',
    sections: [
      ['Capture the complete item page', 'Resolve the share link before copying and look for the listing ID on the resulting Taobao or Tmall page. If the share opens a search page, locate and open the product itself.'],
      ['Read the variant labels in context', 'Use the seller photos and size chart to interpret similar variant names. A color option can also change the included accessories or price. Check the selected option and quantity when the final subtotal appears.'],
      ['Keep a seller record', 'Save the product link, selected variation and any chart needed for QC. If the agent result appears incomplete, use the original listing to help support identify which field needs checking.'],
    ],
  },
  {
    slug: '1688-links', title: 'How to Check a 1688 Listing Before Ordering', source: orderGuide, keyword: '1688 to LitBuy',
    intro: 'An 1688 offer may show several purchase quantities or prices. Read the actual variant and quantity rules before comparing the headline price.',
    sections: [
      ['Use the offer URL', 'Find the listing address that includes the offer number. Keep the shop name alongside it, especially when similar suppliers appear in the same search results.'],
      ['Read the quantity and specification fields', 'Check whether the current offer uses a minimum order or tier prices. Compare the unit you will receive, such as one piece versus a set, and verify how the selected options affect the total.'],
      ['Compare the result inside LitBuy', 'Enter the offer URL and check the agent’s returned quantity and pricing fields. Ask support if a tier or specification is unclear, since the visible headline figure alone does not tell you the cost of your intended order.'],
    ],
  },
  {
    slug: 'warehouse-consolidation', title: 'LitBuy Warehouse and Parcel Consolidation', source: help, keyword: 'LitBuy warehouse storage',
    intro: 'Combining orders can simplify delivery. The decision depends on warehouse deadlines, final parcel size and the shipping lines available for all included goods.',
    sections: [
      ['List the items and deadlines', 'Record order references, QC status and the storage deadline shown in the account. When waiting on another item, compare its expected arrival with the earliest deadline in the group.'],
      ['Compare one parcel with smaller parcels', 'Estimate packed size and route eligibility for both arrangements. Include required packaging and check whether any item narrows the shared route options. A single carton may use a different billing tier.'],
      ['Review the packed parcel', 'Make sure the shipment includes every approved item and that the address and contact information match your destination. Preserve the packing record and parcel reference in case you need help after dispatch.'],
    ],
  },
  {
    slug: 'parcel-tracking', title: 'How to Track a LitBuy Parcel', source: help, keyword: 'LitBuy parcel tracking',
    intro: 'Use the international parcel number and keep the shipment history in one place so a support request includes the information needed to investigate.',
    sections: [
      ['Find the shipment reference', 'Open the international shipment in LitBuy. Copy the carrier and tracking number from the parcel record, since a marketplace order number is for a different leg of the trip.'],
      ['Compare current events', 'Check the carrier page and confirm the date and location of the latest scan. If a local carrier takes over, look for a linked local tracking number before assuming the original reference has stopped updating.'],
      ['Escalate with the right details', 'If the status exceeds the route guidance, use the account’s support channel. Include the parcel ID, carrier, latest event and date. Keep screenshots for issues such as a delivery scan that you cannot reconcile with the destination.'],
    ],
  },
];
