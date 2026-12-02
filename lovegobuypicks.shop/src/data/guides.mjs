const catalog = ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/'];
const example = ['CNFansSP Jersey-60 listing', 'https://www.cnfanssp.com/AllProducts/6667.html'];
const official = ['LoveGoBuy official site', 'https://www.lovegobuy.com/'];
const walkthrough = ['LoveGoBuy ordering walkthrough · LoveGoBuy Findsheet', 'https://lovegobuyfindsheet.com/guide/how-to-buy/'];
const guide = ['LoveGoBuy shopping and shipping guides · LoveGoBuy.cc', 'https://lovegobuy.cc/guide/'];
const qc = ['LoveGoBuy spreadsheet and QC FAQ · LoveGoBuy With QC', 'https://lovegobuywithqc.com/'];
const fill = ['LoveGoBuy official Fill & Buy announcement', 'https://www.lovegobuy.com/article/index?article_id=10112'];

export const articles = [
  {
    slug: 'lovegobuy-spreadsheet',
    title: 'How to use a LoveGoBuy spreadsheet',
    summary: 'Search CNFansSP, compare seller listings and carry the right product link to LoveGoBuy.',
    sections: [
      ['Start with the product type', 'Search CNFansSP for a category term such as Jersey or Shoes, then open two or three listings side by side. A broad term is useful when a seller title uses a model number or a different spelling. If the search is too broad, add one identifying word from the item you want.'],
      ['Build a shortlist you can check', 'Record the main-site detail URL, the original seller URL and the size or color you want. Compare the seller photos and the description of the variant. Similar thumbnails can refer to different versions. Keep the seller link beside your notes so you can get back to the same listing after checking prices.'],
      ['Move one exact link to LoveGoBuy', 'Open the purchase option on the CNFansSP detail page or paste the original seller URL into LoveGoBuy. Check that the imported product matches the original title or listing images. Review the variant, quantity and displayed total before confirming the order.'],
    ],
    sources: [catalog, guide, walkthrough],
  },
  {
    slug: 'how-to-buy-on-lovegobuy',
    title: 'How to buy on LoveGoBuy from a seller link',
    summary: 'Follow the item from the seller listing to warehouse inspection and parcel submission.',
    sections: [
      ['Import the listing', 'Copy the original marketplace URL from the CNFansSP listing, then paste it into the LoveGoBuy search bar. If an item imports with limited or unfamiliar options, reopen the seller page and match the selected option by its picture, measurements or label. Add a note to the order when an option needs clarification.'],
      ['Review the item order', 'Check item price, domestic delivery, quantity and any fees shown on the order screen. Save the product URL and selected variant. When the warehouse record appears, use that information to confirm the inspection photos match what you ordered.'],
      ['Submit a parcel after inspection', 'Review the warehouse photos and resolve discrepancies before packing. Select the items to ship, enter or confirm the destination and review the route and parcel details. International parcel shipping is a separate decision, so check the quote again after the parcel measurements are available.'],
    ],
    sources: [official, walkthrough, guide],
  },
  {
    slug: 'lovegobuy-weidian-product-link',
    title: 'LoveGoBuy Weidian product links and item IDs',
    summary: 'Use Jersey-60 to see how a catalog page number maps to a Weidian item ID.',
    sections: [
      ['Read the two identifiers', 'The CNFansSP Jersey-60 detail page ends in /AllProducts/6667.html and displays ID 7632511460. The Weidian seller URL uses itemID=7632511460. Use 6667 to return to the CNFansSP page and the Weidian number to identify the seller listing.'],
      ['Check the purchase destination', 'The LoveGoBuy link on the Jersey-60 page passes id=7632511460 and shop_type=weidian. The invite_code parameter carries referral information. When checking another product, read its platform and ID from the original seller link because different marketplaces may use similar-looking numeric IDs.'],
      ['Recover a link that fails to load', 'Open the original Weidian listing from CNFansSP and see whether it displays the item and its options. If it does, try pasting the full seller URL into the LoveGoBuy search box. Compare the seller and variant again before ordering. If the item disappeared from the seller page, request a current listing.'],
    ],
    sources: [example, ['Weidian original listing', 'https://weidian.com/item.html?itemID=7632511460'], official],
  },
  {
    slug: 'lovegobuy-qc-photos',
    title: 'How to check LoveGoBuy QC photos',
    summary: 'Check the ordered variant, count, measurements and visible condition before shipping.',
    sections: [
      ['Match what you ordered', 'Open the QC photos alongside the order record. Check color, variant details and quantity. Start with one distinctive detail from the original listing, such as a fastening or panel, then check tags or labels when they are visible. Lighting and camera angles can shift how a color appears.'],
      ['Ask for the view you need', 'If a seam, sole, label or measurement is missing, identify the specific view that would resolve your question. For fit checks, specify the measurement points, such as pit to pit with the garment laid flat. Compare against the seller chart and a garment you own using the same method.'],
      ['Document discrepancies early', 'Save the relevant photo and the original variant selection. Report the issue from the order record before adding the item to an international parcel. Include the order reference and your requested outcome so support can check the seller options.'],
    ],
    sources: [qc, walkthrough, guide],
  },
  {
    slug: 'lovegobuy-shipping-calculator',
    title: 'How to estimate LoveGoBuy shipping costs',
    summary: 'Prepare weight and dimensions, compare eligible routes and reconcile the final parcel quote.',
    sections: [
      ['Start with the destination and parcel', 'Use the destination country and postal code where requested. Collect estimated weight and the length, width and height of the planned box. If dimensions are still uncertain, run two scenarios so you can see whether a bulkier parcel changes route availability or cost.'],
      ['Read the assumptions for each line', 'Compare available routes using the same inputs. Some lines consider volumetric weight. Use the divisor and rounding rules displayed for that specific line, because a formula copied from another carrier may produce the wrong estimate. Check route limits for your item type before comparing prices.'],
      ['Refresh after packing', 'When actual measurements are available, repeat the estimate using those values. Compare the current quote and any optional packing or insurance charges. Keep the estimate and final quote separate in your budget, since the measured parcel can change the billable weight.'],
    ],
    sources: [official, guide],
  },
  {
    slug: 'lovegobuy-parcel-tracking',
    title: 'How to track a LoveGoBuy parcel',
    summary: 'Find the carrier and parcel number, check handoff scans and prepare a support request.',
    sections: [
      ['Start with the parcel record', 'Once a parcel is dispatched, open the parcel record to find the route, tracking number and latest updates. Copy the tracking number exactly. The item-order reference helps support identify a purchase, while the parcel tracking number identifies the shipment.'],
      ['Check the route and scan dates', 'Use the tracking information linked by LoveGoBuy or the carrier lookup. Scan timing depends on the route and handoff. If a second tracking number is issued for the local carrier, save both numbers and compare the latest dated updates.'],
      ['Give support the details to act on', 'If a scan requests action, check the carrier instructions promptly. For a stalled or unclear status, send the parcel reference, tracking number, last scan date and the wording you see. Ask which carrier currently holds the parcel and whether the recipient needs to respond.'],
    ],
    sources: [official, guide],
  },
  {
    slug: 'lovegobuy-returns-exchanges',
    title: 'LoveGoBuy returns and exchanges before shipping',
    summary: 'Gather the evidence and check the current seller and agent terms before packing.',
    sections: [
      ['Check eligibility on the order', 'When a warehouse item differs from what you requested, open the order and record the issue before parcel submission. The seller’s policy and the current LoveGoBuy terms determine whether a return or exchange can be requested. Check the available window and any return freight or handling charges with support.'],
      ['Explain the mismatch directly', 'Include the ordered size or color, the warehouse photo showing the difference and the outcome you want. For an exchange, include the replacement variant and ask whether the seller has it available. Keep the parcel on hold while eligibility and charges are being clarified.'],
      ['Confirm the outcome', 'Track the request in your order history. For an exchange, inspect the replacement when warehouse photos are available. For a return, check the refund amount and where it was credited before closing the request.'],
    ],
    sources: [official, guide, walkthrough],
  },
  {
    slug: 'lovegobuy-size-guide',
    title: 'How to choose a size on LoveGoBuy',
    summary: 'Compare seller measurements with a garment that fits and verify the ordered size during QC.',
    sections: [
      ['Measure an item you already wear', 'Lay a similar garment flat and record the measurements you care about in centimeters. For a jersey, start with width across the chest and overall length. Use the same measuring points as the seller’s chart and record whether a figure is flat width or full circumference.'],
      ['Use the correct chart and variant', 'Open the chart from the seller listing for the product and version you intend to order. Compare the dimensions rather than relying on the letter size alone. If the chart uses inches, convert using 2.54 centimeters per inch before comparing. Ask for clarification when a chart does not identify the measuring points.'],
      ['Verify the item at the warehouse', 'Save the chosen size and chart. Review the tag and available measurement photos against your order. When a measurement is missing or uncertain, request a clear photo with the tape placed across the points shown in the original chart.'],
    ],
    sources: [example, guide, walkthrough],
  },
  {
    slug: 'lovegobuy-fill-and-buy',
    title: 'When to use LoveGoBuy Fill & Buy',
    summary: 'Prepare the source link and exact item options for a manual purchase request.',
    sections: [
      ['Try the original seller link first', 'Copy the full listing URL from the seller and paste it into LoveGoBuy. If the regular import shows the product and options, compare them against the seller page. When the source is supported through a manual request, LoveGoBuy’s Fill & Buy feature accepts a product link and item details.'],
      ['Describe the exact item', 'Provide the link, selected color or model, size, quantity and any seller notes required for the purchase. If the listing represents a gallery or multiple variants, identify the specific photo or label that shows the item you want. Clear details help the buyer confirm a price for the intended variant.'],
      ['Compare the response with the request', 'Check the quoted item, price and any delivery or handling charges shown before authorizing the order. Ask for clarification if the seller changed the product or substituted a variant. Save the request details so you can check the warehouse item later.'],
    ],
    sources: [fill, official],
  },
  {
    slug: 'lovegobuy-parcel-consolidation',
    title: 'How to consolidate a LoveGoBuy parcel',
    summary: 'Choose warehouse items and compare packing options before submitting your parcel.',
    sections: [
      ['Select items after QC', 'Review the warehouse list and choose the items you are ready to ship. Keep items with a pending QC issue, exchange or seller question out of the parcel. Check whether the proposed route accepts each item type and whether combining those items could affect route availability.'],
      ['Compare packing scenarios', 'Estimate the cost for one combined box and, when justified by the contents, for two smaller boxes. Use the expected dimensions and weight of each scenario. If removing a bulky retail box is an available option, weigh the potential shipping savings against the protection the box provides.'],
      ['Review the final parcel', 'Once packed, compare the measured dimensions, weight, selected route and final quote with your plan. Confirm the address and item list before payment. Save the parcel reference so you can track the shipment after dispatch.'],
    ],
    sources: [official, guide, walkthrough],
  },
];

export const faq = [
  ['How do I use the LoveGoBuy spreadsheet?', 'Search by product type, open the CNFansSP listing and follow the LoveGoBuy option shown there.', 'lovegobuy-spreadsheet'],
  ['Where are the product images and details from?', 'The preview reads product details from CNFansSP at build time. Images load directly from the main site.'],
  ['Where does the search box take me?', 'It opens the CNFansSP search results for the words you enter. Try Jersey to see the corresponding catalog results.'],
  ['Where do category buttons go?', 'Each button opens its matching CNFansSP category. The Categories page brings those links together.'],
  ['What is the Jersey-60 product ID?', 'The original Weidian product ID is 7632511460. The corresponding CNFansSP detail page number is 6667.', 'lovegobuy-weidian-product-link'],
  ['Where can I register for LoveGoBuy?', 'Use the Sign up button to open the LoveGoBuy registration route with the referral code from the CNFansSP purchase link.'],
  ['What if the LoveGoBuy product page does not open?', 'Open the CNFansSP detail page, copy the original seller URL and try it in the LoveGoBuy search box.', 'lovegobuy-weidian-product-link'],
  ['Can I paste a Weidian product link into LoveGoBuy?', 'Paste the complete seller URL into LoveGoBuy search and check that the imported listing matches the seller item.', 'how-to-buy-on-lovegobuy'],
  ['What is Fill & Buy?', 'It is LoveGoBuy’s service for submitting a purchase request with an item link and details, including for supported sources that use a manual request.', 'lovegobuy-fill-and-buy'],
  ['What should I include in a manual purchase request?', 'Include the product URL, model or color, size, quantity and any specific seller instructions.', 'lovegobuy-fill-and-buy'],
  ['How do I choose a jersey size?', 'Measure a jersey that fits you and compare those dimensions with the seller’s chart using the same measuring points.', 'lovegobuy-size-guide'],
  ['What does QC mean in a LoveGoBuy order?', 'QC means quality control. Warehouse inspection photos let you review the received item and visible details before shipping.', 'lovegobuy-qc-photos'],
  ['What should I look for in QC photos?', 'Check the ordered variant, quantity and visible condition. Request a specific photo if a detail matters and is out of frame.', 'lovegobuy-qc-photos'],
  ['Can I request a return or exchange?', 'Check the current terms and ask through your order record. Include the issue, relevant photos and your requested resolution.', 'lovegobuy-returns-exchanges'],
  ['Does the listed product price include international shipping?', 'Treat the CNFansSP price as a catalog reference. Check the LoveGoBuy item and parcel totals before payment.', 'how-to-buy-on-lovegobuy'],
  ['How do I estimate international shipping?', 'Use the destination, weight and box dimensions to compare eligible parcel routes and check the latest quote after packing.', 'lovegobuy-shipping-calculator'],
  ['What is volumetric weight?', 'It is a shipping weight calculated from parcel dimensions. Check the specific formula and rounding rules for your route.', 'lovegobuy-shipping-calculator'],
  ['Can I ship several warehouse items together?', 'Review the items and select them in the parcel workflow if the route accepts their contents, weight and dimensions.', 'lovegobuy-parcel-consolidation'],
  ['When should I review the final parcel quote?', 'Review it after the packed dimensions and weight are available and before paying for shipment.', 'lovegobuy-parcel-consolidation'],
  ['Where do I find LoveGoBuy tracking?', 'Open the dispatched parcel record to find the tracking number and carrier or route.', 'lovegobuy-parcel-tracking'],
  ['What if my tracking stops updating?', 'Check the latest dated carrier scan. Send support the parcel reference, tracking number and last visible status if you need help.', 'lovegobuy-parcel-tracking'],
  ['Where do I pay for items and shipping?', 'Open LoveGoBuy to review and pay for your item order and later review the international parcel charge.', 'how-to-buy-on-lovegobuy'],
];
