// Women's Hub + wedding "all-suits" catalog, mirrored from the frontend static
// data (client/data/women-hub/*, client/data/wedding-suits/all-suits.ts) so the
// new pages can switch from static arrays to the live Strapi API.
//
// Design: each item becomes a `product`. The GROUP is the category slug
// (women-shirts / women-pants / women-skirts / wedding-suits); the SUB-STYLE
// (oxford-shirts, pencil-skirts, tuxedo…) is stored in the free-text
// `productType` field, which the page tabs filter on. This avoids a schema
// change. Images are the source frontend paths (relative to client/public);
// the migration copies + uploads them.

export interface WomenSeedProduct {
  name: string
  slug: string
  categorySlug: string // group category (created if missing)
  subType: string // sub-style slug, stored in productType, used by tabs
  price: number
  // Source image path relative to client/public (migration resolves + uploads).
  imageSrc: string
}

// Categories to ensure exist (group tiles / filters).
export const womenCategories = [
  { name: "Women's Shirts", slug: 'women-shirts', displayOrder: 20 },
  { name: "Women's Pants", slug: 'women-pants', displayOrder: 21 },
  { name: "Women's Skirts", slug: 'women-skirts', displayOrder: 22 },
]

export const womenProducts: WomenSeedProduct[] = [
  // ---- Shirts (group: women-shirts) ----
  { name: 'White Oxford Shirt', slug: 'white-oxford-shirt', categorySlug: 'women-shirts', subType: 'oxford-shirts', price: 799, imageSrc: 'womenhub/business/white-oxford-shirt.png' },
  { name: 'Classic Black Shirt', slug: 'classic-black-shirt', categorySlug: 'women-shirts', subType: 'formal-shirts', price: 799, imageSrc: 'womenhub/business/classic-black-shirt.png' },
  { name: 'Sky Blue Business Shirt', slug: 'sky-blue-business-shirt', categorySlug: 'women-shirts', subType: 'business-shirts', price: 799, imageSrc: 'womenhub/business/sky-blue-business-shirt.png' },
  { name: 'Beige Linen Shirt', slug: 'beige-linen-shirt', categorySlug: 'women-shirts', subType: 'linen-shirts', price: 799, imageSrc: 'womenhub/business/beige-linen-shirt.png' },
  { name: 'Navy Tailored Shirt', slug: 'navy-tailored-shirt', categorySlug: 'women-shirts', subType: 'business-shirts', price: 799, imageSrc: 'womenhub/business/navy-tailored-shirt.png' },
  { name: 'Pink Cotton Shirt', slug: 'pink-cotton-shirt', categorySlug: 'women-shirts', subType: 'casual-shirts', price: 799, imageSrc: 'womenhub/business/pink-cotton-shirt.png' },
  { name: 'Grey Office Shirt', slug: 'grey-office-shirt', categorySlug: 'women-shirts', subType: 'business-shirts', price: 799, imageSrc: 'womenhub/business/grey-office-shirt.png' },
  { name: 'Olive Casual Shirt', slug: 'olive-casual-shirt', categorySlug: 'women-shirts', subType: 'casual-shirts', price: 799, imageSrc: 'womenhub/business/olive-casual-shirt.png' },
  { name: 'Ivory Silk Shirt', slug: 'ivory-silk-shirt', categorySlug: 'women-shirts', subType: 'silk-shirts', price: 799, imageSrc: 'womenhub/business/ivory-silk-shirt.png' },
  { name: 'Striped Business Shirt', slug: 'striped-business-shirt', categorySlug: 'women-shirts', subType: 'business-shirts', price: 799, imageSrc: 'womenhub/business/striped-business-shirt.png' },

  // ---- Pants (group: women-pants) ----
  { name: 'Classic Black Trousers', slug: 'classic-black-trousers', categorySlug: 'women-pants', subType: 'slim-fit-pants', price: 799, imageSrc: 'womenhub/pants/classic-black-trousers.png' },
  { name: 'Beige Wide-Leg Pants', slug: 'beige-wide-leg-pants', categorySlug: 'women-pants', subType: 'wide-leg-pants', price: 799, imageSrc: 'womenhub/pants/beige-wide-leg-pants.png' },
  { name: 'Navy Business Pants', slug: 'navy-business-pants', categorySlug: 'women-pants', subType: 'wide-leg-pants', price: 799, imageSrc: 'womenhub/pants/navy-business-pants.png' },
  { name: 'Grey Straight-Leg Pants', slug: 'grey-straight-leg-pants', categorySlug: 'women-pants', subType: 'slim-fit-pants', price: 799, imageSrc: 'womenhub/pants/grey-straight-leg-pants.png' },
  { name: 'White Tailored Pants', slug: 'white-tailored-pants', categorySlug: 'women-pants', subType: 'high-waist-pants', price: 799, imageSrc: 'womenhub/pants/white-tailored-pants.png' },
  { name: 'Olive Cotton Pants', slug: 'olive-cotton-pants', categorySlug: 'women-pants', subType: 'cropped-pants', price: 799, imageSrc: 'womenhub/pants/olive-cotton-pants.png' },
  { name: 'High-Waist Formal Pants', slug: 'high-waist-formal-pants', categorySlug: 'women-pants', subType: 'high-waist-pants', price: 799, imageSrc: 'womenhub/pants/high-waist-formal-pants.png' },
  { name: 'Charcoal Office Pants', slug: 'charcoal-office-pants', categorySlug: 'women-pants', subType: 'pleated-pants', price: 799, imageSrc: 'womenhub/pants/charcoal-office-pants.png' },
  { name: 'Ivory Linen Pants', slug: 'ivory-linen-pants', categorySlug: 'women-pants', subType: 'wide-leg-pants', price: 799, imageSrc: 'womenhub/pants/ivory-linen-pants.png' },
  { name: 'Camel Wide-Leg Pants', slug: 'camel-wide-leg-pants', categorySlug: 'women-pants', subType: 'wide-leg-pants', price: 799, imageSrc: 'womenhub/pants/camel-wide-leg-pants.png' },

  // ---- Skirts (group: women-skirts) ----
  { name: 'Black Pencil Skirt', slug: 'black-pencil-skirt', categorySlug: 'women-skirts', subType: 'pencil-skirts', price: 149, imageSrc: 'womenhub/skirts/black-pencil-skirt.png' },
  { name: 'Beige A-Line Skirt', slug: 'beige-a-line-skirt', categorySlug: 'women-skirts', subType: 'a-line-skirts', price: 149, imageSrc: 'womenhub/skirts/beige-a-line-skirt.png' },
  { name: 'Navy Pleated Skirt', slug: 'navy-pleated-skirt', categorySlug: 'women-skirts', subType: 'pleated-skirts', price: 799, imageSrc: 'womenhub/skirts/navy-pleated-skirt.png' },
  { name: 'Grey Midi Skirt', slug: 'grey-midi-skirt', categorySlug: 'women-skirts', subType: 'midi-skirts', price: 123, imageSrc: 'womenhub/skirts/grey-midi-skirt.png' },
  { name: 'White Tailored Skirt', slug: 'white-tailored-skirt', categorySlug: 'women-skirts', subType: 'tailored-skirts', price: 732, imageSrc: 'womenhub/skirts/white-tailored-skirt.png' },
  { name: 'Olive Wrap Skirt', slug: 'olive-wrap-skirt', categorySlug: 'women-skirts', subType: 'wrap-skirts', price: 322, imageSrc: 'womenhub/skirts/olive-wrap-skirt.png' },
  { name: 'Charcoal Pencil Skirt', slug: 'charcoal-pencil-skirt', categorySlug: 'women-skirts', subType: 'pencil-skirts', price: 321, imageSrc: 'womenhub/skirts/charcoal-pencil-skirt.png' },
  { name: 'Ivory Formal Skirt', slug: 'ivory-formal-skirt', categorySlug: 'women-skirts', subType: 'tailored-skirts', price: 121, imageSrc: 'womenhub/skirts/ivory-formal-skirt.png' },
  { name: 'Camel Midi Skirt', slug: 'camel-midi-skirt', categorySlug: 'women-skirts', subType: 'midi-skirts', price: 234, imageSrc: 'womenhub/skirts/camel-midi-skirt.png' },
  { name: 'Burgundy Pleated Skirt', slug: 'burgundy-pleated-skirt', categorySlug: 'women-skirts', subType: 'pleated-skirts', price: 145, imageSrc: 'womenhub/skirts/burgundy-pleated-skirt.png' },

  // ---- Wedding suits (group: existing wedding-suits) ----
  { name: 'Classic Navy Suit', slug: 'wedding-classic-navy-suit', categorySlug: 'wedding-suits', subType: 'classic', price: 799, imageSrc: 'wedding/classic/navy.png' },
  { name: 'Classic Black Suit', slug: 'wedding-classic-black-suit', categorySlug: 'wedding-suits', subType: 'tuxedo', price: 799, imageSrc: 'wedding/classic/black.png' },
  { name: 'Classic Charcoal Suit', slug: 'wedding-classic-charcoal-suit', categorySlug: 'wedding-suits', subType: 'three-piece', price: 799, imageSrc: 'wedding/classic/charcoal.png' },
  { name: 'Classic Light Grey Suit', slug: 'wedding-classic-light-grey-suit', categorySlug: 'wedding-suits', subType: 'double-breasted', price: 799, imageSrc: 'wedding/classic/light-grey.png' },
  { name: 'Classic Brown Suit', slug: 'wedding-classic-brown-suit', categorySlug: 'wedding-suits', subType: 'slim-fit', price: 799, imageSrc: 'wedding/classic/brown.png' },
  { name: 'Classic Beige Suit', slug: 'wedding-classic-beige-suit', categorySlug: 'wedding-suits', subType: 'linen', price: 799, imageSrc: 'wedding/classic/beige.png' },
  { name: 'Classic Midnight Blue Suit', slug: 'wedding-classic-midnight-blue-suit', categorySlug: 'wedding-suits', subType: 'classic', price: 799, imageSrc: 'wedding/classic/midnight-blue.png' },
  { name: 'Classic Olive Green Suit', slug: 'wedding-classic-olive-green-suit', categorySlug: 'wedding-suits', subType: 'tuxedo', price: 799, imageSrc: 'wedding/classic/olive.png' },
  { name: 'Classic Steel Grey Suit', slug: 'wedding-classic-steel-grey-suit', categorySlug: 'wedding-suits', subType: 'three-piece', price: 799, imageSrc: 'wedding/classic/steel-grey.png' },
  { name: 'Classic Wine Suit', slug: 'wedding-classic-wine-suit', categorySlug: 'wedding-suits', subType: 'double-breasted', price: 799, imageSrc: 'wedding/classic/wine.png' },
]
