const official = ['Kakobuy official site', 'https://www.kakobuy.com/'];
const catalog = ['CNFansSP catalog', 'https://www.cnfanssp.com/AllProducts/'];
const picklist = ['Kakobuy Picklist', 'https://kakobuypicklist.com/'];
const guide = ['Kakobuy Select buying guide', 'https://www.kakobuyselect.com/guide'];
const tools = ['Kakobuy Help shopping tools', 'https://kakobuy.help/tools'];
const tracking = ['Kakobuy Hub parcel terminology', 'https://kakobuyhub.info/help-and-words/'];
const cost = ['KaboSheet shopping research tools', 'https://kabosheet.com/tools'];
const signup = ['Kakobuy registration', 'https://www.kakobuy.com/register'];

export const articles = [
  {
    slug: 'kakobuy-spreadsheet',
    title: 'How to use a Kakobuy spreadsheet',
    description: 'Turn a search result into a shortlist you can verify before ordering.',
    sections: [
      ['Start with one useful search term', 'Search CNFansSP by product type, name or model. For a broad query like “jacket,” use the category page first and narrow by style. If a marketplace item ID gives no result, try the actual listing title. Marketplace identifiers and the numeric part of a directory URL can refer to different records.'],
      ['Compare source listings', 'For each candidate, open the CNFansSP detail and record the seller URL, the selected variant and the displayed price. Treat the first image and displayed price as screening information. A size, color or bundle may use different photos or have a different price on the seller page.'],
      ['Before you open Kakobuy', 'Keep the original marketplace URL alongside the product name. Paste it into Kakobuy and match the title, seller and option before adding the item to your cart. If the agent cannot load it, reopen the source listing and check whether the seller moved or removed it.'],
    ],
    sources: [catalog, picklist, official],
  },
  {
    slug: 'how-to-order-on-kakobuy',
    title: 'How to order on Kakobuy from link to warehouse',
    description: 'Follow an item through link import, checkout and warehouse review.',
    sections: [
      ['Import and confirm the seller listing', 'Start with the full original listing URL. After Kakobuy loads it, compare the title and seller with the source. Review color, size, quantity and domestic shipping before you pay. If an option label is unclear, use the original listing and ask for clarification before ordering.'],
      ['Watch the item order', 'Keep the order reference from your account. The seller shipment to the warehouse and the international parcel are separate stages. When checking a delay, open the item order first and see whether the seller has shipped it or whether Kakobuy has received it.'],
      ['Review before shipping', 'Inspect warehouse photos when available. If you have a mismatch, contact support from the order while you can still ask about exchange or return eligibility. When the items are ready, review the packing options and current shipping quote before submitting the parcel.'],
    ],
    sources: [official, guide],
  },
  {
    slug: 'kakobuy-weidian-link',
    title: 'How to open a Weidian link in Kakobuy',
    description: 'Use the original seller URL and troubleshoot a failed import.',
    sections: [
      ['Copy the original listing address', 'Open the CNFansSP detail and look for the marketplace source. Copy the full Weidian product link, including its item query parameter. If all you have is a numeric ID, verify which marketplace supplied it before you assemble a link.'],
      ['Import the link', 'Paste the original address into Kakobuy. Check whether the imported title, photos and options match the seller page. A working import shows the agent can read the listing. Verify the option price and availability in the order flow.'],
      ['When the import fails', 'Open the source URL directly. If it redirects to a storefront, ask for the current product URL. If the seller page opens but the agent import still fails, share the original address with Kakobuy support and confirm the requested variant before ordering.'],
    ],
    sources: [official, guide, tools],
  },
  {
    slug: 'kakobuy-taobao-1688-links',
    title: 'How to check Taobao and 1688 links before ordering',
    description: 'Identify the offer, quantity rules and variant before importing it.',
    sections: [
      ['Confirm the product page', 'A marketplace share link may open in an app or redirect through a short address. Resolve it to the product page and note the title and seller. Import that full source URL into Kakobuy so you can match the same listing in the agent interface.'],
      ['Read the unit and selected option', 'Compare the selected size and color with the seller page. For a 1688 offer, inspect the minimum quantity, the price tier and whether the price is per piece, set or pack. Check whether domestic freight depends on quantity.'],
      ['Record the choice before paying', 'Save the exact option text, quantity and expected line total. If there are similar options, write a brief note using the seller’s wording so you can compare the warehouse order with what you intended to buy.'],
    ],
    sources: [official, guide, picklist],
  },
  {
    slug: 'kakobuy-qc-photos',
    title: 'Kakobuy QC photos checklist',
    description: 'Check identity, measurements and visible defects before forwarding.',
    sections: [
      ['Start with identity', 'Match the warehouse item to your order by checking quantity, color, size tag and visible features. For pairs, compare both sides. For a set, count each component. If you are looking at historical reference photos, use those to decide what angles to request for your actual order.'],
      ['Check measurements in context', 'Compare a ruler photo with the seller’s chart using the same measuring points. A garment laid flat may show half the circumference. If the photo crops the ruler or the tape is angled, ask whether another photo is available before concluding the item is out of tolerance.'],
      ['Document visible issues', 'Save the order ID and the photo that shows the issue. Describe the affected area and what you expected. Ask about additional photos, exchange or return options before approving international shipment.'],
    ],
    sources: [official, guide, tools],
  },
  {
    slug: 'kakobuy-shipping-calculator',
    title: 'How to use the Kakobuy shipping calculator',
    description: 'Compare shipping routes using the same parcel assumptions.',
    sections: [
      ['Enter comparable inputs', 'Use the same destination, packed weight and approximate dimensions for each route. If you only know the product weight, note the estimate and allow for packing. Check route restrictions against what is actually in the box.'],
      ['Compare what each quote includes', 'Check currency, coverage options, estimated transit range and the billed-weight rule. Include optional services only if you plan to use them. Record when you ran the estimate because routes and rates can change.'],
      ['Recheck the packed parcel', 'When you have the final measurements, run the comparison again. A route that looked cheaper on product weight can change order when the box dimensions are factored in. Use the current checkout quote for the actual shipping decision.'],
    ],
    sources: [official, guide, cost],
  },
  {
    slug: 'kakobuy-volumetric-weight',
    title: 'Kakobuy volumetric weight explained',
    description: 'Work through a dimensional-weight example before comparing routes.',
    sections: [
      ['Understand the two measurements', 'Actual weight comes from a scale. Volumetric weight converts the space a box occupies into a weight figure. Check the route’s units and divisor, and whether it bills actual weight, volumetric weight or the greater of the two.'],
      ['Run an example', 'For a 40 × 30 × 20 cm box, the volume is 24,000 cubic centimeters. If the route uses a divisor of 6,000, the volumetric weight is 4 kg. At 2.8 kg actual weight, a route that takes the higher figure would start from 4 kg before its rounding and minimum rules.'],
      ['Evaluate packing changes', 'If box volume drives the bill, ask whether safe repacking is possible. Compare the new dimensions and quote with the protection you want for fragile items. Treat the example divisor as an assumption and confirm the route’s current rule.'],
    ],
    sources: [tracking, cost, official],
  },
  {
    slug: 'kakobuy-parcel-tracking',
    title: 'How to track a Kakobuy order and parcel',
    description: 'Find the right tracking reference for each phase of the shipment.',
    sections: [
      ['Identify which shipment you are tracking', 'A seller’s domestic shipment goes to the agent’s warehouse. Once the agent dispatches a combined parcel internationally, it can have a separate parcel reference and carrier tracking number. Compare the reference in your account with the stage you are checking.'],
      ['Read the latest event', 'Check the timestamp, location and carrier. A label or shipment notice can appear before the carrier records a physical scan. Keep a screenshot if the event wording is unclear, and check whether the account lists another delivery partner for the destination country.'],
      ['Contact support with the right details', 'If the parcel is past the route estimate or an event requests action, include the order or parcel reference, tracking number, latest event and date. This gives support enough information to identify the shipment without asking you to restate the whole order.'],
    ],
    sources: [official, guide, tracking],
  },
  {
    slug: 'kakobuy-size-chart',
    title: 'How to read Kakobuy size charts and QC measurements',
    description: 'Compare a seller’s measurements with a garment or pair that fits.',
    sections: [
      ['Use a real item as your reference', 'Measure a similar garment you already wear, laid flat. Write down chest width, body length and sleeve length using the seller’s measuring points. For shoes, check what the seller’s centimeter column represents and whether you need a foot-length or insole comparison.'],
      ['Match units and method', 'Before comparing numbers, convert inches to centimeters when required and distinguish half-chest width from full circumference. Use the chart for the exact product and cut. A size label can mean different dimensions across listings.'],
      ['Use QC to resolve close calls', 'If the selected size is near your threshold, ask for a ruler photo when available and specify the start and end points. Document a significant mismatch with the photo and the seller’s chart before deciding whether to ship or seek an exchange.'],
    ],
    sources: [tools, guide],
  },
  {
    slug: 'kakobuy-order-cost',
    title: 'How to estimate the total cost of a Kakobuy order',
    description: 'Build a cost estimate from seller price to delivery.',
    sections: [
      ['Write down the item-stage costs', 'Start with the price for the selected variant and quantity, then add domestic shipping where applicable and any visible order charges. Keep amounts in the original currency until you know the payment method and conversion rate.'],
      ['Estimate the parcel stage', 'Add international shipping for the packed parcel and any optional services you intend to select. Allow for possible destination-specific charges using current official information for where the parcel will be delivered. Keep those figures separate so you can update them independently.'],
      ['Compare two scenarios before committing', 'Run an expected estimate and a higher estimate using a larger packed box or a different route. When comparing two listings, use the same destination and conversion assumptions. Update the estimate at checkout if the option, rate or fees differ.'],
    ],
    sources: [official, guide, cost],
  },
];

export const faqs = [
  ['What is a Kakobuy spreadsheet?', 'A directory of marketplace listings you can review before using Kakobuy to place an order. This spreadsheet draws its catalog from CNFansSP.'],
  ['Where do I register for Kakobuy?', 'Use the Kakobuy registration link in the header. It opens Kakobuy’s own registration page.'],
  ['How do I search CNFansSP by product name?', 'Enter the name in the search box and submit. Results open directly on CNFansSP.'],
  ['Can I search with a product ID?', 'Yes. If it returns no matches, try the seller’s product title. Marketplace item IDs and catalog page numbers can refer to different records.'],
  ['Where do the product photos and prices come from?', 'The homepage displays photos and recorded prices from CNFansSP. Confirm the current price for your chosen option on the seller or agent page.'],
  ['Can I open a category directly?', 'Yes. Category cards open the matching CNFansSP category.'],
  ['Where do I find the original seller listing?', 'Open the product detail on CNFansSP and check the marketplace link when the product page provides one.'],
  ['How do I open a Weidian item in Kakobuy?', 'Copy the original Weidian product URL and paste it into Kakobuy. Verify the loaded seller and variant.'],
  ['Can I import Taobao and 1688 links?', 'Kakobuy accepts marketplace links. Use the full product URL and confirm the price, availability and quantity before ordering.'],
  ['Why did a product link stop working?', 'The listing may have moved, been taken down or failed to load in the agent. Open the seller URL directly and look for a current product link.'],
  ['Does the listed price include international shipping?', 'Treat the displayed catalog price as a product price. Use the current Kakobuy parcel quote for international shipping.'],
  ['What are warehouse QC photos?', 'They show visible details of an item at the warehouse. Use them to check the product, chosen option and any obvious defects before requesting shipment.'],
  ['Do reference QC photos show my order?', 'Historical photos can help you plan what to inspect. Review the photos tied to your own warehouse order when available.'],
  ['What if a QC photo shows a different size or color?', 'Keep the order reference and the photo, then ask support about the available options before submitting the parcel.'],
  ['How do I choose a clothing size?', 'Compare the seller’s chart with a similar garment that fits using the same measurement points. Check whether widths are measured flat.'],
  ['What is domestic shipping?', 'It covers the seller-to-warehouse part of the trip within China. International forwarding is a separate leg.'],
  ['How do I estimate international shipping?', 'Enter the destination and pack dimensions in the agent’s estimator, then compare current routes and restrictions.'],
  ['What is volumetric weight?', 'It expresses box volume as weight. Check the route’s divisor, rounding and actual-versus-dimensional billing rules.'],
  ['Can I send multiple warehouse items in one parcel?', 'Review which items are eligible to consolidate and compare the packed dimensions, route restrictions and fees before submitting.'],
  ['How do I track my parcel?', 'Use the parcel tracking number shown in your Kakobuy account after dispatch. The item order and the international parcel can have different references.'],
  ['Where should I ask about an exchange?', 'Contact Kakobuy through your order while the item is still at the warehouse. Ask for the seller’s current eligibility and deadline.'],
  ['Can I change the interface language?', 'Use the language menu at the top. Product names stay as supplied by CNFansSP.'],
].map(([question, answer], index) => ({id: 'q' + (index + 1), question, answer}));

export const faqSources = [catalog, picklist, signup, guide, tracking, official];
