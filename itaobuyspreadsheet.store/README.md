# iTaoBuy Spreadsheet — itaobuyspreadsheet.store

Standalone Cloudflare Worker. Real product catalog images, prices and links read from CNFansSP. No database. 22 supported interface languages; product identifiers are preserved. FAQ, guides, product directory, categories, sitemap.xml and robots.txt.

Deploy from this folder only: `npx wrangler deploy`. Configure the exact custom domain separately under the dedicated Worker. Optional environment variables: GA_ID (dedicated measurement ID only), GSC_VERIFICATION, BING_VERIFICATION. No credentials in source.
