# eastmallbuyqc.store
Standalone public directory. No database; product image, title, price and details originate from CNFansSP. The Worker retrieves current source product listings; the included genuine source snapshot is a failure fallback.
Build: python3 build.py. Deploy with wrangler deploy. Only this domain is configured as a custom domain.
Set the Worker variable GA_MEASUREMENT_ID to the site's dedicated GA4 measurement ID after creating its own property.
