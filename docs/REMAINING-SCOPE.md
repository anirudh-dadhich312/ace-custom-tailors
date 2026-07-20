# Ace Custom Tailors — Remaining Scope (What's Left)

Snapshot of what's DONE vs. what's still to build, mapped to the proposal phases.
Milestone 1 (core structure, homepage, product pages, CMS) is **complete and
live**. This covers the Milestone 2 remainder.

Live: https://ace-custom-tailors.vercel.app · CMS: https://ace-tailors-strapi.onrender.com/admin

---

## ✅ DONE (live)

- Monorepo, Next.js + Strapi + PostgreSQL, deployed (Vercel + Render)
- **17 content-types** in Strapi, all seeded, admin working
- **Cloudinary media** — images on CDN, survive redeploys
- Homepage, Header/Footer/nav, ~19 pages
- **Shop** (`/shop`) — live products, filters, pagination (Strapi-driven)
- **Product detail** (`/shop/[slug]`) — Strapi-driven with fallback
- **Global search** — header → `/search` (Strapi)
- **Build Your Suit** wizard (`/build-your-suit`) — 7 steps + live preview + submit
- **Book Appointment** (`/book-appointment`) → saves + emails
- **Contact form** → saves lead + emails
- **Checkout** → creates order in Strapi
- **SEO:** sitemap.xml + robots.txt, schema markup component
- Live chat (Tawk), landing pages (custom-suits, wedding, made-to-measure,
  alterations, women, about, contact) rendered

---

## 🟡 PARTIAL — needs finishing

| Item | What's missing |
|---|---|
| **Landing pages → CMS** | Pages render static content; Strapi page-types are seeded but not yet READ by the frontend. Wire them so client edits show live. |
| **Homepage Featured Products** | Component exists + fetches Strapi, but is commented out on the homepage. Enable it. |
| **Checkout payment** | Order is saved, but there's **no real payment gateway** (only card-brand icons + mock form). Needs Stripe/Razorpay. |
| **Email/SMS in production** | Code is wired, but needs `RESEND_API_KEY` + Twilio creds set on the host to actually send. |
| **Wishlist** | Local-only (doesn't persist across refresh). Needs a shared context + localStorage. |
| **301 redirects** | Scaffolding present; real old-URL → new-URL map to be filled from the WordPress site. |

---

## ❌ NOT STARTED — pages/features to build

### Pages (Phase 2–3)
- **`/cart`** — real shopping cart (with add-to-cart + persistence)
- **`/account`** + `/account/{orders, measurements, appointments}` — customer account area
- **`/rental-suits`** — tuxedo rental browse + configure + book
- **`/wedding-packages`** — group/wedding booking page
- **`/wedding-suits/[type]`** (Formal / Destination / Informal / Traditional)
- **`/wedding-suits/colour/[colour]`** (Blue / Tan / Linen / Green / Burgundy / Black)
- **`/women`** hub + `/women/{dresses, shirts, pants, skirts, tuxedos}`
- **`/custom-made-shirt`, `/custom-made-shoe`, `/custom-made-pants`**
- **`/locations`** — store locations

### Features (Phase 3–5)
- **Auth / customer login** (sign-in/up are UI-only right now)
- **Payment gateway** (Stripe / Razorpay) on checkout
- **Meilisearch** (spec wants it; current search uses Strapi filtering — works but simpler)
- **Google Reviews integration** (live reviews)
- **Abandoned-design follow-up email** (48h automation) — needs a scheduled job
- **Twilio SMS reminder scheduling** (route exists; needs a cron trigger)

### Phase 6–7
- **Full 301 redirect map** from the current WordPress URLs
- **Google Search Console** setup + sitemap submission
- **PageSpeed 90+** pass, cross-browser QA, staging environment, automated backups

---

## Suggested next order (Milestone 2)

1. **Wire landing pages to CMS** + enable homepage Featured Products (makes the
   CMS fully drive the site — big client value)
2. **Cart + `/account` area** (core e-commerce)
3. **Payment gateway** on checkout
4. **Auth** (login/register/account)
5. **Rental flow + wedding sub-pages + women's sub-pages + shirt/shoe/pants**
6. **Meilisearch, Google Reviews, email/SMS automation**
7. **SEO migration (redirects, GSC), QA, staging, backups, launch**
