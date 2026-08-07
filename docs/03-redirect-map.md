# SEO Redirect Map (301) — Legacy → New

**Goal:** preserve search authority when the old acecustomtailors.com URLs change. All redirects are **301 (permanent)** so PageRank transfers.

Implemented in code: `client/lib/redirects.mjs` (consumed by `next.config.mjs` → `redirects()`).

## How to finalise this map
1. Export the **actual** old-site URLs. Best sources, in order:
   - Google Search Console → **Pages** report (URLs Google already indexed).
   - The old site's `sitemap.xml`.
   - A crawl of the old site (Screaming Frog / `wget --spider`).
2. For each old URL that **changed**, add `{ source, destination, permanent: true }`.
3. Do **not** redirect a path that is already a live route (it would shadow the page).
4. Re-deploy; verify with `curl -I https://www.acecustomtailors.com/<old-path>` → expect `301` + correct `Location`.

## Currently mapped (high-confidence legacy patterns)

| Old path | → New path |
|---|---|
| /custom-suits, /suits | /custom-made-suits |
| /tuxedo-rental, /tuxedo-rentals, /rentals | /rental-suit |
| /wedding, /weddings | /wedding-suits |
| /alterations-tailoring | /alterations |
| /appointments, /book | /book-appointment |
| /contact-us | /contact |
| /about-us | /about |
| /store-locations, /location | /locations |
| /womens, /ladies | /women |

## Pending (needs the real old-URL export)
- Old product/category URLs (e.g. `/product/...`, `/shop/...?p=`, `/category/...`) → map to new `/shop/[slug]` or catalog pages.
- Any `.html` / trailing-slash variants Google indexed.
- Blog/other legacy content, if any.

> Once the GSC Pages export is provided, this table is completed and mirrored into `redirects.mjs`.
