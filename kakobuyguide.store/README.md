# kakobuyguide.store

Dedicated Cloudflare Worker: `kakobuyguide-store`.

Production branch: `deploy-kakobuyguide-store`. Root directory: `kakobuyguide.store`.

Deploy from this directory with `npx wrangler deploy`. Product data and product links originate from cnfanssp.com; no database is required.

The sitemap contains 16 internal URLs. Configure this domain's own `GA4_ID`, `GSC_VERIFY`, and `BING_VERIFY` variables in its Worker settings; do not reuse another domain's analytics ID.
