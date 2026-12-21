# kakobuycollections.store
Standalone KakoBuy collections directory. Dedicated Cloudflare Worker reads product data and images from CNFansSP in real time. No local product DB. 26 languages, 24 FAQ, 10 guides. Sitemap contains 16 canonical URLs.
Deploy this folder only via Cloudflare Workers with Wrangler. Set GA4_MEASUREMENT_ID to the dedicated site's Google Analytics web measurement ID; only use this site's verified GOOGLE_SITE_VERIFICATION and BING_SITE_VERIFICATION values if HTML verification is needed. No old-site tokens or analytics IDs are included.

## Cloudflare build configuration
Worker: `kakobuycollections-store`. Production branch: `deploy-kakobuycollections-store`. Root: `kakobuycollections.store`. Deploy command: `npx wrangler deploy`. Preview builds disabled; leave all other Workers untouched.
