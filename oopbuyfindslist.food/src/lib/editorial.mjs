const catalog = 'https://www.cnfanssp.com/AllProducts/';
const jersey = 'https://www.cnfanssp.com/AllProducts/6667.html';
const agent = 'https://oopbuy.com/';
const sample = 'https://oopbuy.com/product/weidian/7645166238';
const shipping = 'https://oopbuy.com/estimation';
const spreadsheetStudy = 'https://rep.tools/guides/oopbuy-spreadsheet';
const qcStudy = 'https://oopbuywithqc.com/qc';

export const articles = [
  {
    slug: 'oopbuy-spreadsheet', title: 'How to use an Oopbuy spreadsheet', summary: 'Find items on CNFansSP, verify the seller link and check your selection before ordering.',
    sources: [['CNFansSP catalog', catalog], ['Oopbuy spreadsheet research', spreadsheetStudy], ['Oopbuy homepage', agent]],
    sections: [
      ['Search by item, then narrow by category', 'Start with a specific term such as jersey or running shoes. This directory sends the term to CNFansSP, where you can open the original catalog record. If your query is too broad, use a category and compare products that serve the same purpose before comparing prices.'],
      ['Read the catalog and seller pages together', 'The catalog record helps you shortlist. Open the seller link and compare the listing title, photographs and variant labels. Two catalog cards can look similar while pointing to different sellers or listing options. Keep the original URL alongside any shortlist notes so you can return to the same product.'],
      ['Open the agent and confirm the order', 'Use the Oopbuy link when CNFansSP supplies one, or paste the original seller URL into Oopbuy. Check the selected variation, quantity, displayed price and domestic delivery before ordering. Use the Oopbuy estimator separately for a first look at international freight.']
    ]
  },
  {
    slug: 'oopbuy-weidian-links', title: 'How to open a Weidian link in Oopbuy', summary: 'Use Jersey-60 to see how CNFansSP, Weidian and Oopbuy identify the same listing.',
    sources: [['CNFansSP Jersey-60', jersey], ['Weidian seller page', 'https://weidian.com/item.html?itemID=7632511460'], ['Oopbuy Weidian route', sample]],
    sections: [
      ['Find the original marketplace ID', 'On CNFansSP, Jersey-60 is displayed under catalog page 6667. The same page shows Weidian item ID 7632511460. Open the Weidian link and look at itemID in the address. Keep that value with the marketplace name because a numeric ID alone leaves the seller platform ambiguous.'],
      ['Follow the purchase link', 'The CNFansSP purchase menu provides a matching Oopbuy URL. Its path uses /product/weidian/7632511460. An inviteCode in the query string is a separate referral parameter. The catalog page’s 6667 identifies only the CNFansSP record.'],
      ['Compare the imported listing before selecting an option', 'Look at both listings and compare the seller title, main photo and available variants. If the agent cannot import the item, retry using the full seller URL in the Oopbuy search box. If it still fails, verify the seller listing before you pick a replacement.']
    ]
  },
  {
    slug: 'oopbuy-taobao-1688-links', title: 'Oopbuy Taobao and 1688 links explained', summary: 'Import the full seller link and verify variants, quantity and pricing.',
    sources: [['Oopbuy Taobao example', 'https://oopbuy.com/pages/goods/details?channel=TAOBAO&id=807546613781'], ['Oopbuy 1688 example', 'https://oopbuy.com/product/1688/658140265545']],
    sections: [
      ['Keep the source marketplace attached to the item', 'Taobao and 1688 each identify listings on their own platforms. Copy the full seller URL from the original listing into Oopbuy search. If a shared link opens an intermediate page, locate the actual item page and copy that address.'],
      ['Check the option and quantity together', 'Compare the agent’s imported variant label with the seller’s photographs and size grid. A listing can contain several products, bundles or colors. Check whether the unit price applies to a specific option or quantity and review the cart total for the amount you intend to buy.'],
      ['Resolve incomplete imports at the source', 'If Oopbuy shows no variant, try the original item URL from the seller page. For a custom or unclear option, use Oopbuy’s available support or order tools and include the original link, intended variant and quantity so the agent can identify the correct selection.']
    ]
  },
  {
    slug: 'oopbuy-shipping-estimate', title: 'How to use the Oopbuy shipping calculator', summary: 'Compare routes using destination, product type, parcel weight and dimensions.',
    sources: [['Oopbuy shipping estimator', shipping], ['Oopbuy product and warehouse flow', sample]],
    sections: [
      ['Enter a consistent parcel profile', 'Open Shipping Estimation and choose the destination country and product type. Use grams for weight and centimeters for length, width and height. Compare quotes with the same inputs so a change in route is distinguishable from a change in parcel size.'],
      ['Check how packaging affects the estimate', 'Run a second estimate if your item could travel with a larger box. Record both sets of inputs and compare the route options. A light parcel can still take up substantial space. If keeping retail packaging matters, include it when planning dimensions.'],
      ['Recheck once the parcel is measured', 'Before submitting shipment, compare the measurements shown for the packed parcel with the estimates you entered. Use the route and amount shown for the actual parcel. Compare eligibility, estimated transit and the quoted price together before choosing.']
    ]
  },
  {
    slug: 'oopbuy-qc-photos', title: 'How to review Oopbuy QC photos', summary: 'Check the exact variant, key measurements and visible condition at warehouse arrival.',
    sources: [['Oopbuy purchase and QC flow', sample], ['QC search intent research', qcStudy]],
    sections: [
      ['Match photos to your order', 'Open the inspection photos associated with your own warehouse item. Compare the documented color, size label, quantity and obvious design features with your purchase. Historical QC photographs can show what a prior unit looked like, so keep your own order reference alongside the photos you evaluate.'],
      ['Check what the photos can show', 'Review the front and back, labels, seams and visible surface condition. For a fit-critical garment, compare any measurement photo with a similar item you own, using the same measurement points and units. A photo taken at an angle can make a tape reading difficult.'],
      ['Document a specific discrepancy', 'Save the photo and order reference if something appears wrong. Identify the exact detail, such as a size label or missing part, so support can locate it. Review the available warehouse options before combining the item into a parcel.']
    ]
  },
  {
    slug: 'oopbuy-order-process', title: 'How to place and track an Oopbuy order', summary: 'Follow the item from seller purchase to warehouse inspection and international parcel.',
    sources: [['Oopbuy product order stages', sample], ['Oopbuy registration', agent + 'register']],
    sections: [
      ['Prepare the item order', 'Create an account on Oopbuy and open the item using the seller URL or the catalog’s agent purchase link. Review the variant and quantity, and check whether domestic shipping is included in the displayed amount. Save the seller link for reference.'],
      ['Follow seller dispatch and warehouse arrival', 'The product page describes separate stages for placing an order, seller dispatch and warehouse stocking. Compare the current order status with these stages before deciding whether to contact support. Check the inspection material when it appears.'],
      ['Create the international parcel', 'After reviewing the warehouse items, choose what to send and check the available shipping options. Confirm the parcel composition and delivery details. Once the parcel is sent, follow its own tracking record separately from the original marketplace order.']
    ]
  },
  {
    slug: 'oopbuy-diy-order', title: 'When to use Oopbuy DIY Order', summary: 'Prepare a seller URL and a precise item description when assisted import is incomplete.',
    sources: [['Oopbuy DIY Order entry and product tools', sample], ['Oopbuy order workflow research', 'https://oopbuyspreadsheet.net/guides/how-to-order/']],
    sections: [
      ['Try the original item URL first', 'Start with a URL pointing directly to the seller’s listing. Check whether the regular product import contains the information you need. If it loads the correct item and variants, choose the relevant option in the normal product flow.'],
      ['Prepare a short, exact description', 'Where the DIY Order option is available and suitable, record the seller link, option name, color, size, quantity and any instructions the seller provides. If the option label is in Chinese, retain the original wording next to your translation.'],
      ['Confirm ambiguous details before paying', 'Review the fields and amounts shown in Oopbuy. If a seller asks for customization or the price varies by option, make the intended selection clear and check what information the agent requires. Use official support if the listing remains unclear.']
    ]
  },
  {
    slug: 'oopbuy-total-cost', title: 'What makes up the total cost on Oopbuy?', summary: 'Budget for the seller price, domestic delivery and the international parcel.',
    sources: [['Oopbuy domestic and international shipping description', sample], ['Oopbuy route estimator', shipping]],
    sections: [
      ['Record the item subtotal', 'Use the price for your selected variant and order quantity. The catalog price helps you compare listings, and the agent’s current order screen shows the amount applicable to your selection. Identify any domestic charge for the leg between the seller and warehouse.'],
      ['Estimate international freight separately', 'The Oopbuy product page describes paying for goods first and international shipping later. Create a shipping estimate with a destination, product type and parcel measurements. If you plan to combine items, estimate the package as a whole.'],
      ['Reconcile the order and parcel totals', 'Keep the seller subtotal and all amounts displayed in the order and parcel screens in separate rows. Check what your selected shipping option includes and what the final payment screen displays. This makes it easier to spot which leg changed when the estimate differs from checkout.']
    ]
  },
  {
    slug: 'oopbuy-product-link-not-working', title: 'What to do when an Oopbuy product link fails', summary: 'Check the seller page, marketplace and item ID before retrying.',
    sources: [['Oopbuy product error and retry controls', 'https://oopbuy.com/product/weidian/7660232372'], ['CNFansSP listing example', jersey]],
    sections: [
      ['Start with the seller', 'Return to the CNFansSP detail page and open the marketplace link. A seller may have changed the listing, removed it or restricted certain options. If the seller has a replacement listing, compare it with the original item before assuming it is the same.'],
      ['Check the marketplace and product ID', 'A Weidian agent URL uses the Weidian seller ID. A CNFansSP page number refers to a catalog record. Paste the complete seller URL into official Oopbuy search to avoid mixing identifiers or marketplace routes.'],
      ['Use support for unresolved imports', 'If the seller page loads and Oopbuy still cannot import the item, save the exact URL and the error shown. Contact official support if you need an explanation, or choose another listing after verifying its seller and available options.']
    ]
  },
  {
    slug: 'oopbuy-parcel-consolidation', title: 'How to plan an Oopbuy warehouse parcel', summary: 'Review approved items and compare packaging and route options before shipping.',
    sources: [['Oopbuy warehouse and parcel flow', sample], ['Oopbuy shipping estimator', shipping]],
    sections: [
      ['List the warehouse items you intend to ship', 'Compare warehouse entries with your original orders and finish checking inspection photos. Record which items are ready, their quantities and any packaging that needs to stay for protection or gifting.'],
      ['Compare parcel options with measured inputs', 'Test a combined parcel and smaller alternatives in the shipping estimator when practical. Enter the destination, relevant product type, weight and dimensions for each scenario. Bulky packaging may change route eligibility even when the item itself is light.'],
      ['Review the actual parcel before submitting', 'Check the contents, address and available options when the parcel is created. Verify measurements or costs shown in the checkout and use the platform’s current order instructions when information differs from your earlier estimate.']
    ]
  }
];

export const faq = [
  ['How do I search for a product?', 'Enter a product name or category. The search opens matching results on CNFansSP.'],
  ['Where do product categories open?', 'Each category points to its matching CNFansSP category page.'],
  ['How do I find the original seller link?', 'Open the CNFansSP product details and look for the Weidian, Taobao or 1688 link.'],
  ['What is an Oopbuy spreadsheet?', 'It is a catalog of marketplace products that helps you find seller links before opening them in a shopping agent.'],
  ['Where does this catalog get its images?', 'The product cards load the image URLs supplied by CNFansSP.'],
  ['Can I browse without an Oopbuy account?', 'You can browse the catalog and CNFansSP links before opening Oopbuy to register or order.'],
  ['Where do I sign up for Oopbuy?', 'Use the Register button to open the registration screen on oopbuy.com.'],
  ['What does product ID 7632511460 refer to?', 'It is the Weidian ID for Jersey-60. The CNFansSP catalog page number is 6667.'],
  ['What does an Oopbuy invite code identify?', 'An invite code is a referral parameter. The marketplace and product ID identify the listing.'],
  ['How do I open a Weidian item in Oopbuy?', 'Follow the Oopbuy link on the catalog detail page or paste the original seller URL into Oopbuy search.'],
  ['Can I open Taobao and 1688 items?', 'Oopbuy has product pages for both marketplaces. Start with the full original seller URL.'],
  ['What if an Oopbuy link shows an error?', 'Check the original seller URL and try it in Oopbuy search. For a persistent error, send the URL and exact message to official support.'],
  ['What should I check before choosing a size?', 'Compare measurements on the seller’s chart with a similar item you own. Verify the units and fit.'],
  ['When might I use DIY Order?', 'Use the option where available if the regular import lacks necessary item details. Prepare the original URL, selected variant and quantity.'],
  ['Is the catalog price the total I will pay?', 'Check the current variant price, domestic delivery and the separate international shipping amount in Oopbuy.'],
  ['How do I estimate international shipping?', 'Use the Oopbuy estimator with your destination, product type, weight in grams and dimensions in centimeters.'],
  ['How do packaging dimensions affect my estimate?', 'Run the estimator with realistic measurements for the box you intend to ship. Compare route eligibility and charges for the same destination.'],
  ['What are QC photos?', 'They are inspection images associated with a warehouse item. Review the set linked to your own order.'],
  ['What should I review in QC photos?', 'Verify the size and color labels, quantity, visible condition and any measurements important to fit.'],
  ['Can I combine warehouse items into one parcel?', 'Check which items are ready in the warehouse and compare the available parcel options for your destination.'],
  ['Where do I check delivery progress?', 'Follow the item order for seller dispatch and warehouse arrival. Follow the international parcel record after shipment.'],
  ['What if the warehouse photos show a mismatch?', 'Record the item and order references, the affected detail and the photo. Check the order’s support options before shipping it.']
].map(([question, answer], index) => ({ id: 'q' + (index + 1), question, answer }));
