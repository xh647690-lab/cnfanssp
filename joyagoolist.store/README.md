# joyagoolist.store

Standalone Cloudflare Worker, no database. Catalog data is fetched from CNFansSP. Current release as of 2027-01-02: 50 English long-form articles and 216 completed non-English full article drafts out of 1,250 (five individual articles in all 26 languages). 1,034 remaining variants render the original English content with a translation-pending notice and noindex. The canonical sitemap contains 56 URLs. Site-specific GA_MEASUREMENT_ID remains configured in Cloudflare, not shared with other domains.

The original editorial-source.tar.gz is the previous source checkpoint. The latest complete editable source snapshot is editorial-source-20270102.tar.gz.b64; decode it with `base64 -d editorial-source-20270102.tar.gz.b64 > editorial-source-20270102.tar.gz` and unpack. Current worker.mjs was checked against all 1,300 article-language combinations, including translated and pending variants, before deploying.
