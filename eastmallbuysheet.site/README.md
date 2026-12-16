# eastmallbuysheet.site
Standalone Cloudflare Worker; source uses live public CNFansSP data. All 22 locales and 24 FAQ / 10 guides are bundled. Deploy only this directory using Wrangler. Configure GA_MEASUREMENT_ID as the independent property stream ID, and optional GSC_VERIFICATION/BING_VERIFICATION via Worker environment variables. Sitemap and robots are served by the Worker. No database.
