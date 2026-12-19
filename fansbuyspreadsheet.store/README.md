# FansBuy Picks — fansbuyspreadsheet.store
No database. Product records are fetched live from cnfanssp.com at request time. Production robots allow crawling; sitemap includes 16 canonical URLs. Source product titles and prices remain original.

v2: 22 localized FAQ questions and 10 shopping guides, with topic-specific source links and pagination. Home shows three FAQ and three article previews. Research is in src/research.json (organic keywords, no traffic-volume estimates). Official FansBuy logo and favicon served as local copies from brand assets; product info remains live from CNFansSP. Generic category-style product names localized while original title remains available; actual brand/model names unchanged.
Build: python build.py
Test: node test.mjs

v3 language repair: every UI/product image label (including hero), language control, suffix, document metadata and internal navigation now use the chosen locale. Query parameter, cookies and browser storage preserve the selected language across pages; switching uses history.replaceState without reloading. Generic source titles are locally mapped; if a previously unseen non-generic title is encountered, non-English views show a localized product label plus the real source listing ID, with its exact source title retained in source data. The original detail URL is unchanged.
Regression: node test-switch.mjs
