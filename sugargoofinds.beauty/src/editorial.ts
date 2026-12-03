const blog = 'https://blog.sugargoo.com/';
export const sources = {
 spreadsheet:'https://sugargoosheets.org/guides/using-sugargoo',
 detail:'https://www.cnfanssp.com/AllProducts/6667.html',
 weidian:blog+'how-to-use-weidian-link-sugargoo-superbuy-acbuy-mulebuy-oopbuy/',
 taobao:blog+'how-to-use-taobao-product-link-with-sugargoo/',
 wholesale:blog+'how-to-find-products-from-taobao-and-1688-using-sugargoo/',
 diy:blog+'how-to-use-diy-order-on-sugargoo/',
 qc:blog+'sugargoo-qc-service-quality-check-guide/',
 estimate:blog+'estimate-international-shipping-costs-sugargoo/',
 rehearsal:blog+'sugargoo-pre-shipment-package-simulation-guide/',
 tracking:blog+'sugargoo-tracking-guide/',
 returns:blog+'sugargoo-returns-refunds-guide/',
 account:blog+'how-to-create-a-sugargoo-account/',
 order:blog+'how-does-ordering-from-sugargoo-work-learn-how-to-buy-from-china-step-by-step/'
};
export const guides = [
 ['sugargoo-spreadsheet','How to use a Sugargoo spreadsheet','Find a product, verify its seller link, and move the right listing into Sugargoo.',sources.spreadsheet,[
 ['Search with the right identifier','A catalog page number and a seller item ID can both look like ordinary numbers. For example, CNFansSP displays Jersey-60 at /AllProducts/6667.html, but its Weidian listing uses itemID=7632511460. Search by a short product name or browse the category first, then open the details and record the marketplace link.'],
 ['Build a shortlist you can compare','For each candidate, save the original link, the exact variant, and any size chart. A listing covering several styles may show a low headline price. Compare the amount for the size and style you actually want, along with any domestic shipping shown at import.'],
 ['Check the item before submitting','Open the purchase link or paste the full seller URL into Sugargoo. Compare the imported photos and options with the detail page. If the item resolves to a shop or a different listing, return to the seller link and check the address before paying.']
 ],sources.detail],
 ['weidian-links','How to buy from Weidian with Sugargoo','Carry the full Weidian item URL into Sugargoo and confirm the options.',sources.weidian,[
 ['Start with the product page','Copy the Weidian product URL from the seller page or the share menu. The sample link uses /item.html?itemID=7632511460. A shop link may load without identifying the selected product, and a short share link may need to open first to reveal the final address.'],
 ['Check the imported item','Paste the full URL into Sugargoo search and wait for the result. Match the cover photo, product title and options to the seller listing. For jerseys and other size-dependent items, compare the seller measurements to a garment you own and record the intended size and color.'],
 ['Keep the source link for follow-up','Save the original URL with your order notes. If the item is unavailable or the importer fails, use that URL to check what changed. A readable seller page and a completed import are separate checks from whether the platform will accept the purchase.']
 ],sources.detail],
 ['taobao-product-links','How to import a Taobao product link','Resolve a share link, select a SKU, and check the resulting price.',sources.taobao,[
 ['Resolve the share link first','Open mobile share links to reach the actual product page. Copy the complete product URL, including its item identifier. When a search shows a storefront, a promotion or a login page, locate the item itself before pasting anything into the Sugargoo search field.'],
 ['Confirm the variant price','Choose the option in the imported listing and check whether its price matches what you saw on Taobao for the same configuration. For items with multiple quantities, compare what is included in one unit. Preserve a screenshot when the option names translate poorly.'],
 ['Diagnose missing options','Check whether the original seller still offers the variant. If it appears only on the seller page, collect the variant label and link for a DIY Order inquiry. Wait for the agent to confirm the item and price before assuming the manual request solves the problem.']
 ]],
 ['1688-buying','How to buy from 1688 with Sugargoo','Compare minimum quantities, price tiers, and the cost of the smallest usable order.',sources.wholesale,[
 ['Read each quantity tier','A headline offer can apply only to a larger quantity. Check the minimum quantity for the listing and the selected color or size. If you only need one unit, establish whether the seller accepts that quantity before comparing its price against a single-item offer elsewhere.'],
 ['Compare the complete order','Calculate the selected unit price times the quantity, then review any domestic delivery amount shown at order time. Check whether the seller groups or splits variants when applying a quantity tier. The cheapest unit price may require buying more items than you need.'],
 ['Submit clear options','Paste the original 1688 product URL into Sugargoo. Verify the quantity and variant in the imported detail. If the listing is unclear, save the seller’s option label, item URL and quantity for a manual inquiry.']
 ]],
 ['diy-order','How to use Sugargoo DIY Order','Prepare a clear manual request when automatic product import cannot identify your item.',sources.diy,[
 ['Check the original listing first','Make sure the product address opens and the item and option are still visible. DIY Order is most useful when the seller page is clear but the automatic importer cannot read it correctly. If the seller has removed the item, verify availability before preparing an order request.'],
 ['Describe exactly what to buy','Include the complete seller URL, the option name as it appears on the source page, the quantity and the displayed price. Attach a variant screenshot where the form permits it. Write a short note for requirements that the seller might otherwise treat as optional.'],
 ['Review the agent’s response','Check any corrected amount or alternative option against your intended purchase. If one detail has changed, ask about that detail before approving. Keep the seller URL and screenshot until the item arrives and you can compare it with warehouse photos.']
 ]],
 ['qc-photos','How to check Sugargoo QC photos','Use warehouse photos to verify identity, size labels, and visible condition.',sources.qc,[
 ['Match the photos to the order','Start with the order number in your warehouse view. Check that the label, seller option and color match what you chose. For a multi-item delivery, count the visible pieces and compare them to the order quantity.'],
 ['Ask for the missing angle','Use a separate view for faults that are hard to see in a wide shot, such as a label, fastening, seam or measurement point. Say exactly what should be photographed. If fit is the concern, specify the two points the ruler should cover.'],
 ['Decide before submitting the parcel','Record the photo and the expected variant if you spot a discrepancy. Contact the agent while the item is still in the warehouse. A visual inspection can help identify visible issues, while fit, durability and authenticity require other evidence.']
 ]],
 ['shipping-calculator','How to use the Sugargoo shipping calculator','Compare estimates with the same destination, dimensions and item type.',sources.estimate,[
 ['Keep the inputs comparable','Use the same delivery destination, estimated weight, item type and dimensions when comparing lines. If a route depends on volume, a light bulky parcel can cost more than its scale weight suggests. Read each available line’s billing details before comparing the estimates.'],
 ['Test the uncertain dimensions','Enter both a compact and a bulkier size when packaging is still undecided. If the estimated price changes materially, ask for packed dimensions or consider a rehearsal. If the route lists item restrictions, verify those before comparing delivery speed.'],
 ['Budget with the final packed quote','Save the estimate as a comparison point and confirm the payable amount in the parcel workflow. Record the weight, dimensions and selected route so you can tell whether any difference came from packing, route availability or inputs.']
 ]],
 ['rehearsal-shipping','How Sugargoo rehearsal shipping works','Get packed measurements before choosing a route for a bulky or combined parcel.',sources.rehearsal,[
 ['Identify when it helps','Rehearsal is most informative when you are combining orders or unsure how much space the items and boxes will occupy. Establish which items will go together before requesting the simulation.'],
 ['Specify your packaging preferences','Record which retail boxes, tags or protective packaging matter to you. Removing a box can reduce volume, while keeping it may serve a purpose. Review the available options and any charge shown in the current workflow before submitting the request.'],
 ['Use the packed dimensions to compare routes','Enter the measured dimensions and weight in the freight calculator. Check that the selected route still accepts the parcel contents and dimensions. Read the final options before paying international shipping.']
 ]],
 ['parcel-tracking','How to track a Sugargoo parcel','Follow scans from warehouse dispatch through the last-mile carrier.',sources.tracking,[
 ['Find the international tracking number','Open the parcel in your Sugargoo account and inspect its logistics details. Record the tracking number, last scan and date. The seller’s domestic parcel and the international parcel have different journeys, so use the number shown for the shipment you are checking.'],
 ['Read the latest event in context','Label creation, carrier pickup and local handoff are different events. Check the last scan location and timestamp before interpreting a gap. A receiving carrier may only show the parcel after handoff.'],
 ['Send a focused support request','When progress looks unusual for the selected route, send the parcel ID, country and latest event to Sugargoo support. Include a screenshot where the carrier and platform show conflicting updates so the agent can identify the stage quickly.']
 ]],
 ['returns-refunds','How Sugargoo returns and refunds work','Check the order stage, document the issue, and follow the refund status.',sources.returns,[
 ['Start with the item’s current stage','Locate the purchase in your account and check whether it has been purchased, sent by the seller or stored in the warehouse. The available actions depend on that stage and the seller’s terms. When you see a problem in warehouse photos, open the request before arranging international shipment.'],
 ['Give the agent evidence it can use','Include the order ID, intended option and a clear picture of the discrepancy. Ask which action is available and whether return shipping or other charges apply. Track the due date shown in the order and check for replies.'],
 ['Follow the item and the funds','Check seller receipt, request approval and credited funds as separate events. Confirm where the funds are recorded and retain the case details until you can reconcile the refund.']
 ]]
] as const;
export const faq = [
 ['Where do I search for a product?','The search box opens CNFansSP’s results for what you type. Try Jersey or choose a category.',sources.detail],
 ['What does product ID 7632511460 identify?','It identifies Jersey-60 on Weidian. CNFansSP’s detail page for the same listing is numbered 6667.',sources.detail],
 ['Where do I register for Sugargoo?','Open the Sugargoo website and use its registration option. Account creation takes place on Sugargoo.',sources.account],
 ['Where does a product card take me?','The card opens its matching CNFansSP detail page so you can review the listing and original seller link.',sources.detail],
 ['Where do the product photos come from?','Product photos are loaded directly from CNFansSP. Your warehouse QC photos are tied to your Sugargoo order.',sources.qc],
 ['Can I buy from a Weidian link?','Copy the full item link and paste it into Sugargoo. Verify the imported details and options before submitting.',sources.weidian],
 ['Can I paste a Taobao share link?','Open the share link to verify the destination. Use the complete product URL if the share link fails to import.',sources.taobao],
 ['What should I check for 1688 orders?','Check the seller’s minimum quantity and the price tier for the amount and variant you want.',sources.wholesale],
 ['Why does a product link fail to load?','Check that it opens a current item page and retains its item ID. A store page or an expired share link may fail.',sources.taobao],
 ['What is DIY Order?','It lets you submit a manual request with a seller URL, variant, quantity and relevant product details.',sources.diy],
 ['What if the imported color or size is wrong?','Compare it with the seller page and confirm the desired option with the agent before paying.',sources.order],
 ['Does the catalog price include international shipping?','Use the catalog number as an item reference. Check purchase costs and international parcel shipping in the respective Sugargoo flows.',sources.estimate],
 ['Where can I see warehouse QC photos?','Open your warehouse item or order in Sugargoo and check its inspection photos.',sources.qc],
 ['What can QC photos show?','They can help confirm visible details such as the label, variant, quantity and condition.',sources.qc],
 ['What if a QC photo is unclear?','Ask about the exact missing view or measurement and identify the item in your request.',sources.qc],
 ['How do I estimate shipping?','Use Sugargoo’s calculator with the destination, parcel weight, dimensions and item type.',sources.estimate],
 ['Why can dimensions affect the quote?','Some lines price by volumetric weight. Compare the billing rules for the routes offered for your parcel.',sources.estimate],
 ['What is rehearsal shipping?','It is a pre-shipment packing simulation that helps establish the packed weight and dimensions.',sources.rehearsal],
 ['Can I ship several warehouse orders together?','Review which items can be grouped in the parcel workflow and check the available routes for the combined contents.',sources.rehearsal],
 ['Where do I find parcel tracking?','Open the parcel in Sugargoo and use its logistics details or the international tracking number.',sources.tracking],
 ['What if my parcel has no recent scan?','Check the latest scan and its date, then give support the parcel ID and latest known event if needed.',sources.tracking],
 ['How do I request a return?','Open the order and use its available after-sales action. Include the reason and any photo evidence before sending it internationally.',sources.returns],
 ['Where do I check a refund?','Check the after-sales request and the account transaction record for the credited amount and status.',sources.returns],
 ['Does the language menu translate seller titles?','The menu translates the catalog interface. Product names remain as provided by CNFansSP.',sources.detail]
] as const;
