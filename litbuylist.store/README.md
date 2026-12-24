# litbuylist.store

Standalone Cloudflare Worker deployment. Only CNFansSP catalog data and product photos are accessed; no database. 26 language packs, 24 FAQs and 10 guides.

Build with `npm run build`; deploy only from this folder. The production domain was bound from the Cloudflare dashboard, using its authenticated session without a build API token. This repository branch is the versioned source; Git-triggered builds have not been connected.

Independent Google Analytics 4: `G-7VEF71151B`, configured as `GA4_MEASUREMENT_ID` in production and Wrangler. Google and Bing verification records are unique to this zone; do not remove them. Canonical sitemap: https://litbuylist.store/sitemap.xml (16 URLs).
