# Ace Custom Tailors — Figma Coverage

Figma file: **Vefogix UI** · page **"Ace- Custom Tailers"**
(The file also contains a large unrelated "Vefogix" / marketplace product — ignore those frames.)

Legend: ✅ done · 🟡 partial · ⬜ not started
Columns: **Frontend** = built in `client/` · **Backend** = Strapi content-type + API + seed data (incl. images)

---

## Ace Custom Tailors pages

| # | Figma frame | Route | Frontend | Backend (API + data) |
|---|-------------|-------|:--------:|:--------------------:|
| 1 | Home page (`11696:13222`) | `/` | ✅ full homepage, all sections, Figma-matched | ✅ products, categories, testimonials, wedding packages, FAQ, contact — all seeded w/ images |
| 2 | Custom Made Suit page (`11696:13464`) | `/custom-made-suits` | ⬜ | ✅ `custom-suits-page` single-type (hero + sections + features + FAQs + images) |
| 3 | Wedding Suits page (`11696:13743`) | `/wedding-suits` | ⬜ | ✅ `wedding-suits-page` single-type |
| 4 | Custom Dresses page (`11696:14004`) | `/women` (custom dresses) | ⬜ | ✅ `custom-dresses-page` single-type |
| 5 | Card / shop listing (`11696:14259`) | `/shop` | ⬜ | ✅ `products` + `categories` w/ filters facets (pattern, color, size, price fields) |
| 6 | Card details / product detail (`11696:14611`) | `/shop/[slug]` | ⬜ | ✅ `product` enriched: rating, fabricDetail, fits, colors, 4 accordion tabs, relatedProducts, image gallery |
| 7 | Payment page (`11731:10605`) | checkout | ⬜ | ✅ `order` content-type (items, addresses, totals, payment/order status) |
| 8 | Order Confirmed page (`11889:11257`) | order confirmation | ⬜ | ✅ served by `order` (read by orderNumber) |
| 9 | ACE login/account (`11670:10747`) | `/account` | ⬜ | 🟡 Strapi users-permissions available; no custom auth flow built yet |
| — | About Us | `/about` | ⬜ | ✅ `about-page` single-type (story, sections, features, years) |
| — | Contact Us | `/contact` | ⬜ | ✅ `contact-info` single-type (address, phone, email, hours, map, socials) |

---

## Homepage sections (frame 1) — detail

| Section | Frontend | Backend source |
|---------|:--------:|----------------|
| Top promo bar + socials | ✅ | static |
| Hero ("Bespoke Suits… Occasion") | ✅ | static (could move to a `home-page` single-type later) |
| Shop By Category | ✅ | `categories` |
| Wedding Season banner | ✅ | static / `wedding-suits-page` |
| How It Works | ✅ | static |
| Why Choose Us | ✅ | static (also in page `features`) |
| Explore Collections mosaic | ✅ | static |
| Featured Products | ✅ | `products?filters[isFeatured]=true` (live) |
| Testimonials | ✅ | `testimonials` (live) |
| FAQ | ✅ | `faq` (live) |
| Trust badges + footer | ✅ | `contact-info` for footer details |

---

## Backend content-types built (Strapi v4, PostgreSQL)

**Catalog:** `product` (enriched), `category`, `testimonial`, `wedding-package`
**Pages (CMS):** `custom-suits-page`, `wedding-suits-page`, `custom-dresses-page`, `about-page`, `contact-info`, `faq`
**Submissions:** `appointment`, `suit-build-order`, `rental-order`, `lead-inquiry`, `order`
**Components:** `sections.hero`, `sections.content-block`, `sections.feature`, `sections.faq-item`

All catalog + page content is **seeded with real Figma images** uploaded into the Strapi media library.
Public API permissions are auto-granted on boot (`server/src/index.ts`).

---

## What's NOT done yet

- **Frontend inner pages** (rows 2–9 above) — only the homepage is built in `client/`. The backend/APIs for them are ready to wire up.
- **Auth/account flow** (login, register, order history) — Strapi users-permissions exists but no custom UI/flow.
- **Payment integration** — the `order` model exists; no Stripe/gateway wired.
- **Real per-page Figma images** — products/pages currently cycle a shared pool of 6 real suit images. Unique images per card can be swapped in via Strapi admin or a larger Figma export.
- **Search (Meilisearch)** — frontend `SearchBar` exists; indexer not set up.

---

## API collection

Import **`docs/ace-api.postman_collection.json`** into Postman/Insomnia.
Set the `baseUrl` variable (default `http://localhost:1337`). See `docs/API.md` for details.
