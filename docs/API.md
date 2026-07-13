# Ace Custom Tailors — API Reference

Strapi v4 backend. Base URL: `http://localhost:1337` (local). All endpoints under `/api`.

**Import the Postman collection:** [`ace-api.postman_collection.json`](./ace-api.postman_collection.json)
Set the `baseUrl` collection variable.

## Conventions

- **Reads** are public GET. **Writes** are public POST (for form/order submissions only).
- **Populate relations/media:** append `?populate=*` (one level) or nested, e.g.
  `?populate[hero][populate]=*&populate[sections][populate]=*`.
- **Media URLs are relative** (`/uploads/x.png`) — prefix with the Strapi host.
- **Filtering (Strapi syntax):** `?filters[field][$eq]=value`, `$in`, `$contains`, etc.
- **Sorting:** `?sort=field:asc`. **Pagination:** `?pagination[page]=1&pagination[pageSize]=12`.
- Response shape: `{ data, meta }`. Collections → `data` is an array; single-types → `data` is an object.
  Each entity is `{ id, attributes: {...} }`.

## Endpoints

### Catalog (GET, public)
| Endpoint | Notes |
|---|---|
| `GET /api/products` | filter `filters[isFeatured][$eq]=true`, `filters[category][slug][$eq]=…`, `filters[slug][$eq]=…` |
| `GET /api/categories` | `sort=displayOrder:asc` |
| `GET /api/testimonials` | `filters[isApproved][$eq]=true` |
| `GET /api/wedding-packages` | `filters[isActive][$eq]=true` |

**Product attributes:** name, slug, description, shortDescription, price, salePrice,
category (rel), images (media[]), fabricOptions, sizes, isCustomizable, isFeatured, isActive,
seoTitle, seoDescription, **productType, rating, reviewCount, fabricDetail, fits, pattern,
colors, descriptionTab, fabricTab, instructionTab, shippingTab, relatedProducts**.

### Pages / CMS (GET, public single-types)
`GET /api/custom-suits-page`, `/api/wedding-suits-page`, `/api/custom-dresses-page`,
`/api/about-page`, `/api/contact-info`, `/api/faq`.
Each page has `hero`, `sections[]`, `features[]`, `faqs[]`, `seoTitle`, `seoDescription`.

### Submissions (POST, public — body wrapped in `{ "data": { … } }`)
| Endpoint | Required fields |
|---|---|
| `POST /api/appointments` | firstName, lastName, email, phone, serviceType, preferredDate, preferredTime |
| `POST /api/suit-build-orders` | customerName, customerEmail, fabric, style, lapel, buttons, lining, fit |
| `POST /api/rental-orders` | customerName, customerEmail |
| `POST /api/lead-inquiries` | name, email, message |
| `POST /api/orders` | orderNumber, customerName, customerEmail, items, total |

**Enums:**
- appointment.serviceType: `consultation | fitting | alteration | rental | measurement | wedding-consultation`
- rental.eventType: `wedding | prom | gala | corporate | other`
- order.paymentStatus: `pending | paid | failed | refunded`
- order.orderStatus: `placed | confirmed | in-production | shipped | delivered | cancelled`

### Next.js API routes (frontend BFF — host = the Next app, e.g. `http://localhost:3000`)
These validate input, persist to Strapi, and send email/SMS. Prefer these from the frontend.
| Route | Purpose |
|---|---|
| `POST /api/appointments` | booking + confirmation/admin emails |
| `POST /api/suit-builder` | suit order + emails |
| `POST /api/rental` | rental enquiry + admin email |
| `POST /api/contact` | lead inquiry + admin/auto-reply emails |
| `GET /api/sms-reminder` | Vercel cron; `Authorization: Bearer <CRON_SECRET>` |

## Auth (for admin/private access)
Public role covers everything the site needs. For authenticated server-to-server access,
create an API token in Strapi admin (**Settings → API Tokens**) and send
`Authorization: Bearer <token>`.
