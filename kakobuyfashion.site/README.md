# KakoBuy Finds preview
Independent directory, not official agent site. All product/title/image/price/category/detail records come from CNFansSP on request; no database. Public official logo: https://nstatic.kakobuy.com/www/pic/kkb/logo.png . Browser favicon reused from prior independent KakoBuy branch pending current asset verification.

## Keyword research (2026-12-21)
Search-visible competitor terms, not search-volume estimates:
- KakoBuy spreadsheet, KakoBuy product links, KakoBuy categories — https://kakobuypicklist.com/
- KakoBuy spreadsheet guide, compare listings, QC photos, shipping — https://kakohub.net/guide/
- purchase order, manual order, warehouse, inspection, outbound shipping — https://item3.kakobuy.com/index/information?information_id=12
- purchase / quality inspection / storage / shipping — https://item3.kakobuy.com/index/information?information_id=3
- shipping cost and estimate — https://www.kakobuy.com/tools/estimate
- fees — https://www.kakobuy.com/service/help/question?cid=35&id=74
- inspection rules — https://www.kakobuy.com/service/help/question?id=89
- storage period — https://www.kakobuy.com/service/help/question?id=1
- registration — https://www.kakobuy.com/register

The original editorial content covers spreadsheet workflow, QC, shipping cost, Weidian ordering, warehouse, agent comparison, sizes, finding products, registration and parcel tracking. No search volumes or rankings have been invented. Localized editorial text is inherited from the previous project vocabulary. Product titles are live source titles; translate recognizable generic category prefixes while preserving source identifiers.

Build: npm run build.

## Language behavior
All 27 UI dictionaries are applied on server render from a first-party language cookie and also synchronously on selector change without navigation. The chosen language persists in both first-party cookie and localStorage. Generic source titles such as “Short Sets-3” are localized with the original number. Arbitrary source names that cannot be reliably translated offline use a translated source category/listing label and the real CNFansSP listing ID; the actual source title and detail link are retained, not guessed or sent to external translation services. The English option preserves the original title.

Production deployment: independent Cloudflare Worker configured for kakobuyfashion.site; production branch deploy-kakobuyfashion-site.
