# Ace Custom Tailors — Project Status (Spec vs. Reality)

Deep audit of the codebase against `AceCustomTailors_Technical_Spec.md`.
Legend: ✅ done · 🟡 partial / built-but-not-wired · ❌ not started

Live: frontend https://ace-custom-tailors.vercel.app · backend https://ace-tailors-strapi.onrender.com

---

## 1. FRONTEND — Pages

### ✅ Pages that EXIST
| Route | Data source | Functional? |
|---|---|---|
| `/` (home) | mostly static; FeaturedProducts (Strapi) is **commented out** | ✅ renders |
| `/shop` | **Strapi (dynamic)** + static fallback | ✅ live products, filters, pagination |
| `/shop/[slug]` (product detail) | **static** (`app/shop/[slug]/data.ts`) | 🟡 renders, not from Strapi |
| `/search` | **Strapi (dynamic)** | ✅ global search works |
| `/custom-made-suits` | static (`@/data`) | ✅ renders |
| `/wedding-suits` | static | ✅ renders |
| `/made-to-measure` | static | ✅ renders |
| `/alterations` | static | ✅ renders |
| `/women/custom-suits` | static | ✅ renders |
| `/women/alterations` | static | ✅ renders |
| `/about` | static | ✅ renders |
| `/contact` | form → **live** `/api/contact` | ✅ functional |
| `/book-appointment` | form → **live** `/api/appointments` | ✅ functional (just added) |
| `/checkout` | static items; → **live** Strapi order | 🟡 saves order, NO real payment |
| `/shop/order-confirmed` | static | ✅ renders |
| `/wishlist` | static + local state | 🟡 doesn't persist |
| `/sign-in`, `/sign-up` | forms → **console.log only** | ❌ no real auth |

### ❌ Pages in SPEC that are MISSING
| Spec route | Notes |
|---|---|
| **`/build-your-suit`** | ⚠️ **11 components already built** (BuilderWizard + 7 steps + live preview) — just needs a page file to mount them. High value, low effort. |
| **`/rental-suits`** | Tuxedo rental browse/config/book — not started |
| **`/wedding-packages`** | Group/wedding booking page — not started |
| **`/wedding-suits/[type]`** | Formal / Destination / Informal / Traditional — not started |
| **`/wedding-suits/colour/[colour]`** | Blue/Tan/Linen/Green/Burgundy/Black — not started |
| **`/women`** (hub) + `/women/{dresses,shirts,pants,skirts,tuxedos}` | Only custom-suits + alterations exist; hub + 5 sub-pages missing |
| **`/custom-made-shirt`, `/custom-made-shoe`, `/custom-made-pants`** | Not started |
| **`/cart`** | No cart page; cart icon links to `/shop` |
| **`/account`** + `/account/{orders,measurements,appointments}` | Whole customer account area missing |
| **`/locations`** | Store locations page — not started |

---

## 2. FRONTEND — Cross-cutting features

| Feature | Status | Detail |
|---|---|---|
| Global product search | ✅ | Header → `/search` → Strapi filtering (works) |
| Meilisearch | ❌ | Spec wants Meilisearch; current search is Strapi `$containsi` filtering. `lib/meilisearch.ts` exists but unused. |
| Cart (real) | ❌ | No cart state/context, no `/cart`, no add-to-cart persistence |
| Auth / accounts | ❌ | Login/signup are `console.log`; no session, no account area |
| Payment gateway | ❌ | Checkout shows card-brand ICONS only (Visa/MC/PayPal logos) + mock form. No Stripe/Razorpay. |
| Wishlist persistence | 🟡 | Local React state only — resets on refresh |
| Live chat (Tawk) | ✅ | `TawkChat` component present in layout |
| SEO: sitemap.ts | ❌ | Missing (spec Phase 6) |
| SEO: robots.txt | ❌ | Missing |
| SEO: Schema markup | 🟡 | `SchemaMarkup` component exists; used on some pages |
| SEO: 301 redirects | 🟡 | `next.config.mjs` has redirect scaffold (0 real redirects mapped yet) |
| Product images (live) | ❌🔴 | **BROKEN** — Render free tier wiped uploads. Cloudinary fix is coded + pushed, awaiting 3 keys. |

---

## 3. BACKEND — Strapi content-types

### ✅ All spec content-types EXIST (+ extras)
`product`, `category`, `appointment`, `suit-build-order`, `rental-order`,
`wedding-package`, `testimonial`, `lead-inquiry`, `order`
**Plus** page content-types: `custom-suits-page`, `wedding-suits-page`,
`made-to-measure-page`, `alterations-page`, `custom-dresses-page`, `about-page`,
`contact-info`, `faq`.

- **Product** — enriched beyond spec (rating, fabricSwatches, fits, colors, 4
  accordion tabs, relatedProducts, compareAtPrice). ✅
- Field coverage matches or exceeds spec for all types. ✅

### 🟡 Content-type gaps vs spec
- `RentalOrder` has fields, but no rental **frontend** to feed it.
- `SuitBuildOrder` ready; fed by build-your-suit form (page missing).
- Spec mentions `abandonedEmailSent` / `autoReplySent` flags — present on some
  types; the **automation jobs** that use them are not scheduled.

---

## 4. BACKEND — API routes & automation

| Route | Exists | Wired to |
|---|---|---|
| `GET /api/products` (+ filters, slug) | ✅ | Strapi |
| `GET /api/categories` | ✅ | Strapi |
| `GET /api/wedding-packages` | ✅ | Strapi |
| `GET /api/testimonials` | ✅ | Strapi |
| `POST /api/appointments` | ✅ | Strapi + confirmation & admin email |
| `POST /api/suit-builder` | ✅ | Strapi (+ email helper) |
| `POST /api/rental` | ✅ | Strapi + admin email |
| `POST /api/contact` | ✅ | Strapi lead + admin + auto-reply email |
| `POST /api/sms-reminder` (cron) | ✅ | Strapi + Twilio SMS |
| `POST /api/cart` | ❌ | Spec wants it — not built |
| `POST /api/checkout` | 🟡 | No Next route; checkout POSTs directly to Strapi `/api/orders` (no payment) |

### Automation status
- **Emails (Resend):** wired in routes ✅ — but require `RESEND_API_KEY` set in prod (currently likely unset → emails no-op).
- **SMS (Twilio):** `sms-reminder` cron route exists ✅ — needs Twilio creds + a scheduled trigger (Vercel Cron not configured).
- **Abandoned-design follow-up (48h):** ❌ not implemented (no scheduled job).

---

## 5. INFRASTRUCTURE

| Item | Status |
|---|---|
| Next.js frontend on Vercel | ✅ live |
| Strapi backend on Render | ✅ live |
| PostgreSQL (Render managed) | ✅ live (⚠️ free tier expires ~30 days) |
| Media storage | 🔴 Cloudinary coded, **awaiting keys** (images broken until then) |
| Docker (local dev Postgres) | ✅ |
| Meilisearch service | ❌ not deployed |
| Public API permissions | ✅ auto-granted on boot |
| Seed (products, pages, testimonials, images) | ✅ (idempotent) |
| SSL/HTTPS | ✅ (Vercel + Render both) |
| Automated backups | ❌ not configured |
| Staging environment | ❌ only prod + local |

---

## 6. PRIORITISED GAP LIST (what to build next)

### 🔴 Critical (blocks a credible demo)
1. **Cloudinary keys** → fixes all broken product images (code ready)
2. **`/build-your-suit` page** → mount the 11 already-built components (low effort, core feature)

### 🟡 High value
3. **Product detail `/shop/[slug]` → Strapi** (make the core PDP dynamic)
4. **Cart + `/cart` page** (real add-to-cart with persistence)
5. **Wishlist persistence** (localStorage/context)
6. **SEO: sitemap.ts + robots.txt + real 301 redirects** (Phase 6 — ranking preservation)

### 🟢 Larger features (team planning)
7. **Auth + `/account` area** (orders, measurements, appointments)
8. **Payment gateway** (Stripe/Razorpay) on checkout
9. **Rental flow** (`/rental-suits` + config + booking)
10. **Wedding browse-by-type / by-colour** + **Women's sub-pages** + shirt/shoe/pants pages
11. **Meilisearch** (replace Strapi-filter search)
12. **Abandoned-design email automation** + **Twilio cron scheduling**
13. **Google Reviews integration**, **staging env**, **automated backups**

---

## 7. ONE-LINE SUMMARY

**Foundation + ~17 pages + full backend are live and solid. Search, contact,
booking, and order-creation work end-to-end. The big remaining gaps are:
Build-Your-Suit page (components ready), cart/checkout-payment, auth/account
area, several catalog pages (rentals, wedding sub-pages, women's sub-pages,
shirt/shoe/pants), Meilisearch, SEO files, and — most visibly — the Cloudinary
image fix (awaiting keys).**
