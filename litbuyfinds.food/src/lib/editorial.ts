const help = ['LitBuy Help Center', 'https://litbuy.com/help'];
const official = ['LitBuy official site', 'https://www.litbuy.com/'];
const catalog = ['cnfanssp catalog', 'https://www.cnfanssp.com/AllProducts/'];
const specimen = ['Jersey-60 on cnfanssp', 'https://www.cnfanssp.com/AllProducts/6667.html'];
const converter = ['LitBuyDeals link-format research', 'https://litbuydeals.com/tools/link-converter/'];
const sheet = ['Repsheet LitBuy category and QC research', 'https://repsheet.net/spreadsheet/litbuy'];
const competitorFAQ = ['Lit-Buy-Sheet topic research', 'https://lit-buy-sheet.com/faq.html'];
const register = ['LitBuy registration', 'https://www.litbuy.com/register'];

export const guides = [
  {
    slug: 'litbuy-spreadsheet',
    title: 'How to use the LitBuy spreadsheet',
    description: 'Find a listing in cnfanssp, identify its original seller, and check the product in LitBuy before you order.',
    sections: [
      ['Search by product type', 'Start with a term you would expect in a listing, such as “jersey” or “jacket.” The search on this site goes to cnfanssp. If an exact title gives no useful match, shorten it or open the matching category and browse the listings.'],
      ['Read the two IDs correctly', 'Jersey-60 has cnfanssp detail path /AllProducts/6667.html, but its product ID is 7632511460. The first number opens the catalog record. The second identifies the Weidian listing and is the value you use to match that same item in an agent.'],
      ['Check the actual order options', 'Open the original marketplace link from the detail page and paste it into LitBuy. Check the selected colour and size, product price and domestic delivery amount before paying. Keep the source link with your order notes so you can identify the original listing if it changes.']
    ], sources: [catalog, specimen, sheet]
  },
  {
    slug: 'litbuy-weidian-taobao-1688-links',
    title: 'Convert Weidian, Taobao and 1688 links for LitBuy',
    description: 'Use the original marketplace link and verify the seller, product ID and variant after LitBuy opens the listing.',
    sections: [
      ['Find the source link', 'A Weidian link typically contains itemID. A Taobao link typically contains id, and a 1688 offer often has the offer number in the path. Take the full address from the original listing. Expand a short link in a browser before copying the destination.'],
      ['Open it through LitBuy', 'Paste the full URL into the LitBuy search box. For the Jersey-60 example, start with the Weidian URL ending in itemID=7632511460. LitBuy link converters may express Weidian as a named path or a numerical platform code. Using the original URL lets LitBuy resolve the platform directly.'],
      ['Verify before replacing a link', 'Compare the seller and variant information with the source page. If LitBuy returns an empty page, test the original listing first. If the original still opens, check the Help Center for the manual purchase workflow and confirm eligibility.']
    ], sources: [specimen, converter, help]
  },
  {
    slug: 'litbuy-qc-photos',
    title: 'How to check LitBuy QC photos',
    description: 'Use received-item photos to check colour, measurements and visible damage before submitting an international parcel.',
    sections: [
      ['Identify which item the photos show', 'A catalog image describes the listing. A warehouse QC photo shows an item received for an order. Check the item number and selected variant before comparing pictures, especially when a product page covers several styles.'],
      ['Review the checks you can see', 'Look for the colour and size label, then compare visible seams, closures and the included pieces. For fit, request a tape-measure photo with both endpoints visible and compare it with something you own. A photo without a scale is a weak basis for a sizing decision.'],
      ['Resolve problems before shipment', 'Open the affected order in LitBuy and identify the exact picture and issue. Ask what inspection, return or exchange options apply to the order before submitting it for international delivery. Keep product photos and received-item photos separate when sending evidence.']
    ], sources: [official, help, sheet]
  },
  {
    slug: 'litbuy-shipping-calculator',
    title: 'How to use the LitBuy shipping calculator',
    description: 'Compare shipping lines using the same destination and parcel assumptions before checking the final quote.',
    sections: [
      ['Use the official freight estimator', 'Open Freight Estimator on LitBuy. Prepare your destination and the closest available weight and dimensions. If you only know the individual item weights, record that this estimate is for planning and check it again once the parcel is packed.'],
      ['Compare routes on the same basis', 'Use the same parcel inputs for each route. Read the route restrictions and check whether the line charges by actual or volumetric weight. A lightweight bulky parcel can cost more to ship than its weight alone suggests.'],
      ['Recheck at submission', 'Compare the estimate with the charge shown for the actual packed parcel. Check which packing services and insurance you selected, and whether any additional amount is shown before payment. Save the route name so you can reference it if you need support.']
    ], sources: [official, help, competitorFAQ]
  },
  {
    slug: 'litbuy-warehouse-storage',
    title: 'LitBuy warehouse storage and parcel consolidation',
    description: 'Track each incoming item, review storage deadlines and decide what to ship together.',
    sections: [
      ['Check incoming and stored statuses', 'Check the purchase order first to see whether the seller dispatched the item. After the warehouse receives and processes it, look in the warehouse view for the item and its inspection photos. Record which items are still missing before combining a parcel.'],
      ['Read the deadline for each item', 'Items bought days apart can have different storage deadlines. Use the dates and terms shown in your account. If one item is about to expire while another is delayed, compare shipping separately with any extension option shown for that item.'],
      ['Combine compatible items', 'Start with items that are ready and eligible for your destination. Compare one consolidated parcel with separate quotes if the addition of a bulky or restricted item removes the route you want. Verify the final item list at parcel submission.']
    ], sources: [official, help, competitorFAQ]
  },
  {
    slug: 'litbuy-parcel-rehearsal',
    title: 'LitBuy parcel rehearsal and packed dimensions',
    description: 'Use a trial packing estimate to decide whether to change the parcel contents, packaging or shipping line.',
    sections: [
      ['Decide whether dimensions matter', 'A bulky box can affect which line is available and what it costs. A packing estimate is useful when you are close to a size limit or comparing a route that charges by volume with one that charges by actual weight.'],
      ['Set the packing instructions up front', 'Where a rehearsal or packing option is available for your order, select the items and state which original boxes should stay. If a box protects something fragile or matters to you, retain it and compare the quote with that packaging included.'],
      ['Compare estimates after every change', 'Use the measured parcel dimensions and weight when comparing routes. If you add another item or change protection, request or check the updated measurements before paying. Verify the current service price and terms in your account.']
    ], sources: [help, official, ['LitBuyHub rehearsal topic research', 'https://litbuyhub.org/help-and-terms/']]
  },
  {
    slug: 'litbuy-returns-exchanges',
    title: 'LitBuy returns and exchanges after QC',
    description: 'Document a mismatch while the item is still in the warehouse and check the order’s return or exchange terms.',
    sections: [
      ['Record the difference', 'Save the selected colour or size on the order and identify the photo that shows a mismatch. State whether you want a replacement or refund. A concise message with the order number helps support find the received item.'],
      ['Check eligibility early', 'Read the return and exchange rules in the Help Center and confirm what is available on the order. Seller acceptance, the purchase method and the timing can affect the available options. Check any quoted return postage or fee before confirming.'],
      ['Track the resolution', 'Keep the item out of any parcel while the request is pending. Review the order after support responds. If a replacement reaches the warehouse, inspect the new photos before adding it back to the parcel.']
    ], sources: [help, competitorFAQ]
  },
  {
    slug: 'litbuy-order-tracking',
    title: 'How to track a LitBuy order and parcel',
    description: 'Locate the right status for the seller shipment, warehouse arrival or international parcel.',
    sections: [
      ['Start with the order stage', 'Check the order record while the item is being bought and moved to the warehouse. If one product is delayed, identify that item by order number instead of sending the tracking number for a different parcel.'],
      ['Use the parcel stage after submission', 'Once a parcel is submitted, use the parcel record to find its tracking number and route. The seller-to-warehouse shipment and international shipment have different references. Keep the international number for the carrier or tracking service.'],
      ['Escalate with the last useful event', 'If you need help, include the parcel number, last scan, date and wording of the status. Use the account conversation for the parcel so the support team can identify the shipment you are asking about.']
    ], sources: [help, official, competitorFAQ]
  },
  {
    slug: 'litbuy-registration',
    title: 'LitBuy registration and account setup',
    description: 'Find the official registration entry and prepare your account before placing your first order.',
    sections: [
      ['Open official registration', 'Use the registration link on litbuy.com. The link from this catalog opens the standard registration page without an attached referral code. If you have a code you want to use, check the terms shown by LitBuy during sign-up.'],
      ['Keep track of the account you use', 'Use the sign-up method you can access again when checking orders. After registration, sign in and locate the order, warehouse and parcel views before buying. Keep your delivery details ready for use during parcel submission.'],
      ['Check discounts before counting them', 'If your account shows a coupon, review its expiry, minimum spend and eligible shipping lines. Confirm that it is applied in the relevant payment screen before including it in your total.']
    ], sources: [register, official, help]
  },
  {
    slug: 'litbuy-dead-product-links',
    title: 'What to do when a LitBuy product link stops working',
    description: 'Check the seller’s original listing, confirm the marketplace ID and find alternatives when the item is unavailable.',
    sections: [
      ['Test the original product page', 'Open the source address from cnfanssp. If the original page is unavailable or shows no purchasable variants, look for a new listing in the same category. A matching photo alone is insufficient to confirm the same seller or size options.'],
      ['Check for a mismatched platform', 'If the source listing still works, copy its full address into LitBuy. Avoid pasting the cnfanssp article number into a purchase link. For example, use Weidian ID 7632511460 for Jersey-60, even though its cnfanssp page is 6667.html.'],
      ['Follow the platform status', 'If LitBuy displays an item restriction, review the reason and ask support if you need clarification. An alternative listing should be available and eligible on its own. Compare seller, specifications and price again before ordering.']
    ], sources: [specimen, converter, help]
  }
];

export const groups = ['Finding and ordering', 'QC and returns', 'Warehouse and shipping', 'Account and support'];
const questions = [
  ['spreadsheet', 0, 'What is the LitBuy spreadsheet?', 'It is a browsable product catalog sourced from cnfanssp, with links to the original listings and independent ordering guides.', 0],
  ['search', 0, 'Where does the search box go?', 'It sends your keyword to the cnfanssp search page. Use LitBuy’s search box when you want to open a marketplace URL for an order.', 0],
  ['item-id', 0, 'What is product ID 7632511460?', 'It is the Weidian product ID for Jersey-60. The cnfanssp detail page for the same item is /AllProducts/6667.html.', 0],
  ['which-link', 0, 'Which address do I paste into LitBuy?', 'Use the original marketplace address from the cnfanssp detail page. If it is a shortened share link, open it and copy the full destination.', 1],
  ['variant', 0, 'Where do I choose a colour or size?', 'Choose the variant on the LitBuy item page and check that the order summary shows the intended choice before paying.', 0],
  ['manual-order', 0, 'What is Fill & Buy?', 'It is the manual order workflow described in LitBuy’s help resources. Check that it applies to your listing and read the terms before using it.', 1],
  ['dead-link', 0, 'What if the item link opens a blank page?', 'Test the source listing in its marketplace, then paste the original address into LitBuy. Look for a new listing if the source item is unavailable.', 9],
  ['qc-meaning', 1, 'What does QC mean on LitBuy?', 'QC is the quality check of the item received at the warehouse. Use the photos to inspect visible details before shipping.', 2],
  ['photo-source', 1, 'Are catalog images warehouse QC photos?', 'Catalog images come from cnfanssp product records. Look for photos connected to your received order in the LitBuy warehouse view.', 2],
  ['measurements', 1, 'How do I check measurements in QC photos?', 'Use a picture with a tape measure and both endpoints visible. Compare it with the same measurement on a garment you already own.', 2],
  ['wrong-colour', 1, 'What if the order arrives in the wrong colour?', 'Keep the item in the warehouse and contact support from the order. Include the variant you bought and the picture showing the discrepancy.', 6],
  ['return-eligibility', 1, 'Can I return every item after QC?', 'Eligibility depends on the order, seller and applicable terms. Read the current return rules and ask from the order before shipping.', 6],
  ['warehouse-status', 2, 'Why is my item on Order but not Warehouse?', 'Check whether the seller has dispatched it and whether the warehouse has finished receiving it. Items that are still incoming may only appear under Order.', 4],
  ['storage', 2, 'Where do I check the storage deadline?', 'Open the warehouse item in your account and check the deadline shown for that individual item.', 4],
  ['combine', 2, 'Can I combine several orders into one parcel?', 'Select eligible stored items in the warehouse section. Check route restrictions after combining and compare the result with separate parcels if needed.', 4],
  ['estimate', 2, 'Is the shipping estimate the final price?', 'The packed weight, dimensions and options can change the quote. Confirm the final amount on the parcel screen.', 3],
  ['volumetric', 2, 'Why do dimensions matter for a lightweight parcel?', 'Some routes use volumetric weight or parcel size limits. Check the selected line’s rules with the packed dimensions.', 3],
  ['rehearsal', 2, 'What is a parcel rehearsal?', 'It is a trial packing service where offered. Use the resulting measurements to compare routes and check whether your packaging choices affect the quote.', 5],
  ['tracking', 2, 'Where can I find international tracking?', 'Open the parcel record once it has shipped. Use its tracking number for international shipping updates.', 7],
  ['signup', 3, 'Where do I register for LitBuy?', 'Use the official registration button in the header. The standard link provided here has no referral code attached.', 8],
  ['coupon', 3, 'Where should I check a registration coupon?', 'Check the coupon section in your LitBuy account for the deadline and eligible uses, then verify it applies on the payment screen.', 8],
  ['support', 3, 'Who should I contact about a paid order?', 'Use the order or parcel conversation in LitBuy with the relevant order or parcel number, the latest status and supporting photos if applicable.', 7]
] as const;

export const faq = questions.map(([id, group, question, answer, guide]) => ({
  id, group: groups[group], question, answer, guide: guides[guide].slug
}));
