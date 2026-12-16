# eastmallbuyfinds.site
Standalone Cloudflare Worker. Product titles, prices and images come from CNFansSP. The runtime fetches current source data and uses source-only snapshots as a fallback. No separate database.
Deploy from this directory using Wrangler and the scoped custom-domain route in wrangler.toml. The complete deployable source lives in dist/server, with language dictionaries in separate modules. The original logo and icon are embedded in index.js. Independent analytics must be configured with this domain's own measurement ID.
