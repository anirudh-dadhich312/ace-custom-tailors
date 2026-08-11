// SEO overrides for product detail pages, keyed by slug.
//
// Product titles/descriptions normally derive from the live Strapi `name` /
// `description`. This map lets the SEO team pin the exact meta title, meta
// description (and, where needed, the on-page H1 display name) per product from
// code — independent of what the CMS currently holds. Applied by:
//   - app/shop/[slug]/page.tsx  → generateMetadata (title + description)
//   - components/shop/ProductOptions.tsx → H1 (via `name` override when present)
//
// `title` here is the exact <title> the SEO audit specified; it is emitted with
// Next's `title.absolute` so the root "%s | Ace Custom Tailors" template does
// NOT double the suffix.
//
// `name` is only set where the CMS value is wrong (e.g. the "xyz" placeholder on
// champagne-wedding-suit) and the visible H1 must be corrected in code.

export interface ProductSeo {
  title: string;
  description: string;
  /** Optional H1/display-name override when the CMS name is wrong. */
  name?: string;
}

export const PRODUCT_SEO: Record<string, ProductSeo> = {
  "linen-summer-suit": {
    title: "Linen Summer Suit in Louisville | Ace Custom Tailors",
    description:
      "Every Linen Summer Suit from Ace Custom Tailors is made to your measurements, never off the rack. Visit us on Bardstown Road or book a fitting online.",
  },
  "classic-white-dress-shirt": {
    title: "Custom Classic White Dress Shirt | Ace Custom Tailors",
    description:
      "Our Classic White Dress Shirt is cut to your neck, chest and sleeve measurements at our Louisville KY studio. Book a fitting at our Bardstown Road studio.",
  },
  "ivory-wedding-tuxedo": {
    title: "Tailored Ivory Wedding Tuxedo | Ace Custom Tailors",
    description:
      "This Ivory Wedding Tuxedo is tailored in Louisville KY, with lapel width, lining and buttons chosen by you. Book a fitting and we will handle the rest.",
  },
  "burgundy-pleated-skirt": {
    title: "Burgundy Pleated Skirt Online | Ace Custom Tailors",
    description:
      "Our Burgundy Pleated Skirt is cut to your waist and hip measurements at our Louisville KY studio. Request a fitting and see the cloth options in person.",
  },
  "wedding-classic-brown-suit": {
    title: "Shop Classic Brown Wedding Suit | Ace Custom Tailors",
    description:
      "Our Classic Brown Wedding Suit is cut to your exact measurements at our Louisville KY studio. Book a fitting and collect your order in about three weeks.",
  },
  "wedding-classic-midnight-blue-suit": {
    title: "Buy Classic Midnight Blue Suit | Ace Custom Tailors",
    description:
      "The Classic Midnight Blue Suit is built on your own pattern so the shoulders, chest and waist all sit correctly. Order online or book a fitting in Louisville.",
  },
  "wedding-classic-steel-grey-suit": {
    title: "Classic Steel Grey Suit Custom Fit | Ace Custom Tailors",
    description:
      "This Classic Steel Grey Suit is cut from quality cloth and balanced so the drape stays clean right through the day. Stop by the studio or book a fitting online.",
  },
  "classic-black-evening-dress": {
    title: "Shop Classic Black Evening Dress Online | Ace Custom Tailors",
    description:
      "Our Classic Black Evening Dress is made to measure in Louisville KY and cut to fit you properly. Request a fitting and see the cloth options in person.",
  },
  "emerald-green-formal-dress": {
    title: "Buy Emerald Green Formal Dress Online | Ace Custom Tailors",
    description:
      "This Emerald Green Formal Dress is tailored to your own measurements by Ace Custom Tailors. Book a fitting and collect your order in about three weeks.",
  },
  "burgundy-cocktail-dress": {
    title: "Custom Burgundy Cocktail Dress Online | Ace Custom Tailors",
    description:
      "Our Burgundy Cocktail Dress is cut to your measurements in Louisville KY, with neckline and hem length set by you. Book a fitting at our Bardstown Road studio.",
  },
  "wedding-classic-black-suit": {
    title: "Classic Black Wedding Suit Custom Made | Ace Custom Tailors",
    description:
      "Every Classic Black Wedding Suit from Ace Custom Tailors is made to your measurements, never off the rack. Reserve a fitting slot online or call the studio.",
  },
  "wedding-classic-charcoal-suit": {
    title: "Classic Charcoal Suit Made to Measure | Ace Custom Tailors",
    description:
      "Order a Classic Charcoal Suit shaped to your frame, with sleeve length, waist and vents settled at your fitting. Book a fitting to check cloth, color and price.",
  },
  "blush-pink-party-dress": {
    title: "Made to Measure Blush Pink Party Dress | Ace Custom Tailors",
    description:
      "Every Blush Pink Party Dress from Ace Custom Tailors is made to measure, so the waist and bust sit exactly right. Book a fitting and we will handle the rest.",
  },
  "white-tailored-dress": {
    title: "White Tailored Dress in Louisville KY | Ace Custom Tailors",
    description:
      "This White Tailored Dress is tailored in Louisville KY from fabric you choose, with a shape suited to your frame. Order online or book a fitting in Louisville.",
  },
  "classic-black-womens-tuxedo": {
    title: "Buy Custom Classic Black Women's Tuxedo | Ace Custom Tailors",
    description:
      "Every Classic Black Women's Tuxedo from Ace Custom Tailors is made to your measurements, never off the rack. Call the studio or book your fitting online today.",
  },
  "white-satin-lapel-tuxedo": {
    title: "Order White Satin Lapel Tuxedo Online | Ace Custom Tailors",
    description:
      "The White Satin Lapel Tuxedo is built on your own pattern so the shoulders, chest and waist all sit correctly. Book your fitting and we will take it from there.",
  },
  "burgundy-evening-tuxedo": {
    title: "Burgundy Evening Tuxedo Custom Tailored | Ace Custom Tailors",
    description:
      "This Burgundy Evening Tuxedo is tailored in Louisville KY, with lapel width, lining and buttons chosen by you. Reserve a fitting slot online or call the studio.",
  },
  "charcoal-grey-tuxedo": {
    title: "Charcoal Grey Tuxedo Tailored to Fit | Ace Custom Tailors",
    description:
      "Ace Custom Tailors hand finishes each Charcoal Grey Tuxedo in Louisville KY, from first measurement to final press. Stop by the studio or book a fitting online.",
  },
  "cream-double-breasted-tuxedo": {
    title: "Cream Double-Breasted Tuxedo for Events | Ace Custom Tailors",
    description:
      "Our Cream Double-Breasted Tuxedo is cut to your exact measurements at our Louisville KY studio. Request a fitting and see the cloth options in person.",
  },
  "women-midnight-blue-tuxedo": {
    title: "Custom Women's Midnight Blue Tuxedo | Ace Custom Tailors",
    description:
      "Every Women's Midnight Blue Tuxedo from Ace Custom Tailors is made to your measurements, never off the rack. Call us or book a fitting at the Louisville studio.",
  },
  "classic-navy-wool-suit": {
    title: "Classic Navy Wool Suit Cut to Your Fit | Ace Custom Tailors",
    description:
      "Your Classic Navy Wool Suit begins with a measuring session and ends with a jacket that sits right on the shoulders. Book a fitting and we will handle the rest.",
  },
  "elegant-white-tuxedo": {
    title: "Shop Elegant White Tuxedo in Louisville | Ace Custom Tailors",
    description:
      "This Elegant White Tuxedo is tailored in Louisville KY, with lapel width, lining and buttons chosen by you. Book a fitting and we will confirm cloth and timing.",
  },
  "sky-blue-poplin-shirt": {
    title: "Custom Made Sky Blue Poplin Shirt | Ace Custom Tailors",
    description:
      "Our Sky Blue Poplin Shirt is cut to your neck, chest and sleeve measurements at our Louisville KY studio. Visit us on Bardstown Road or book a fitting online.",
  },
  "classic-navy-suit": {
    title: "Custom Classic Navy Suit in Louisville | Ace Custom Tailors",
    description:
      "Ace Custom Tailors hand finishes each Classic Navy Suit in Louisville KY, from first measurement to final press. Book a fitting to check cloth, color and price.",
  },
  "wedding-classic-navy-suit": {
    title: "Wedding Classic Navy Suit Made to Order | Ace Custom Tailors",
    description:
      "Our Wedding Classic Navy Suit is cut to your exact measurements at our Louisville KY studio. Book a fitting and collect your order in about three weeks.",
  },
  "wedding-classic-olive-green-suit": {
    title: "Shop Custom Classic Olive Green Suit | Ace Custom Tailors",
    description:
      "The Classic Olive Green Suit is built on your own pattern so the shoulders, chest and waist all sit correctly. Book your fitting and we will take it from there.",
  },
  "wedding-classic-wine-suit": {
    title: "Custom Classic Wine Suit Made to Order | Ace Custom Tailors",
    description:
      "This Classic Wine Suit is cut from quality cloth and balanced so the drape stays clean right through the day. Call the studio or book your fitting online today.",
  },
  "navy-midi-dress": {
    title: "Buy Navy Midi Dress in Louisville | Ace Custom Tailors",
    description:
      "Our Navy Midi Dress is cut to your measurements in Louisville KY, with neckline and hem length set by you. Book a fitting and we will confirm cloth and timing.",
  },
  "champagne-satin-dress": {
    title: "Champagne Satin Dress Louisville KY | Ace Custom Tailors",
    description:
      "Ace Custom Tailors hand finishes each Champagne Satin Dress in Louisville KY so the drape stays smooth as you move. Book a fitting at our Bardstown Road studio.",
  },
  "royal-blue-evening-gown": {
    title: "Order Custom Royal Blue Evening Gown | Ace Custom Tailors",
    description:
      "Every Royal Blue Evening Gown from Ace Custom Tailors is made to measure, so the waist and bust sit exactly right. Order online or book a fitting in Louisville.",
  },
  "wedding-classic-light-grey-suit": {
    title: "Custom Tailored Classic Light Grey Suit | Ace Custom Tailors",
    description:
      "Order a Classic Light Grey Suit shaped to your frame, with sleeve length, waist and vents settled at your fitting. Stop by the studio or book a fitting online.",
  },
  "wedding-classic-beige-suit": {
    title: "Custom Classic Beige Suit Louisville KY | Ace Custom Tailors",
    description:
      "Your Classic Beige Suit begins with a measuring session and ends with a jacket that sits right on the shoulders. Book a fitting to check cloth, color and price.",
  },
  "olive-wrap-dress": {
    title: "Made to Measure Olive Wrap Dress Online | Ace Custom Tailors",
    description:
      "Our Olive Wrap Dress is cut to your measurements in Louisville KY, with neckline and hem length set by you. Call us or book a fitting at the Louisville studio.",
  },
  "women-ivory-wedding-tuxedo": {
    title: "Shop Women's Ivory Wedding Tuxedo | Ace Custom Tailors",
    description:
      "Our Women's Ivory Wedding Tuxedo is cut to your exact measurements at our Louisville KY studio. Request a fitting and see the cloth options in person.",
  },
  "emerald-green-tuxedo": {
    title: "Custom Emerald Green Tuxedo Cut to Fit | Ace Custom Tailors",
    description:
      "This Emerald Green Tuxedo is tailored in Louisville KY, with lapel width, lining and buttons chosen by you. Visit us on Bardstown Road or book a fitting online.",
  },
  "ivory-wedding-tuxedo-shop": {
    title: "Ivory Wedding Tuxedo Made to Your Fit | Ace Custom Tailors",
    description:
      "The Ivory Wedding Tuxedo is built on your own pattern so the shoulders, chest and waist all sit correctly. Reserve a fitting slot online or call the studio.",
  },
  "slate-grey-business-suit": {
    title: "Premium Custom Slate Grey Business Suit | Ace Custom Tailors",
    description:
      "This Slate Grey Business Suit is cut from quality cloth and balanced so the drape stays clean right through the day. Book a fitting and we will handle the rest.",
  },
  "tailored-green-blazer": {
    title: "Tailored Green Blazer Custom Fit | Ace Custom Tailors",
    description:
      "Order a Tailored Green Blazer shaped to your frame, with sleeve length, waist and vents settled at your fitting. Book a fitting at our Bardstown Road studio.",
  },
  "navy-peak-lapel-tuxedo": {
    title: "Navy Peak Lapel Tuxedo Online | Ace Custom Tailors",
    description:
      "Every Navy Peak Lapel Tuxedo from Ace Custom Tailors is made to your measurements, never off the rack. Call the studio or book your fitting online today.",
  },
  "beige-summer-tuxedo": {
    title: "Shop Custom Beige Summer Tuxedo Online | Ace Custom Tailors",
    description:
      "Ace Custom Tailors hand finishes each Beige Summer Tuxedo in Louisville KY, from first measurement to final press. Order online or book a fitting in Louisville.",
  },
  "white-oxford-shirt": {
    title: "Shop White Oxford Shirt Made to Measure | Ace Custom Tailors",
    description:
      "This White Oxford Shirt is tailored in Louisville KY so the shoulder seams and body sit clean without pulling. Book your fitting and we will take it from there.",
  },
  "sky-blue-business-shirt": {
    title: "Sky Blue Business Shirt Custom Fit | Ace Custom Tailors",
    description:
      "Our Sky Blue Business Shirt is cut to your neck, chest and sleeve measurements at our Louisville KY studio. Book a fitting and we will confirm cloth and timing.",
  },
  "high-waist-formal-pants": {
    title: "High-Waist Formal Pants in Louisville | Ace Custom Tailors",
    description:
      "These High-Waist Formal Pants are cut to your waist, seat and inseam measurements at our Louisville KY studio. Reserve a fitting slot online or call the studio.",
  },
  "midnight-black-suit": {
    title: "Midnight Black Suit Made in Louisville | Ace Custom Tailors",
    description:
      "Your Midnight Black Suit begins with a measuring session and ends with a jacket that sits right on the shoulders. Stop by the studio or book a fitting online.",
  },
  "champagne-wedding-suit": {
    title: "Custom Champagne Wedding Suit Online | Ace Custom Tailors",
    description:
      "The Champagne Wedding Suit is built on your own pattern so the shoulders, chest and waist all sit correctly. Call us or book a fitting at the Louisville studio.",
    // CMS holds the placeholder "xyz"; force the correct H1/display name.
    name: "Champagne Wedding Suit",
  },
  "executive-charcoal-suit": {
    title: "Executive Charcoal Suit Made to Measure | Ace Custom Tailors",
    description:
      "Our Executive Charcoal Suit is cut to your exact measurements at our Louisville KY studio. Book a fitting and collect your order in about three weeks.",
  },
  "modern-burgundy-suit": {
    title: "Made to Measure Modern Burgundy Suit | Ace Custom Tailors",
    description:
      "This Modern Burgundy Suit is cut from quality cloth and balanced so the drape stays clean right through the day. Book a fitting to check cloth, color and price.",
  },
  "charcoal-business-suit": {
    title: "Charcoal Business Suit in Louisville KY | Ace Custom Tailors",
    description:
      "This Charcoal Business Suit is tailored in Louisville KY, with lapel width, lining and buttons chosen by you. Call the studio or book your fitting online today.",
  },
  "classic-black-shirt": {
    title: "Classic Black Shirt Custom Tailored | Ace Custom Tailors",
    description:
      "Every Classic Black Shirt from Ace Custom Tailors is made to measure, with collar and cuff styles chosen by you. Book a fitting at our Bardstown Road studio.",
  },
  "pink-cotton-shirt": {
    title: "Pink Cotton Shirt Fitted in Louisville | Ace Custom Tailors",
    description:
      "The Pink Cotton Shirt is made on your own pattern, with placket, pocket and cuff details left entirely to you. Book your fitting and we will take it from there.",
  },
  "grey-office-shirt": {
    title: "Custom Grey Office Shirt in Louisville | Ace Custom Tailors",
    description:
      "Ace Custom Tailors sews each Grey Office Shirt in Louisville KY from cotton that holds its shape after washing. Book a fitting and we will handle the rest.",
  },
  "olive-casual-shirt": {
    title: "Shop Olive Casual Shirt Online | Ace Custom Tailors",
    description:
      "This Olive Casual Shirt is cut for room through the chest and arm, with a collar that stands well under a jacket. Order online or book a fitting in Louisville.",
  },
  "ivory-silk-shirt": {
    title: "Tailored Ivory Silk Shirt in Louisville | Ace Custom Tailors",
    description:
      "This Ivory Silk Shirt is tailored in Louisville KY so the shoulder seams and body sit clean without pulling. Call us or book a fitting at the Louisville studio.",
  },
  "striped-business-shirt": {
    title: "Striped Business Shirt Tailored to Fit | Ace Custom Tailors",
    description:
      "Every Striped Business Shirt from Ace Custom Tailors is made to measure, with collar and cuff styles chosen by you. Stop by the studio or book a fitting online.",
  },
  "classic-black-trousers": {
    title: "Buy Classic Black Trousers Online | Ace Custom Tailors",
    description:
      "These Classic Black Trousers are cut to your waist, seat and inseam measurements at our Louisville KY studio. Reserve a fitting slot online or call the studio.",
  },
  "beige-wide-leg-pants": {
    title: "Beige Wide-Leg Pants Cut to Your Fit | Ace Custom Tailors",
    description:
      "These Beige Wide-Leg Pants are tailored in Louisville KY with rise, taper and hem finish chosen at your fitting. Book a fitting to check cloth, color and price.",
  },
  "navy-business-pants": {
    title: "Shop Navy Business Pants in Louisville | Ace Custom Tailors",
    description:
      "Our Navy Business Pants are made on your own pattern, so the waistband sits flat and the leg line stays clean. Book your fitting and we will take it from there.",
  },
  "grey-straight-leg-pants": {
    title: "Grey Straight-Leg Pants Custom Made | Ace Custom Tailors",
    description:
      "Ace Custom Tailors cuts each pair of Grey Straight-Leg Pants in Louisville KY from cloth that keeps a crisp crease. Book a fitting at our Bardstown Road studio.",
  },
  "white-tailored-pants": {
    title: "Order White Tailored Pants Online | Ace Custom Tailors",
    description:
      "These White Tailored Pants are cut to your waist, seat and inseam measurements at our Louisville KY studio. Visit us on Bardstown Road or book a fitting online.",
  },
  "olive-cotton-pants": {
    title: "Custom Made Olive Cotton Pants | Ace Custom Tailors",
    description:
      "Every pair of Olive Cotton Pants from Ace Custom Tailors is made to measure, so the break sits where you want it. Book a fitting and we will handle the rest.",
  },
  "charcoal-office-pants": {
    title: "Charcoal Office Pants Made to Order | Ace Custom Tailors",
    description:
      "These Charcoal Office Pants are tailored in Louisville KY with rise, taper and hem finish chosen at your fitting. Order online or book a fitting in Louisville.",
  },
  "camel-wide-leg-pants": {
    title: "Buy Camel Wide-Leg Pants in Louisville | Ace Custom Tailors",
    description:
      "These Camel Wide-Leg Pants are cut to your waist, seat and inseam measurements at our Louisville KY studio. Book a fitting and we will confirm cloth and timing.",
  },
  "black-pencil-skirt": {
    title: "Custom Black Pencil Skirt Made to Order | Ace Custom Tailors",
    description:
      "Our Black Pencil Skirt is cut to your waist and hip measurements at our Louisville KY studio. Book a fitting and collect your order in about three weeks.",
  },
  "grey-midi-skirt": {
    title: "Made to Measure Grey Midi Skirt for You | Ace Custom Tailors",
    description:
      "The Grey Midi Skirt is made on your own pattern, with fabric, lining and hem finish chosen at your fitting. Visit us on Bardstown Road or book a fitting online.",
  },
  "white-tailored-skirt": {
    title: "Shop Custom White Tailored Skirt | Ace Custom Tailors",
    description:
      "This White Tailored Skirt is tailored in Louisville KY so the waistband sits flat and the hem hangs even all round. Stop by the studio or book a fitting online.",
  },
  "charcoal-pencil-skirt": {
    title: "Charcoal Pencil Skirt Louisville KY | Ace Custom Tailors",
    description:
      "Our Charcoal Pencil Skirt is cut to your waist and hip measurements at our Louisville KY studio. Request a fitting and see the cloth options in person.",
  },
  "ivory-formal-skirt": {
    title: "Custom Ivory Formal Skirt Louisville KY | Ace Custom Tailors",
    description:
      "Ace Custom Tailors finishes each Ivory Formal Skirt in Louisville KY with a clean waistband and a smooth lining. Book a fitting to check cloth, color and price.",
  },
  "ivory-bridal-reception-dress": {
    title: "Buy Ivory Bridal Reception Dress | Ace Custom Tailors",
    description:
      "Our Ivory Bridal Reception Dress is made to measure in Louisville KY and cut to fit you properly. Book a fitting and we will confirm cloth and timing.",
  },
  "beige-linen-shirt": {
    title: "Custom Beige Linen Shirt Cut to Fit | Ace Custom Tailors",
    description:
      "This Beige Linen Shirt is tailored in Louisville KY so the shoulder seams and body sit clean without pulling. Call the studio or book your fitting online today.",
  },
  "navy-tailored-shirt": {
    title: "Navy Tailored Shirt Made to Your Fit | Ace Custom Tailors",
    description:
      "Our Navy Tailored Shirt is cut to your neck, chest and sleeve measurements at our Louisville KY studio. Call us or book a fitting at the Louisville studio.",
  },
  "midnight-blue-tuxedo": {
    title: "Order Custom Midnight Blue Tuxedo | Ace Custom Tailors",
    description:
      "Ace Custom Tailors hand finishes each Midnight Blue Tuxedo in Louisville KY, from first measurement to final press. Book a fitting at our Bardstown Road studio.",
  },
  "classic-black-rental-tuxedo": {
    title: "Shop Classic Black Rental Tuxedo | Ace Custom Tailors",
    description:
      "Rent a classic black tuxedo from Ace Custom Tailors in Louisville KY, fitted in store before your event so it sits right. Book a fitting to reserve yours.",
  },
  "royal-blue-suit": {
    title: "Royal Blue Suit Tailored in Louisville | Ace Custom Tailors",
    description:
      "Order a Royal Blue Suit shaped to your frame, with sleeve length, waist and vents settled at your fitting. Visit us on Bardstown Road or book a fitting online.",
  },
  "slim-fit-camel-blazer": {
    title: "Custom Tailored Slim Fit Camel Blazer | Ace Custom Tailors",
    description:
      "Your Slim Fit Camel Blazer begins with a measuring session and ends with a jacket that sits right on the shoulders. Book a fitting and we will handle the rest.",
  },
  "premium-brown-blazer": {
    title: "Premium Brown Blazer for Events | Ace Custom Tailors",
    description:
      "Every Premium Brown Blazer from Ace Custom Tailors is made to your measurements, never off the rack. Reserve a fitting slot online or call the studio.",
  },
  "ivory-linen-pants": {
    title: "Shop Ivory Linen Pants Made to Measure | Ace Custom Tailors",
    description:
      "Our Ivory Linen Pants are made on your own pattern, so the waistband sits flat and the leg line stays clean. Call the studio or book your fitting online today.",
  },
  "navy-pleated-skirt": {
    title: "Navy Pleated Skirt Fitted in Louisville | Ace Custom Tailors",
    description:
      "Every Navy Pleated Skirt from Ace Custom Tailors is made to measure, with hem length set exactly where you want it. Stop by the studio or book a fitting online.",
  },
  "olive-wrap-skirt": {
    title: "Made to Measure Olive Wrap Skirt Online | Ace Custom Tailors",
    description:
      "The Olive Wrap Skirt is made on your own pattern, with fabric, lining and hem finish chosen at your fitting. Book your fitting and we will take it from there.",
  },
  "camel-midi-skirt": {
    title: "Tailored Camel Midi Skirt in Louisville | Ace Custom Tailors",
    description:
      "Every Camel Midi Skirt from Ace Custom Tailors is made to measure, with hem length set exactly where you want it. Order online or book a fitting in Louisville.",
  },
  "beige-a-line-skirt": {
    title: "Shop Custom Beige A-Line Skirt Online | Ace Custom Tailors",
    description:
      "Ace Custom Tailors finishes each Beige A-Line Skirt in Louisville KY with a clean waistband and a smooth lining. Book a fitting to check cloth, color and price.",
  },
};
