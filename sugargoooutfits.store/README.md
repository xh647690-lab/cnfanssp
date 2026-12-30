# sugargoooutfits.store

Independent Sugargoo outfit discovery catalog. All product titles, prices, category images, and detail links are loaded from CNFansSP. No database.

Build: `npm run build`. Deploy from this directory with Wrangler using an authorized Cloudflare account that owns this domain. The Worker configuration targets only sugargoooutfits.store. No credentials are stored in this repository.

16 canonical sitemap routes; 26 locale packs; 24 FAQs; 10 guides. Set GA4_MEASUREMENT_ID as a Worker variable only after creating/verifying a dedicated GA4 web stream for this domain.
