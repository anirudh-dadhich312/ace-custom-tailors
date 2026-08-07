# Sitemap, URL Structure & Content Architecture

Canonical domain: **https://www.acecustomtailors.com**
Auto-generated XML sitemap: `client/app/sitemap.ts` (static routes + live product pages) · `robots.txt`: `client/app/robots.ts`

## URL structure & page inventory

```
/                             Home
├─ /custom-made-suits         Custom suits landing
├─ /made-to-measure           Made-to-measure (+ "send your suit" upload)
├─ /build-your-suit           7-step suit configurator (live preview)
├─ /alterations               Alterations
│
├─ /wedding-suits             Wedding landing
│  └─ /wedding-suits/all-suits   Wedding suit catalog
├─ /wedding-packages          Group / wedding packages
├─ /rental-suit               Tuxedo rental catalog + enquiry
│
├─ /women                     Women's hub
│  ├─ /women/custom-suits
│  ├─ /women/alterations
│  ├─ /women/all-shirts
│  ├─ /women/all-pants
│  ├─ /women/all-skirts
│  ├─ /women/all-tuxedos
│  └─ /women/all-dresses
│
├─ /shop                      Product catalog (filter/search)
│  ├─ /shop/[slug]            Product detail
│  └─ /shop/order-confirmed   Post-checkout confirmation
├─ /cart                      Cart
├─ /checkout                  Checkout (billing → payment)
├─ /wishlist                  Wishlist
│
├─ /book-appointment          Appointment booking
├─ /locations                 Store locations (map, hours, directions)
├─ /about                     About
├─ /contact                   Contact
├─ /search                    Search results
│
├─ Auth:  /sign-in · /sign-up · /forgot-password
├─ Account: /account · /my-account/profile · /my-account/orders · /my-account/change-password
└─ Legal:  /terms · /privacy-policy
```

## Content architecture (Strapi CMS)

**Collection types:** Product, Category, Appointment, SuitBuildOrder, RentalOrder, RentalCategory, RentalItem, RentalPackage, WeddingPackage, Testimonial, LeadInquiry, Order.
**Single types (page content):** home-page, about-page, custom-suits-page, made-to-measure-page, alterations-page, wedding-suits-page, custom-dresses-page, contact-info, faq.

Every page reads its content from Strapi with a static fallback, so the site renders even if the CMS is unreachable.

## SEO architecture
- Per-page `metadata` (unique title/description/canonical) — no generic/duplicate titles.
- JSON-LD schema: `LocalBusiness/ClothingStore`, `Product`, `BreadcrumbList`, `AggregateRating + Review`.
- Sitemap includes live product detail pages.
- 301 redirect map for legacy URLs — see `03-redirect-map.md`.

## Not yet in the tree (tracked)
- `/accessories` (deferred by client)
- Wedding browse-by-type / by-colour sub-views
