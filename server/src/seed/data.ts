// Seed content for local development. Reflects Ace Custom Tailors' real
// services (Louisville, KY). Images are left empty — add via admin later.

export const categories = [
  {
    name: 'Custom Made Suits',
    slug: 'custom-made-suits',
    description: 'Fully bespoke suits crafted to your exact measurements.',
    displayOrder: 1,
    isActive: true,
  },
  {
    name: 'Wedding Suits',
    slug: 'wedding-suits',
    description: 'Suits and tuxedos for grooms and groomsmen.',
    displayOrder: 2,
    isActive: true,
  },
  {
    name: 'Made to Measure',
    slug: 'made-to-measure',
    description: 'Precision-fitted garments from a refined base pattern.',
    displayOrder: 3,
    isActive: true,
  },
  {
    name: 'Custom Shirts',
    slug: 'custom-shirts',
    description: 'Dress shirts cut to your exact size and style.',
    displayOrder: 4,
    isActive: true,
  },
  {
    name: 'Tuxedo Rentals',
    slug: 'tuxedo-rentals',
    description: 'Premium tuxedo rentals for any formal occasion.',
    displayOrder: 5,
    isActive: true,
  },
]

// Products reference categories by slug (resolved at seed time).
export const products = [
  {
    name: 'Classic Navy Wool Suit',
    slug: 'classic-navy-wool-suit',
    categorySlug: 'custom-made-suits',
    shortDescription: 'A timeless navy suit in premium wool.',
    description:
      'Our signature navy suit, cut from a breathable all-season wool. Fully canvassed construction, hand-finished lapels, and a silhouette tailored to your measurements.',
    price: 899,
    salePrice: 749,
    fabricOptions: ['wool', 'cashmere-blend'],
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    isCustomizable: true,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'Charcoal Business Suit',
    slug: 'charcoal-business-suit',
    categorySlug: 'custom-made-suits',
    shortDescription: 'Sharp charcoal suit for the modern professional.',
    description:
      'A versatile charcoal suit built for the boardroom and beyond. Slim, tailored lines with a notch lapel and half-canvas construction.',
    price: 849,
    fabricOptions: ['wool'],
    sizes: ['38R', '40R', '42R', '44R'],
    isCustomizable: true,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'Ivory Wedding Tuxedo',
    slug: 'ivory-wedding-tuxedo',
    categorySlug: 'wedding-suits',
    shortDescription: 'Make an entrance in a bespoke ivory tuxedo.',
    description:
      'A statement ivory dinner jacket paired with black formal trousers. Shawl lapel, satin details, and a fit made for your big day.',
    price: 1199,
    salePrice: 999,
    fabricOptions: ['wool', 'velvet'],
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    isCustomizable: true,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'Midnight Blue Tuxedo',
    slug: 'midnight-blue-tuxedo',
    categorySlug: 'wedding-suits',
    shortDescription: 'A richer alternative to classic black.',
    description:
      'Midnight blue reads darker than black under evening light. Peak lapel, one-button closure, and impeccable hand-tailoring.',
    price: 1099,
    fabricOptions: ['wool'],
    sizes: ['40R', '42R', '44R'],
    isCustomizable: true,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'Linen Summer Suit',
    slug: 'linen-summer-suit',
    categorySlug: 'made-to-measure',
    shortDescription: 'Lightweight linen for warm-weather elegance.',
    description:
      'A breathable linen suit in a soft sand tone. Unstructured shoulders and a relaxed drape for effortless summer style.',
    price: 799,
    fabricOptions: ['linen', 'cotton'],
    sizes: ['38R', '40R', '42R', '44R'],
    isCustomizable: true,
    isFeatured: false,
    isActive: true,
  },
  {
    name: 'Classic White Dress Shirt',
    slug: 'classic-white-dress-shirt',
    categorySlug: 'custom-shirts',
    shortDescription: 'The essential custom-fit white shirt.',
    description:
      'A crisp white dress shirt in two-ply cotton, cut to your measurements with your choice of collar and cuff.',
    price: 129,
    fabricOptions: ['cotton'],
    sizes: ['S', 'M', 'L', 'XL'],
    isCustomizable: true,
    isFeatured: true,
    isActive: true,
  },
  {
    name: 'Sky Blue Poplin Shirt',
    slug: 'sky-blue-poplin-shirt',
    categorySlug: 'custom-shirts',
    shortDescription: 'A versatile blue shirt for work or weekend.',
    description:
      'Soft sky-blue poplin, breathable and easy to iron. Tailored fit with a spread collar.',
    price: 119,
    fabricOptions: ['cotton'],
    sizes: ['S', 'M', 'L', 'XL'],
    isCustomizable: true,
    isFeatured: false,
    isActive: true,
  },
  {
    name: 'Classic Black Rental Tuxedo',
    slug: 'classic-black-rental-tuxedo',
    categorySlug: 'tuxedo-rentals',
    shortDescription: 'Timeless black tuxedo, available to rent.',
    description:
      'A classic notch-lapel black tuxedo available for rental. Includes jacket, trousers, and your choice of accessories.',
    price: 199,
    fabricOptions: ['wool'],
    sizes: ['38R', '40R', '42R', '44R', '46R'],
    isCustomizable: false,
    isFeatured: false,
    isActive: true,
  },
]

export const testimonials = [
  {
    customerName: 'Taylor S.',
    location: 'Louisville, KY',
    rating: 5,
    reviewText:
      'They did a beautiful job on my jumpsuit. It was too long in the legs and the waist; they fixed that and helped me keep it from gaping open with a hook and eye in the front. It took about a week and cost $80.',
    displayOrder: 1,
    source: 'Google',
    isApproved: true,
  },
  {
    customerName: 'Danny B.',
    location: 'Louisville, KY',
    rating: 5,
    reviewText:
      "I've been using Ace for 25 years! He's always pleasant, efficient and most importantly does a great job. I needed a quick turn for my son's baseball pants before his season started, and he saved me.",
    displayOrder: 2,
    source: 'Google',
    isApproved: true,
  },
  {
    customerName: 'Sidney J.',
    location: 'Louisville, KY',
    rating: 5,
    reviewText:
      'This place is awesome! Quaint and hospitable, and in business for over 40 years. The quality of work was amazing — more than I expected. I highly recommend this place!',
    displayOrder: 3,
    source: 'Google',
    isApproved: true,
  },
  {
    customerName: 'Keith L.',
    location: 'Louisville, KY',
    rating: 5,
    reviewText:
      'First suit I have made for me and I am very satisfied. Harry made the process easy and understandable. Quite fair pricing, and the quality of material shows.',
    displayOrder: 4,
    source: 'Google',
    isApproved: true,
  },
]

export const weddingPackages = [
  {
    name: 'The Groom Package',
    slug: 'the-groom-package',
    description:
      'A complete bespoke look for the groom — custom suit, shirt, and accessories.',
    minGroupSize: 1,
    pricePerPerson: 999,
    includes: [
      'Custom-tailored suit',
      'Custom dress shirt',
      'Tie or bow tie',
      'Two fitting sessions',
      'Pocket square',
    ],
    isActive: true,
  },
  {
    name: 'Groomsmen Group (5+)',
    slug: 'groomsmen-group',
    description:
      'Coordinated tailoring for the whole wedding party at a group rate.',
    minGroupSize: 5,
    pricePerPerson: 649,
    includes: [
      'Matching made-to-measure suits',
      'Dress shirt',
      'Coordinated ties',
      'Group fitting session',
    ],
    isActive: true,
  },
  {
    name: 'Complete Wedding Party',
    slug: 'complete-wedding-party',
    description:
      'Everything for the groom and groomsmen in one premium package.',
    minGroupSize: 8,
    pricePerPerson: 749,
    includes: [
      'Groom bespoke suit',
      'Groomsmen made-to-measure suits',
      'Custom shirts for all',
      'Coordinated accessories',
      'Priority fittings & alterations',
    ],
    isActive: true,
  },
]
