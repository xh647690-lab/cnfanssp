# hipobuyhaul.store
Independent Astro site + stateless Cloudflare worker. Product data and image URLs are read live from CNFansSP, no database. 16 canonical routes, 26 locale packs, 24 FAQs and 10 guides.
Build: npm install && npm run build. Deploy only via this folder's Wrangler configuration. The GA_MEASUREMENT_ID Worker variable must be dedicated to hipobuyhaul.store and absent until verified.
