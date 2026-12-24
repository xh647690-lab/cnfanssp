# litbuydeals.store
Independent LitBuy directory. No local product database. Live CNFansSP catalog, 26 locale dictionaries, 24 FAQs and 10 articles. The standalone Worker in dist/server/index.js embeds the site template, brand identity files and locale data; no separate build is needed to deploy this repository directory.
Deploy from this directory: npx wrangler deploy --config wrangler.toml
Assign the dedicated GA4 measurement ID via GA_MEASUREMENT_ID for this Worker only.
Production sitemap: https://litbuydeals.store/sitemap.xml (16 canonical URLs).
