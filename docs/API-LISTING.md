# Ace Custom Tailors — API Listing (post-audit)

Generated after auditing the deployed frontend and aligning Strapi to the pages
the site actually renders. Strapi v4 · base URL below.

- **Local:** `http://localhost:1337`
- **Production (Render):** `https://ace-tailors-strapi.onrender.com`

All content endpoints are under `/api`. Reads are public; writes (create) are
public for form/order submissions. Wrap POST bodies in `{ "data": { ... } }`.
Add `?populate=*` (or nested populate) to include relations/media. Media URLs
are relative (`/uploads/..`) — prefix with the Strapi host.

Route mapping key: **FE route** = the frontend page this powers.

---

## 1. Catalog

| Method | Endpoint | FE route | Notes |
|---|---|---|---|
| GET | `/api/products` | `/shop` | list; filter `filters[isFeatured][$eq]=true`, `filters[category][slug][$eq]=…`, `filters[slug][$eq]=…` |
| GET | `/api/products?filters[slug][$eq]=<slug>&populate=*` | `/shop/[slug]` | product detail |
| GET | `/api/categories?sort=displayOrder:asc&populate=*` | shop filters / nav | |
| GET | `/api/testimonials?filters[isApproved][$eq]=true&sort=displayOrder:asc` | home + landing pages | |
| GET | `/api/wedding-packages?filters[isActive][$eq]=true&populate=*` | wedding | |

**Product attributes** (aligned to `/shop/[slug]` UI):
`name, slug, category(rel), productType, description, shortDescription,
price, salePrice, compareAtPrice, images(media[]),
rating, reviewCount, fabricDetail, fabricOptions, fabricSwatches(fabric[]),
sizes, fits, pattern, colors,
descriptionTab, fabricTab, instructionTab, shippingTab,
relatedProducts(rel), isCustomizable, isFeatured, isActive, seoTitle, seoDescription`

- **fabricSwatches** — repeatable component `{ name, subtitle, image }` (the swatch strip on the detail page).
- **fits** / **colors** — JSON arrays (e.g. `[{type,label}]`, `[{id,hex,label}]`).
- **descriptionTab/fabricTab/instructionTab/shippingTab** — the 4 accordion sections.

---

## 2. Landing pages (CMS single-types)

| Method | Endpoint | FE route |
|---|---|---|
| GET | `/api/custom-suits-page?populate=deep` | `/custom-made-suits` |
| GET | `/api/wedding-suits-page?populate=deep` | `/wedding-suits` |
| GET | `/api/made-to-measure-page?populate=deep` | `/made-to-measure` ⟵ **new** |
| GET | `/api/alterations-page?populate=deep` | `/alterations` ⟵ **new** |
| GET | `/api/custom-dresses-page?populate=deep` | `/women/custom-suits` |
| GET | `/api/about-page?populate=deep` | `/about` |
| GET | `/api/contact-info` | footer / `/contact` |
| GET | `/api/faq?populate=*` | FAQ blocks |

**Shared page shape:** `hero`, `sections[]`, `features[]`, `faqs[]`, `seoTitle`, `seoDescription`.
- **made-to-measure-page** adds `fabrics[]` (fabric component) + `processSteps[]`.
- **alterations-page** adds `serviceHighlights[]` (feature) + `processSteps[]`.

**Component shapes:**
- `hero` — `eyebrow, heading, highlight, subheading, primaryCta{Label,Href}, secondaryCta{Label,Href}, image`
- `content-block` (section) — `eyebrow, title, body(richtext), image, ctaLabel, ctaHref`
- `feature` — `title, description, icon, image`
- `fabric` — `name, subtitle, image`
- `process-step` — `stepNumber, title, description, image`
- `faq-item` — `question, answer`

> Use nested populate for images inside components, e.g.
> `?populate[hero][populate]=*&populate[sections][populate]=*&populate[fabrics][populate]=*`

---

## 3. Submissions (POST — public)

| Method | Endpoint | FE form | Required fields |
|---|---|---|---|
| POST | `/api/appointments` | Book appointment | firstName, lastName, email, phone, serviceType, preferredDate, preferredTime |
| POST | `/api/suit-build-orders` | Suit builder | customerName, customerEmail, fabric, style, lapel, buttons, lining, fit |
| POST | `/api/rental-orders` | Rental enquiry | customerName, customerEmail |
| POST | `/api/lead-inquiries` | Contact form | name, email, message |
| POST | `/api/orders` | Checkout | orderNumber, customerName, customerEmail, items, total |

**Enums**
- appointment.serviceType: `consultation | fitting | alteration | rental | measurement | wedding-consultation`
- rental.eventType: `wedding | prom | gala | corporate | other`
- order.paymentStatus: `pending | paid | failed | refunded`
- order.orderStatus: `placed | confirmed | in-production | shipped | delivered | cancelled`

---

## 4. Orders (read)

| Method | Endpoint | Notes |
|---|---|---|
| GET | `/api/orders?populate=*` | list |
| GET | `/api/orders?filters[orderNumber][$eq]=<no>` | `/shop/order-confirmed` lookup |

---

## 5. Next.js API routes (frontend BFF — host = the Next app)

These validate input, persist to Strapi, and send email/SMS. Prefer these from the UI.

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/appointments` | booking + confirmation/admin emails |
| POST | `/api/suit-builder` | suit order + emails |
| POST | `/api/rental` | rental enquiry + admin email |
| POST | `/api/contact` | lead inquiry + admin/auto-reply emails |
| GET | `/api/sms-reminder` | Vercel cron; `Authorization: Bearer <CRON_SECRET>` |

---

## Full content-type inventory (17)

**Catalog:** product, category, testimonial, wedding-package
**Pages:** custom-suits-page, wedding-suits-page, **made-to-measure-page**,
**alterations-page**, custom-dresses-page, about-page, contact-info, faq
**Submissions:** appointment, suit-build-order, rental-order, lead-inquiry, order

**Components (6):** sections.hero, sections.content-block, sections.feature,
sections.fabric, sections.process-step, sections.faq-item

---

## Changes made in this audit pass (NOT pushed)

1. **Added** `made-to-measure-page` single-type (site had `/made-to-measure`, no API).
2. **Added** `alterations-page` single-type (site had `/alterations`, no API).
3. **Added** `sections.fabric` component (fabric swatch: name/subtitle/image).
4. **Added** `sections.process-step` component (numbered process timeline).
5. **Enriched** `product` with `fabricSwatches` (image swatches) + `compareAtPrice`
   (frontend detail page uses `compareAtPrice`).
6. Granted public `find` permissions for the two new pages (bootstrap).

Verified via `strapi ts:generate-types` (0 errors) and `tsc --noEmit` (clean).
Not yet deployed — new tables/permissions apply on next Strapi boot/deploy.

## Frontend wiring status (important)

The live site currently renders from **static data files** (`client/data/*`,
`client/app/shop/[slug]/data.ts`, `client/lib/alterations-data.ts`), NOT from
these APIs. The Strapi APIs above now match those shapes, so wiring each page to
`fetch` from Strapi is the remaining integration step (frontend work).
