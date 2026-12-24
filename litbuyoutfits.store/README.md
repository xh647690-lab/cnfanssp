# litbuyoutfits.store
Production copy of the approved LitBuy preview. Independent CNFansSP directory: live products/images/links only, no database, no checkout, no fake catalog. 26 languages, 24 FAQs, 10 guides. Official brand files unchanged from litbuy.com.
Build: npm run build. Cloudflare Worker entry: dist/server/index.js. Cloudflare build command: npm run build; deploy command: npx wrangler deploy; root directory litbuyoutfits.store. Independent worker name litbuyoutfits-store.
Configure only this worker's GA4_MEASUREMENT_ID, GSC_VERIFICATION and BING_VERIFICATION if needed; no shared GA4 ID. Sitemap: https://litbuyoutfits.store/sitemap.xml (16 URLs); robots and canonical configured.
