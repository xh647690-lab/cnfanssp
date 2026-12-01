const official = 'https://www.superbuy.com'
const guide = official + '/en/page/noviceguide/'
const help = official + '/en/page/help/'
const freight = official + '/en/page/query/freight/'
const diy = official + '/en/page/buy/selfservice/'
const detail = 'https://www.cnfanssp.com/AllProducts/6667.html'

export const articles = [
  {
    slug: 'superbuy-spreadsheet', title: 'How to use a Superbuy spreadsheet',
    summary: 'Follow a catalog entry from CNFansSP to the corresponding seller listing and Superbuy order page.',
    links: [['CNFansSP product example',detail],['Superbuy beginner guide',guide]],
    sections: [
      ['Find a listing on CNFansSP','Search for a product name or browse a category. Open the individual listing to compare its photos and record the original marketplace link. On Jersey-60, the CNFansSP page ends in 6667.html and the Weidian item ID is 7632511460.'],
      ['Open the seller listing in Superbuy','Use the Superbuy option on the CNFansSP detail page or paste the original seller URL into Superbuy. Compare the displayed product and options with the seller page. If a seller runs several versions of a product, match the exact variant before proceeding.'],
      ['Review the order in two steps','The first payment covers the product and applicable domestic delivery. After the item reaches the warehouse, review its inspection photos and check the separate international shipping quote before submitting the parcel.']
    ]
  },
  {
    slug: 'weidian-link', title: 'How to open Weidian links in Superbuy',
    summary: 'Keep the original product ID and verify that Superbuy resolves the same listing.',
    links: [['CNFansSP Weidian example',detail],['Superbuy shopping guide',guide]],
    sections: [
      ['Find the original item URL','On CNFansSP, open the product and follow its Weidian Link. In the seller address, itemID identifies the item. Copy the whole address, including the itemID parameter.'],
      ['Check the imported listing','Paste the address into the official Superbuy search field. Compare the title and seller options with Weidian. A direct Superbuy buy link carries the seller URL inside its url parameter. An affiliate parameter identifies a referral.'],
      ['When automatic import fails','Check that the original seller page still loads. If it does, open Superbuy’s DIY order form and provide the original link, displayed price, color, size and quantity. Check whether the service can handle the item before paying.']
    ]
  },
  {
    slug: 'taobao-1688-links', title: 'Buying from Taobao or 1688 with Superbuy',
    summary: 'Compare marketplace links, listing options and minimum-order requirements before submitting.',
    links: [['Superbuy beginner guide',guide],['Superbuy DIY orders',diy]],
    sections: [
      ['Use the listing address','Open the original marketplace product page and paste its complete address into Superbuy. If a share URL opens an app landing page, open the actual listing in the browser and copy that address.'],
      ['Check what the price covers','Read the selected option and confirm the number of units it includes. For a 1688 listing, check minimum quantity and tiered pricing on the original page. For both marketplaces, check the seller’s domestic delivery cost and the order total Superbuy presents.'],
      ['Specify options clearly','Copy the seller’s option label into the notes when a screenshot or translated label is ambiguous. Check the size chart from that seller and keep the listing and selected options available for warehouse review.']
    ]
  },
  {
    slug: 'qc-photos', title: 'How to check Superbuy QC photos',
    summary: 'Use warehouse inspection photos to verify visible details before international shipping.',
    links: [['Superbuy inspection and help center',help],['Superbuy official homepage',official]],
    sections: [
      ['Compare the warehouse photos to your order','Open the received item in your Superbuy account. Match the visible color, labels and count against the variant you paid for. Compare the received item with the original listing when a design or trim detail matters.'],
      ['Check the measurements you need','If fit depends on a specific dimension, look for a clear photo with the tape placed at that measurement point. Ask whether a detailed photo can be added if the standard set leaves the point unclear.'],
      ['Act before submitting a parcel','If a color, size or visible condition differs, save the order details and photos and check the available after-sales options. Confirm any seller deadline before deciding whether to ship the item.']
    ]
  },
  {
    slug: 'shipping-calculator', title: 'How to use the Superbuy shipping calculator',
    summary: 'Compare route estimates using destination, weight, dimensions and item type.',
    links: [['Official shipping calculator',freight],['Superbuy shipping help',help]],
    sections: [
      ['Enter the destination and parcel inputs','Choose the destination and provide the weight and dimensions when available. Check the route restrictions for the types of goods you plan to ship. Compare quotes for the same parcel inputs.'],
      ['Read the billed weight rules','Some routes account for outer dimensions in addition to scale weight. Check how each route calculates billable weight and whether its packaging limits fit your item. A bulky light carton may cost more than its scale weight suggests.'],
      ['Compare the final shipment quote','Use calculator results as an estimate. Review the packed parcel details, route, listed fees and any optional services on the parcel submission screen before paying.']
    ]
  },
  {
    slug: 'warehouse-storage', title: 'Superbuy warehouse storage and parcel consolidation',
    summary: 'Plan around the storage dates and decide which orders can ship together.',
    links: [['Superbuy storage overview',official],['Superbuy warehouse help',help]],
    sections: [
      ['Check each item’s storage date','Superbuy advertises 90 days of free warehouse storage. Check the storage timer and available extension options in your own warehouse, especially if items arrive on different days.'],
      ['Group items by compatible routes','Open the warehouse item list and select eligible orders for a parcel. Check the proposed shipping route’s item and size restrictions. Compare one combined parcel with multiple packages if a single item limits route choices.'],
      ['Choose packaging before submission','Consider protection for fragile items and check whether that increases the outer dimensions. If you request removal of packaging, identify exactly what can be discarded and what should travel with the product.']
    ]
  },
  {
    slug: 'parcel-packaging', title: 'Superbuy parcel packaging and billable weight',
    summary: 'Compare parcel packing choices and understand how carton size can affect the quote.',
    links: [['Superbuy shipping estimator',freight],['Superbuy parcel help',help]],
    sections: [
      ['Start with the items in the warehouse','Pick the products that will share a parcel. Check whether the route accepts the combination before selecting optional packing services. Keep a list of fragile items and any original packaging you need to retain.'],
      ['Check dimensions after packing','Use final outer carton measurements when available. Compare the route’s weight rules with the scale weight and dimensions. If a pre-packing service is offered for the parcel, check its current terms in the account before requesting it.'],
      ['Review the parcel confirmation','Compare parcel contents and route before payment. Keep the shipment record and tracking reference so you can identify the exact package if an issue appears later.']
    ]
  },
  {
    slug: 'returns-exchanges', title: 'Superbuy returns and exchanges after QC',
    summary: 'Check the seller’s eligibility and gather the information needed for an after-sales request.',
    links: [['Superbuy returns and refunds help',help],['Superbuy order guide',guide]],
    sections: [
      ['Find the order and the actual issue','Open the item connected to the QC photos. Record the purchased variant and where the received item differs. Include a clear picture of the label or defect when asking about an exchange.'],
      ['Check the seller and order terms','Return and exchange eligibility can depend on the marketplace seller, item and timing. Ask what domestic return charges apply and whether the replacement is available before you agree to the request.'],
      ['Keep the package decision separate','Wait for a clear after-sales outcome before adding the affected item to an outbound parcel. If a refund is approved, verify the updated order record and the credited amount in your account.']
    ]
  },
  {
    slug: 'diy-orders', title: 'Superbuy DIY orders when a seller link will not import',
    summary: 'Provide the seller link, option names and order details in the manual purchase form.',
    links: [['Official DIY order form',diy],['Superbuy beginner guide',guide]],
    sections: [
      ['Make sure the seller still lists the item','Open the marketplace page directly and verify the listing, the selected variant and its price. If it is unavailable at the seller, obtain the correct replacement listing before filling in the order.'],
      ['Fill in the product fields','Enter the complete listing URL in Superbuy’s DIY form. Include an identifiable title, option labels, quantity and the displayed price. Provide clear notes for any seller instructions that affect your order.'],
      ['Review the agent’s response','Check the order after submission for availability updates or price adjustments. Confirm any revised cost or requested substitution before authorizing the purchase.']
    ]
  },
  {
    slug: 'parcel-tracking', title: 'How to track a Superbuy parcel',
    summary: 'Find the tracking reference, read handoff events and follow up on a delayed parcel.',
    links: [['Superbuy parcel tracking and support',help],['Superbuy homepage tools',official]],
    sections: [
      ['Find the parcel record','Open your Superbuy account’s parcel list and select the dispatched package. Save the tracking reference shown on that parcel, especially when several packages leave the warehouse around the same time.'],
      ['Check the most recent scan','Review Superbuy’s parcel tracking and use the last-mile carrier’s record when a local reference is available. Compare the last event and its timestamp before treating a lack of new scans as a delivery problem.'],
      ['Give support the parcel details','If tracking shows an address issue or remains stalled, include the parcel number, carrier reference, latest event and destination when contacting support. Keep any delivery notice for comparison with the carrier’s records.']
    ]
  }
]

export const faq = [
  ['What is a Superbuy spreadsheet?','A product directory that helps you find seller links. This site takes its product data from CNFansSP and links to Superbuy for the purchasing flow.'],
  ['Where do I register for Superbuy?','Use the Sign up button to open the official Superbuy registration page. Superbuy handles the account used for orders and warehouse access.'],
  ['How do I find the Jersey-60 example?','Search for Jersey on the homepage. Select Jersey-60 in the CNFansSP results. The Weidian item ID is 7632511460.'],
  ['Where do category and product links go?','Categories open their corresponding CNFansSP category pages. Product cards open individual CNFansSP product details.'],
  ['Can I paste a Weidian link into Superbuy?','Yes. Paste the original item URL and check that the resulting listing matches the seller page before selecting a variant.'],
  ['How do I read a Superbuy buying link?','The url field carries the original seller address. The partnercode field, when present, identifies a referral.'],
  ['Can I use Taobao or 1688 links?','Paste the original listing URL into Superbuy. Verify the imported options, the price and any minimum quantity on the seller page.'],
  ['When should I use a DIY order?','Use the manual form if a seller page is still available but Superbuy cannot import it automatically. Include the link and exact order options.'],
  ['When is international shipping paid?','After the item arrives at the warehouse, select what you want to ship and review the parcel’s route and cost before payment.'],
  ['Does the product price include shipping?','Check the product and domestic delivery amount in your order. Review international shipping separately when submitting the warehouse parcel.'],
  ['How do I pick a size?','Read the seller’s measurement chart and check the units. Compare the listed measurements with a similar garment that fits you.'],
  ['Can a listing remain visible after stock changes?','Yes. Check your selected option with the seller or Superbuy before committing to an order.'],
  ['Where do I see my QC photos?','After receiving and inspecting the item, Superbuy shows warehouse photos in the account item record.'],
  ['What should I check in QC photos?','Compare the visible size label, color, count and condition with your order. Request a clearer view if a detail affects your decision.'],
  ['Can I ask for an extra QC photo?','Check the item’s available photo services and quote in your Superbuy account. Specify the exact label or measurement you need.'],
  ['How long can Superbuy store an item?','The homepage advertises 90 days of free warehouse storage. Check the timer and extension options for your specific item.'],
  ['Can I consolidate multiple orders?','Select eligible warehouse orders together and review the routes available for the combination. Check packaging and dimension restrictions.'],
  ['How do I estimate shipping before submitting?','Open the official shipping calculator and enter the destination, weight and dimensions you have. Review the final quote for the packed parcel.'],
  ['Why can a light package cost more to ship?','A route may use volumetric weight when the package is large. Read its billed-weight rule and compare the outer carton dimensions.'],
  ['How do I request a return or exchange?','Open the Superbuy order, check the after-sales options and attach evidence of the issue. Confirm the seller’s deadline and applicable fees.'],
  ['Where can I track a dispatched parcel?','Open its parcel record in Superbuy and use the tracking reference shown there. Review any local carrier reference as the parcel reaches its destination.'],
  ['What should I send support if tracking stalls?','Provide the parcel number, carrier tracking number and most recent scan time so support can check the right package.']
].map(([question,answer],i)=>({id:'q'+(i+1),question,answer}))

export const faqSources = [['CNFansSP product example',detail],['Superbuy beginner guide',guide],['Superbuy Help Center',help],['Superbuy shipping calculator',freight]]
