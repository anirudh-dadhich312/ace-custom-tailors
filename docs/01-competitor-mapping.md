# Competitor Feature & User-Flow Mapping

**Purpose:** map the reference competitors' features/flows to what Ace Custom Tailors ships, so scope gaps are visible. References from the proposal: menswearhouse.com and theblacktux.com.

Legend: ✅ built · 🟡 partial · ⬜ not built · ➖ intentionally out of scope

## Feature parity matrix

| Feature / flow | Men's Wearhouse | The Black Tux | Ace (this build) | Notes |
|---|---|---|---|---|
| Homepage: hero, featured, promos, testimonials | ✅ | ✅ | ✅ | + Google Reviews section, live-CMS hero slides |
| Product catalog (suits/tuxedos/shirts/accessories) | ✅ | ✅ | 🟡 | Suits/tuxedos/women covered; **Accessories page deferred** |
| Product detail (images, size guide, add-to-cart) | ✅ | ✅ | ✅ | Gallery + size guide + variant options |
| Cart & checkout | ✅ | ✅ | ✅ | Server-authoritative pricing; payment gateway pending keys |
| Build-your-look / configurator | 🟡 | ✅ | ✅ | 7-step Build Your Suit + **live suit preview** + colour-first fabric |
| Tuxedo rental flow | ➖ | ✅ | ✅ | Rental catalog + enquiry |
| Wedding / group booking | ✅ | ✅ | 🟡 | Wedding packages + suits; **browse-by-type/colour not yet** |
| Appointment booking | ✅ | ✅ | ✅ | Full service-type dropdown |
| Account: orders, saved measurements | ✅ | ✅ | 🟡 | Profile + wishlist + orders page; **saved measurements pending** |
| Store locations | ✅ | ➖ | ✅ | Single Louisville location w/ map + directions |
| Live chat | ✅ | ✅ | ✅ | Tawk.to |
| Reviews (social proof) | ✅ | ✅ | ✅ | Google Reviews (API-ready + curated fallback) |
| Site search | ✅ | ✅ | ✅ | Meilisearch |
| Click-to-call (mobile) | ✅ | 🟡 | ✅ | Site-wide floating call button |
| SMS/email automation | ✅ | ✅ | 🟡 | Twilio + Resend wired; **cron scheduling pending** |

## Key UX patterns adopted
- **The Black Tux** — step-by-step configurator with a persistent live preview and running price. Mirrored in Build Your Suit.
- **Men's Wearhouse** — strong local-store presence (locations, appointments, click-to-call). Mirrored via the Locations page + click-to-call + booking.

## Deliberately different / local-shop positioning
- Emphasis on 40+ years, Louisville location, and a personal "send your suit as reference" made-to-measure flow — differentiators the national chains don't offer.

## Remaining gaps vs. references (tracked)
1. Accessories catalog (deferred by client)
2. Wedding browse-by-type / by-colour
3. Saved measurements in the account area
4. Automation scheduling (SMS reminders + abandoned-suit emails) — code exists, needs a cron
