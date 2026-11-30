import { catalog } from './upstream.mjs';

const official = 'https://www.superbuy.com/en/';
const tutorial = official + 'page/guide/shoppingagent/';
const freight = official + 'page/query/freight/';
const sample = 'https://www.cnfanssp.com/AllProducts/6667.html';

export const guides = [
  {
    slug: 'superbuy-spreadsheet',
    title: 'How to use a Superbuy spreadsheet',
    summary: 'Find a listing, verify the original seller and carry the right product link into Superbuy.',
    source: catalog,
    steps: [
      ['Find a listing', 'Search the catalog by a product term such as Jersey. Open the product card to check its title, photos and listed price on CNFansSP.'],
      ['Match the seller link', 'Open the source shop from the detail page and compare the photos and variants. A catalog page number identifies the catalog entry, while the seller item number identifies the marketplace listing.'],
      ['Open the buying page', 'Use the Superbuy option on the product page when available. Before selecting a variant, confirm the resulting listing matches the original seller and the intended item.']
    ]
  },
  {
    slug: 'weidian-to-superbuy',
    title: 'How to open a Weidian link in Superbuy',
    summary: 'Identify a Weidian item ID and check that Superbuy imports the same listing.',
    source: sample,
    steps: [
      ['Copy the full listing URL', 'Open the seller listing and copy the address containing itemID. For the Jersey-60 example, the Weidian ID is 7632511460. The CNFansSP detail is catalog entry 6667.'],
      ['Check the imported listing', 'Paste the seller URL into the Superbuy product search or use the Superbuy link from the source detail. Match the title, seller and variant information.'],
      ['Handle a blank result', 'Reopen the original seller page and verify the URL and item ID. If the import still fails, use Superbuy support to check whether the item is eligible.']
    ]
  },
  {
    slug: 'qc-photo-checklist',
    title: 'What to check in Superbuy QC photos',
    summary: 'Use warehouse photos to check size labels, variants and visible condition before forwarding.',
    source: official,
    steps: [
      ['Compare against your order', 'Open the warehouse entry and check color, size labels and count against the variant you ordered. For clothing, inspect the visible seams, front and back.'],
      ['Ask for a missing view', 'If a label or a measurement matters and is unclear, ask Superbuy what additional photo or measurement options apply to the item.'],
      ['Resolve differences early', 'Keep the seller description and photos handy. Discuss a discrepancy with customer service while the item is still at the warehouse and check the order’s after-sales options.']
    ]
  },
  {
    slug: 'shipping-calculator',
    title: 'How to estimate Superbuy shipping',
    summary: 'Compare destinations, parcel measurements and eligible shipping lines.',
    source: freight,
    steps: [
      ['Enter the destination', 'Select the delivery country and identify the product category as the calculator requests. Compare only routes that accept the item type.'],
      ['Measure the packed parcel', 'Enter the packed parcel weight and dimensions, since the shipping line may use a volumetric charge. Retail product weight excludes packaging.'],
      ['Compare the final options', 'Compare eligible lines by price, dimension limits and available tracking. Recheck the estimate after the warehouse has packed the parcel.']
    ]
  },
  {
    slug: 'shopping-costs',
    title: 'Superbuy costs from listing to delivery',
    summary: 'Estimate the seller total and international parcel charges separately.',
    source: tutorial,
    steps: [
      ['Start with the seller total', 'Note the selected variant price and any domestic delivery charge to the warehouse. Check which currency appears at checkout.'],
      ['Estimate parcel forwarding', 'Use the expected packed size and weight to estimate the second payment. Allow room for changes to packaging and any extra services you select.'],
      ['Check charges at each step', 'Review the order confirmation and later parcel quote separately. The parcel quote depends on the route, destination and final package.']
    ]
  },
  {
    slug: 'product-link-not-loading',
    title: 'Troubleshooting a Superbuy link that will not load',
    summary: 'Check the seller URL, item ID and import result before contacting support.',
    source: official + 'page/shoppingagent/',
    steps: [
      ['Open the seller page', 'Confirm you have a product detail URL. A store page or category page may open successfully without identifying a specific item.'],
      ['Try the original URL', 'Copy the seller URL into the official search field. Check that its marketplace and item ID match the catalog entry.'],
      ['Confirm availability', 'If the seller page works but the Superbuy import still shows an empty product, ask support whether the listing is supported or available before placing an order.']
    ]
  },
  {
    slug: 'warehouse-and-parcels',
    title: 'From Superbuy warehouse receipt to parcel delivery',
    summary: 'Understand when to check arrival and when to submit a parcel.',
    source: official + 'page/noviceguide/',
    steps: [
      ['Track warehouse arrival', 'Check your order status after the seller ships domestically. When the warehouse receives the parcel, match each item to its own order entry.'],
      ['Review inspection details', 'Look at the inspection record and photos. Confirm item counts and any packaging preferences before combining orders.'],
      ['Submit the parcel', 'Select ready items, review the delivery address, and choose an eligible route. Keep the parcel reference to check tracking afterward.']
    ]
  },
  {
    slug: 'size-and-variant',
    title: 'How to verify size and color before a Superbuy order',
    summary: 'Compare seller measurements, labels and checkout selections.',
    source: tutorial,
    steps: [
      ['Read the chart units', 'Check whether the seller provides garment dimensions or body dimensions. Compare the marked measurement points to those on a garment that fits you.'],
      ['Match the selected variant', 'Check the photos and options for the exact seller color and size. Similar thumbnails can correspond to different combinations.'],
      ['Review the order record', 'Confirm the variant and quantity at checkout. Keep a copy of the seller size chart for checking labels and measurements after warehouse delivery.']
    ]
  },
  {
    slug: 'returns-and-refunds',
    title: 'How to handle a Superbuy order discrepancy',
    summary: 'Gather order evidence and check the applicable after-sales process.',
    source: official + 'page/help/',
    steps: [
      ['Document the issue', 'Save the product URL, order number, selected variant and clear photos of the issue. Include the delivery stage when describing the discrepancy.'],
      ['Check the order options', 'Use the help center or your order page to find the applicable after-sales process. Seller terms and order status can change what options are available.'],
      ['Wait for a decision before forwarding', 'Coordinate with customer support if inspection reveals a concern. Check any required deadline, return cost and seller approval before deciding whether to ship.']
    ]
  },
  {
    slug: 'marketplace-link-ids',
    title: 'How to read marketplace item IDs in a spreadsheet',
    summary: 'Keep the source marketplace and item number together when saving links.',
    source: sample,
    steps: [
      ['Identify the source', 'Look at the seller website domain from the catalog detail. Record that domain alongside the item number, since marketplaces use their own identifiers.'],
      ['Keep the catalog URL', 'Save the catalog detail URL if you want to return to its images and purchase options. For Jersey-60 that path is /AllProducts/6667.html.'],
      ['Save the seller URL separately', 'Keep the original URL for later comparison or agent import. Recheck the seller and variant if opening it again after a listing update.']
    ]
  }
];

export const questions = [
  ['What is a Superbuy spreadsheet?', 'It is a catalog of product listings that you can inspect before opening them in Superbuy.'],
  ['Where do the product images come from?', 'The images displayed in this catalog link directly to CNFansSP.'],
  ['Where can I create a Superbuy account?', 'Use the sign-up button in the header to open the official Superbuy registration page.'],
  ['Where does search take me?', 'Search sends your keyword to the CNFansSP results page. Try Jersey or a product type.'],
  ['Where do categories open?', 'Each category opens the corresponding CNFansSP category page.'],
  ['Where does a product card open?', 'It opens the original CNFansSP catalog detail.'],
  ['Which ID belongs to Jersey-60?', '7632511460 is the Weidian item ID. 6667 is the CNFansSP catalog page number.'],
  ['How do I open the seller listing?', 'Open the catalog detail and follow its original marketplace link.'],
  ['How do I open the item in Superbuy?', 'Follow the Superbuy link from the detail page or paste the original seller URL into Superbuy search.'],
  ['Why does a product link show an empty page?', 'Check the original seller listing and item ID. Superbuy support can verify whether the URL is recognized and the product is supported.'],
  ['What price is shown in this catalog?', 'The price displayed on the source catalog. Verify the actual variant price in the buying page.'],
  ['How can I estimate international shipping?', 'Enter the destination, parcel weight, dimensions and item category in the official shipping calculator.'],
  ['When does Superbuy inspect items?', 'Superbuy describes inspection as part of the warehouse process after domestic delivery.'],
  ['How should I check QC photos?', 'Compare the item count, visible condition and size or color labels to your selected variant.'],
  ['How can I check a clothing size?', 'Compare the seller chart with the same measurement points on a garment that fits you.'],
  ['Can I combine items into a parcel?', 'Use the Superbuy warehouse parcel flow for items eligible for the same destination and route.'],
  ['What does the first payment cover?', 'Review the selected item and domestic delivery in the shopping-agent order summary.'],
  ['When do I see the parcel charge?', 'Review the international delivery charge when preparing the parcel and selecting a route.'],
  ['What if the seller sends the wrong item?', 'Document the discrepancy with the order reference and inspection photos, then consult Superbuy after-sales support.'],
  ['Can every product be forwarded?', 'Check the route and item category in Superbuy. Eligibility depends on the shipment details.'],
  ['Will switching language translate seller titles?', 'The language menu changes the site interface. Seller titles remain as displayed by CNFansSP.'],
  ['Where can I track my parcel?', 'Use the tracking information in your Superbuy account after the parcel has shipped.']
];

export const checkpoints = {
  'superbuy-spreadsheet': 'Save the catalog URL for browsing and the marketplace URL for ordering. If the catalog says ¥99 and Superbuy displays ¥0 with no title or variants, treat the import as incomplete and check with Superbuy using the original seller URL.',
  'weidian-to-superbuy': 'For Jersey-60, the seller URL ends in itemID=7632511460. If Superbuy opens a page without a selectable size, compare its URL with the seller URL before assuming the product is available.',
  'qc-photo-checklist': 'For a numbered jersey, match the number, print placement, color, size label and quantity. A front image alone cannot confirm the back print. Ask about an additional view while the item is still in the warehouse.',
  'shipping-calculator': 'When comparing two routes, keep the destination and package measurements fixed. If a warehouse quote changes after packing, compare the recorded dimensions, category and chargeable weight to the inputs from your estimate.',
  'shopping-costs': 'For the sample jersey, ¥99 is the seller listing price. Record it as the product line in your estimate. Add the domestic charge and the international parcel quote separately, then review optional services in the relevant checkout.',
  'product-link-not-loading': 'Send support the original listing URL, the failed Superbuy URL and the exact message you saw. This gives them enough information to distinguish a broken or unsupported URL from an unavailable item.',
  'warehouse-and-parcels': 'For a parcel containing orders from more than one seller, check the status and inspection record of each item before selecting the contents. Keep the parcel tracking number with the orders it contains.',
  'size-and-variant': 'If the chart gives a flat chest width, compare that number with the width of a similar garment laid flat. Measure from the same points and use the same units. Ask the seller or agent when the chart does not explain its method.',
  'returns-and-refunds': 'Describe the gap in one sentence, such as “The order specifies size L and the photographed label shows M.” Include the relevant photo and item reference so support can check the discrepancy against the submitted order.',
  'marketplace-link-ids': 'For a shared shortlist, record three fields per entry: marketplace, seller URL and catalog URL. For this sample, the fields are Weidian, the listing ending in itemID=7632511460, and CNFansSP entry 6667.'
};
