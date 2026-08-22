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
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Shoes, watches and finishing touches to complete your look.',
    displayOrder: 6,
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

// Testimonials removed — reviews are now sourced from Google (client-side
// lib/google-reviews.ts), not seeded into Strapi.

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

// ---------------------------------------------------------------------------
// Image files (in server/scripts/figma/assets) cycled onto seeded products.
// ---------------------------------------------------------------------------
export const productImageFiles = [
  'hero-suit.png',
  'mosaic-men.png',
  'mosaic-customize.png',
  'mosaic-women.png',
  'wedding-banner.png',
  'mosaic-accessories.png',
]

// The 4 real shop product images (from client/public/images/shop), cycled
// across products so the backend serves the exact images the frontend uses.
export const shopImageFiles = [
  'shop-2843.png',
  'shop-2849.png',
  'shop-2855.png',
  'shop-2864.png',
]

// Mirrors client/data/shop.ts exactly (slugs, categories, prices, image cycle)
// so the shop page can switch from static data to the live API with no UI change.
export const shopProducts = [
  { name: 'Modern Burgundy Suit', slug: 'modern-burgundy-suit', productType: 'Formal Suit', pattern: 'Solid', categorySlug: 'custom-made-suits', price: 399, salePrice: 299, img: 'shop-2843.png' },
  { name: 'Classic Navy Suit', slug: 'classic-navy-suit', productType: 'Business Suit', pattern: 'Striped', categorySlug: 'custom-made-suits', price: 429, salePrice: 329, img: 'shop-2849.png' },
  { name: 'Elegant White Tuxedo', slug: 'elegant-white-tuxedo', productType: 'Wedding Suit', pattern: 'Solid', categorySlug: 'wedding-suits', price: 499, salePrice: 379, img: 'shop-2855.png' },
  { name: 'Premium Brown Blazer', slug: 'premium-brown-blazer', productType: 'Blazer', pattern: 'Herringbone', categorySlug: 'custom-made-suits', price: 349, salePrice: 269, img: 'shop-2864.png' },
  { name: 'Royal Blue Suit', slug: 'royal-blue-suit', productType: 'Formal Suit', pattern: 'Solid', categorySlug: 'custom-made-suits', price: 419, salePrice: 309, img: 'shop-2843.png' },
  { name: 'Executive Charcoal Suit', slug: 'executive-charcoal-suit', productType: 'Business Suit', pattern: 'Checked', categorySlug: 'custom-made-suits', price: 439, salePrice: 329, img: 'shop-2849.png' },
  { name: 'Ivory Wedding Tuxedo', slug: 'ivory-wedding-tuxedo-shop', productType: 'Wedding Suit', pattern: 'Solid', categorySlug: 'wedding-suits', price: 529, salePrice: 399, img: 'shop-2855.png' },
  { name: 'Slim Fit Camel Blazer', slug: 'slim-fit-camel-blazer', productType: 'Blazer', pattern: 'Herringbone', categorySlug: 'custom-made-suits', price: 359, salePrice: 279, img: 'shop-2864.png' },
  { name: 'Midnight Black Suit', slug: 'midnight-black-suit', productType: 'Formal Suit', pattern: 'Solid', categorySlug: 'custom-made-suits', price: 449, salePrice: 339, img: 'shop-2843.png' },
  { name: 'Slate Grey Business Suit', slug: 'slate-grey-business-suit', productType: 'Business Suit', pattern: 'Striped', categorySlug: 'custom-made-suits', price: 409, salePrice: 319, img: 'shop-2849.png' },
  { name: 'Champagne Wedding Suit', slug: 'champagne-wedding-suit', productType: 'Wedding Suit', pattern: 'Solid', categorySlug: 'wedding-suits', price: 549, salePrice: 419, img: 'shop-2855.png' },
  { name: 'Tailored Green Blazer', slug: 'tailored-green-blazer', productType: 'Blazer', pattern: 'Checked', categorySlug: 'custom-made-suits', price: 369, salePrice: 289, img: 'shop-2864.png' },
  // Accessories — sample products (client updates images/details in the CMS).
  { name: 'Classic Oxford Shoes', slug: 'classic-oxford-shoes', productType: 'Shoes', pattern: 'Solid', categorySlug: 'accessories', price: 199, salePrice: 159, img: 'shop-shoes.png' },
  { name: 'Leather Derby Shoes', slug: 'leather-derby-shoes', productType: 'Shoes', pattern: 'Solid', categorySlug: 'accessories', price: 219, salePrice: 179, img: 'shop-shoes.png' },
  { name: 'Suede Loafers', slug: 'suede-loafers', productType: 'Shoes', pattern: 'Solid', categorySlug: 'accessories', price: 189, salePrice: 149, img: 'shop-shoes.png' },
  { name: 'Classic Analog Watch', slug: 'classic-analog-watch', productType: 'Watches', pattern: 'Solid', categorySlug: 'accessories', price: 249, salePrice: 199, img: 'shop-watches.png' },
  { name: 'Chronograph Watch', slug: 'chronograph-watch', productType: 'Watches', pattern: 'Solid', categorySlug: 'accessories', price: 329, salePrice: 269, img: 'shop-watches.png' },
  { name: 'Minimalist Leather Watch', slug: 'minimalist-leather-watch', productType: 'Watches', pattern: 'Solid', categorySlug: 'accessories', price: 229, salePrice: 189, img: 'shop-watches.png' },
]

// Enrichment applied to every product at seed time (Figma detail-page fields).
export const productEnrichment = {
  productType: 'Formal Suit',
  fits: ['Slim Fit', 'Modern Fit', 'Classic Fit'],
  suitSizes: ['38', '40', '42', '44', '46', '48', '50', '52'],
  colors: ['#1f2a44', '#3a2f2a', '#0f172a', '#6b7280', '#111111'],
  fabricDetail: 'Ermenegildo Zegna — 100% Wool',
  pattern: 'Solid',
  descriptionTab:
    'Elegant one-button dinner jacket featuring a refined shawl lapel and piping pocket details. Crafted with a premium half-canvas structure for a superior fit. Made from fine Italian fabric, ensuring luxury and comfort. Available in Classic and Slim fits.',
  fabricTab:
    'Woven from premium all-season wool sourced from the world’s finest mills. Breathable, durable, and refined — with a natural stretch and a soft hand feel.',
  instructionTab:
    'Dry clean only. Store on a wide wooden hanger inside a breathable garment bag. Steam lightly to remove wrinkles; avoid direct high-heat ironing on the lapels.',
  shippingTab:
    'Free shipping on all US orders over $200. Custom garments ship within 3–4 weeks after your final fitting. Returns accepted within 30 days for exchange.',
}

// ---------------------------------------------------------------------------
// Global FAQ (Figma homepage + shop + detail pages)
// ---------------------------------------------------------------------------
export const faqItems = [
  {
    question: 'When should you make an appointment?',
    answer:
      'For custom suits and weddings we recommend booking 6–8 weeks before your event to allow time for fittings. Alterations can often be turned around in a few days — book anytime that suits you.',
  },
  {
    question: 'Do you do home and office visits?',
    answer:
      'Yes. For groups and corporate clients we offer on-site measurement and consultation across the Louisville area. Contact us to arrange a visit.',
  },
  {
    question: 'Where can I find the best custom made suits in Louisville, KY, USA?',
    answer:
      'Ace Custom Tailors has been crafting bespoke suits in Louisville for over 40 years, combining premium fabrics with master tailoring for a flawless, personalized fit.',
  },
  {
    question: 'Who is the top-rated suit tailor in Louisville, KY, USA?',
    answer:
      'Our experienced master tailors are consistently rated among the best in Louisville for quality, fit, and service — see our customer reviews.',
  },
  {
    question: 'Where can I get affordable bespoke suits in Louisville, KY, USA?',
    answer:
      'We offer custom tailoring across a range of fabrics and price points. Use our suit builder for an instant estimate, or book a consultation for a personalized quote.',
  },
  {
    question: 'How long does a custom suit take?',
    answer:
      'A typical custom suit takes 3–4 weeks from measurement to final delivery, including a fitting session. Rush options may be available — just ask.',
  },
]

// ---------------------------------------------------------------------------
// Landing pages (custom suits / wedding suits / custom dresses)
// heroImage key references a file in productImageFiles/assets.
// ---------------------------------------------------------------------------
export const customSuitsPage = {
  heroImage: 'hero-suit.png',
  hero: {
    eyebrow: 'Custom Made Suits',
    heading: 'Tailored to Perfection, Made Just for',
    highlight: 'You',
    subheading:
      'Experience the art of bespoke tailoring. Every suit is cut and constructed to your exact measurements using the world’s finest fabrics.',
    primaryCtaLabel: 'Book Consultation',
    primaryCtaHref: '/book-appointment',
    secondaryCtaLabel: 'Build Your Suit',
    secondaryCtaHref: '/build-your-suit',
  },
  sections: [
    {
      eyebrow: 'The Process',
      title: 'Craftsmanship in Every Stitch',
      body: 'From fabric selection to the final fitting, our master tailors bring decades of expertise to every garment — ensuring a flawless fit and timeless elegance.',
      imageFile: 'mosaic-men.png',
    },
    {
      eyebrow: 'Premium Fabrics',
      title: 'Only the Finest Materials',
      body: 'We handpick luxurious wool, linen, and cashmere-blend fabrics from renowned mills, offering superior comfort, rich texture, and lasting durability.',
      imageFile: 'mosaic-customize.png',
    },
  ],
  features: [
    { title: 'Assured Quality', description: 'Handcrafted with uncompromising attention to detail.', icon: 'quality' },
    { title: 'Best Fabrics', description: 'Sourced from the world’s finest mills.', icon: 'fabric' },
    { title: 'Perfect Fit', description: 'Tailored to your exact measurements.', icon: 'fit' },
    { title: 'Experienced Tailors', description: 'Decades of master craftsmanship.', icon: 'tailor' },
  ],
  seoTitle: 'Custom Made Suits in Louisville, KY | Ace Custom Tailors',
  seoDescription:
    'Bespoke custom suits tailored to your exact measurements. Premium fabrics, master craftsmanship, and a flawless fit in Louisville, KY.',
}

export const weddingSuitsPage = {
  heroImage: 'wedding-banner.png',
  hero: {
    eyebrow: 'Wedding Suits',
    heading: 'Look Flawless on Your Big',
    highlight: 'Day',
    subheading:
      'Custom wedding suits and tuxedos for grooms and groomsmen. Coordinated looks, premium fabrics, and a fit made for the moment.',
    primaryCtaLabel: 'Book Consultation',
    primaryCtaHref: '/book-appointment',
    secondaryCtaLabel: 'Wedding Packages',
    secondaryCtaHref: '/wedding-packages',
  },
  sections: [
    {
      eyebrow: 'For the Groom',
      title: 'A Suit as Perfect as the Moment',
      body: 'Make your big day even more special with a bespoke suit crafted around you. Choose from classic tuxedos to modern statement looks.',
      imageFile: 'wedding-banner.png',
    },
    {
      eyebrow: 'For the Party',
      title: 'Coordinated Groomsmen Looks',
      body: 'Dress your entire wedding party in coordinated, made-to-measure suits — with group rates and priority fittings.',
      imageFile: 'mosaic-men.png',
    },
  ],
  features: [
    { title: 'Group Pricing', description: 'Special rates for the whole party.', icon: 'group' },
    { title: 'Priority Fittings', description: 'Fast-tracked for your event date.', icon: 'clock' },
    { title: 'Coordinated Looks', description: 'Matching fabrics and accessories.', icon: 'match' },
    { title: 'Perfect Fit', description: 'Individually tailored for every member.', icon: 'fit' },
  ],
  seoTitle: 'Wedding Suits & Tuxedos in Louisville, KY | Ace Custom Tailors',
  seoDescription:
    'Custom wedding suits and tuxedos for grooms and groomsmen. Coordinated looks, premium fabrics, and priority fittings in Louisville, KY.',
}

export const customDressesPage = {
  heroImage: 'mosaic-women.png',
  hero: {
    eyebrow: 'Custom Dresses',
    heading: 'Custom Styling to Define Your',
    highlight: 'Look',
    subheading:
      'Sharp, modern tailoring designed to fit and flatter. Women’s custom suits and dresses made to your exact measurements.',
    primaryCtaLabel: 'Book Consultation',
    primaryCtaHref: '/book-appointment',
    secondaryCtaLabel: 'Explore Styles',
    secondaryCtaHref: '/women/custom-suits',
  },
  sections: [
    {
      eyebrow: 'Tailored for Her',
      title: 'Elegance, Made to Measure',
      body: 'From power suits to occasion dresses, our tailors craft pieces that flatter your figure and reflect your personal style.',
      imageFile: 'mosaic-women.png',
    },
  ],
  features: [
    { title: 'Bespoke Fit', description: 'Cut to your exact measurements.', icon: 'fit' },
    { title: 'Fine Fabrics', description: 'Luxurious materials, beautifully finished.', icon: 'fabric' },
    { title: 'Expert Tailors', description: 'Skilled in women’s tailoring.', icon: 'tailor' },
  ],
  seoTitle: 'Women’s Custom Suits & Dresses in Louisville, KY | Ace Custom Tailors',
  seoDescription:
    'Women’s custom suits and dresses tailored to your exact measurements. Modern, flattering styles crafted in Louisville, KY.',
}

// ---------------------------------------------------------------------------
// About page + Contact info (site singletons)
// ---------------------------------------------------------------------------
export const aboutPage = {
  heroImage: 'mosaic-men.png',
  hero: {
    eyebrow: 'About Us',
    heading: 'Four Decades of Master',
    highlight: 'Tailoring',
    subheading:
      'Ace Custom Tailors has been crafting bespoke garments in Louisville, KY for over 40 years — combining old-world craftsmanship with modern style.',
  },
  story:
    'Founded over 40 years ago, Ace Custom Tailors specializes in bespoke tailoring, premium alterations, and custom-fit designs. Our master tailors bring decades of expertise, precision, and passion to every garment — ensuring impeccable quality and a perfect fit for every client.',
  sections: [
    {
      eyebrow: 'Our Craft',
      title: 'Handcrafted, Never Rushed',
      body: 'Every garment is individually cut and constructed by hand, using time-honored techniques and the finest fabrics available.',
      imageFile: 'mosaic-customize.png',
    },
  ],
  features: [
    { title: '40+ Years', description: 'Serving Louisville since the 1980s.', icon: 'calendar' },
    { title: 'Master Tailors', description: 'Decades of combined expertise.', icon: 'tailor' },
    { title: 'Premium Fabrics', description: 'Sourced from the finest mills.', icon: 'fabric' },
    { title: 'Perfect Fit', description: 'Guaranteed on every garment.', icon: 'fit' },
  ],
  yearsOfExperience: 25,
  // Editable hero stats shown on the About page. Fully CMS-driven.
  stats: [
    { number: '25+', label: 'Years of Experience' },
    { number: '23+', label: 'Product Delivered' },
    { number: '10K+', label: 'Happy Customer' },
  ],
  seoTitle: 'About Ace Custom Tailors | 25+ Years in Louisville, KY',
  seoDescription:
    'Learn about Ace Custom Tailors — over 25 years of bespoke tailoring, premium alterations, and custom-fit designs in Louisville, KY.',
}

export const contactInfo = {
  businessName: 'Ace Custom Tailors',
  addressLine: '3042 Bardstown Rd',
  city: 'Louisville',
  state: 'KY',
  postalCode: '40205',
  phone: '+1 (502) 432-4366',
  email: 'acecustomtailors@yahoo.com',
  hours: 'Mon-Sat: 9AM - 6PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=3042+Bardstown+Rd,+Louisville,+KY+40205&output=embed',
  instagram: '',
  facebook: '',
  twitter: '',
  linkedin: '',
}

// ---------------------------------------------------------------------------
// Made to Measure page (new)
// ---------------------------------------------------------------------------
export const madeToMeasurePage = {
  heroImage: 'hero-suit.png',
  hero: {
    eyebrow: 'Made to Measure',
    heading: 'The Perfect Fit, Made for',
    highlight: 'You',
    subheading:
      'Precision-fitted garments refined from a base pattern to your exact measurements — the ideal balance of speed, value, and a flawless fit.',
    primaryCtaLabel: 'Book Consultation',
    primaryCtaHref: '/book-appointment',
    secondaryCtaLabel: 'Explore Fabrics',
    secondaryCtaHref: '/shop',
  },
  intro: {
    eyebrow: 'MADE TO MEASURE',
    title: 'Refined Tailoring, Perfected for Your Measurements',
    paragraphs: [
      'Made to measure bridges off-the-rack convenience and full bespoke luxury. We refine a proven base pattern to your unique measurements, delivering an exceptional fit in less time and at a more accessible price.',
      'Choose your fabric, lapel, lining, and finishing details — every garment is cut and finished to reflect your personal style.',
    ],
    stats: [
      { number: '10K+', label: 'Happy Customers' },
      { number: '23K+', label: 'Products Delivered' },
    ],
    imageFile: 'mosaic-customize.png',
  },
  fabrics: [
    { name: 'Italian Wool', subtitle: 'Luxurious & Durable', imageFile: 'shop-2843.png' },
    { name: "Super 120's Wool", subtitle: 'Soft & Versatile', imageFile: 'shop-2849.png' },
    { name: 'Cashmere', subtitle: 'Softness & Warmth', imageFile: 'shop-2855.png' },
    { name: 'Linen', subtitle: 'Lightweight & Breathable', imageFile: 'shop-2864.png' },
  ],
  whyChooseEyebrow: 'WHY CHOOSE US?',
  whyChooseTitle: 'CRAFTSMANSHIP THAT DEFINES TRUE LUXURY',
  features: [
    { title: 'Expert Craftsmanship', description: 'Each garment is finished in-house by skilled artisans.', icon: 'craft' },
    { title: 'Luxurious Fabrics', description: 'Premium wools, cashmere, and cotton from top mills.', icon: 'fabric' },
    { title: 'Customization Options', description: 'From linings and buttons to trim — full control.', icon: 'fit' },
  ],
  processSteps: [
    { stepNumber: '01', title: 'Schedule Consultation', description: 'Meet our experts and get measured.' },
    { stepNumber: '02', title: 'Select Fabric & Design', description: 'Choose materials, styles, and details.' },
    { stepNumber: '03', title: 'Tailoring & Fitting', description: 'Your garment is crafted and fitted.' },
    { stepNumber: '04', title: 'Final Delivery', description: 'Collect your perfectly fitted garment.' },
  ],
  consultationBanner: {
    title: 'Ready to experience',
    subtitle: 'Your Perfect Fit?',
    description: 'Schedule a consultation with our experts today.',
    buttonText: 'Book Free Consultation',
    buttonHref: '/book-appointment',
    imageFile: 'mosaic-men.png',
  },
  seoTitle: 'Made to Measure Suits in Louisville, KY | Ace Custom Tailors',
  seoDescription:
    'Made to measure suits refined to your exact measurements. Premium fabrics, expert tailoring, and a flawless fit in Louisville, KY.',
}

// ---------------------------------------------------------------------------
// Alterations page (new)
// ---------------------------------------------------------------------------
export const alterationsPage = {
  heroImage: 'mosaic-men.png',
  hero: {
    eyebrow: 'FROM ORDINARY',
    heading: 'TO EXTRAORDINARY',
    subheading: 'Masterful Alterations for a Flawless Fit',
    primaryCtaLabel: 'Schedule Your Fitting Today',
    primaryCtaHref: '/book-appointment',
  },
  whyChooseUs: {
    eyebrow: 'ALTERATIONS',
    title: 'WHY CHOOSE ACE FOR YOUR ALTERATIONS?',
    paragraphs: [
      "At Ace Custom Tailors, we specialize in men and women alterations that others shy away from. Whether it's resizing, reshaping, or repairing, our experienced tailors ensure every stitch is perfect.",
    ],
    stats: [
      { number: '10K+', label: 'Happy Customers' },
      { number: '23K+', label: 'Products Delivered' },
    ],
    imageFile: 'mosaic-customize.png',
  },
  serviceHighlights: [
    { title: 'Specialty Alterations', description: 'From zipper replacement to full garment reconstruction — handled with precision.', icon: 'specialty' },
    { title: 'Tailored for Men & Women', description: 'Wedding dresses, prom gowns, leather jackets, suits, and shirts.', icon: 'tailored' },
    { title: 'Quick & Reliable Service', description: 'Most alterations completed within two weeks.', icon: 'quick' },
  ],
  processIntroHeading: 'OUR EXPERT ALTERATION PROCESS IN ACTION',
  processIntroText:
    'Watch our skilled tailors meticulously transform your garment, step by step — from initial consultation to the final stitch.',
  processSteps: [
    { stepNumber: '01', title: 'Consultation', description: 'We assess your garment and needs.' },
    { stepNumber: '02', title: 'Tailoring', description: 'Our experts make precise adjustments.' },
    { stepNumber: '03', title: 'Fitting', description: 'Final fitting ensures a flawless result.' },
  ],
  requestedServices: [
    {
      title: 'Our Most Requested Services for Men',
      description: 'Popular tailoring services designed to meet the needs of every gentleman.',
      imageFile: 'mosaic-men.png',
      items: ['Jacket Tailoring', 'Pants Tapering', 'Waistband Adjustment', 'Shirt Resizing', 'Cuff & Hem Alterations', 'Tuxedo Alterations'],
    },
    {
      title: 'Our Most Requested Services for Women',
      description: 'Top-requested services tailored specifically for women.',
      imageFile: 'mosaic-women.png',
      items: ['Wedding Dresses', 'Prom Formals', 'Skirts & Blouses', 'Bridesmaid Dresses', 'Evening Gowns', 'Knit Garments'],
    },
  ],
  fitCta: {
    title: "LET'S PERFECT",
    subtitle: 'YOUR FIT!',
    description: 'Transform your favorite garments — contact us for a flawless fit today.',
    buttonText: 'Schedule Your Fitting Today',
    buttonHref: '/book-appointment',
    imageFile: 'mosaic-accessories.png',
  },
  seoTitle: 'Clothing Alterations in Louisville, KY | Ace Custom Tailors',
  seoDescription:
    "Expert clothing alterations in Louisville, KY — suits, dresses, formalwear, and repairs. Precise tailoring with quick turnaround.",
}

// ---------------------------------------------------------------------------
// Women's Alterations page — its OWN single-type so its content is managed
// separately from the men's /alterations page.
// ---------------------------------------------------------------------------
export const womenAlterationsPage = {
  heroImage: 'mosaic-women.png',
  hero: {
    eyebrow: "WOMEN'S ALTERATIONS",
    heading: "Love Your Clothes Again with Our Tailored Women's Alterations",
    subheading:
      'Masterful tailoring to enhance your style and ensure the perfect fit for every garment.',
    primaryCtaLabel: 'Schedule Your Fitting Today',
    primaryCtaHref: '/book-appointment',
  },
  whyChooseUs: {
    eyebrow: 'ALTERATIONS',
    title: "Why Choose Us for Your Women's Alterations?",
    paragraphs: [
      "Our skilled tailors provide expert bridesmaid and prom dress alterations for a wide variety of women's garments, ensuring a perfect fit and flawless look for every occasion. We understand the unique construction and fabrics of different clothing types and offer meticulous adjustments to help you look and feel your best.",
      'Every garment deserves a perfect fit. Our experienced tailors specialize in refining women\'s clothing with expert craftsmanship, delivering elegant alterations that enhance silhouette, comfort, and confidence for weddings, formal events, and everyday wear with exceptional attention to detail.',
    ],
    stats: [
      { number: '10K+', label: 'Happy Customers' },
      { number: '23K+', label: 'Product Delivered' },
    ],
    imageFile: 'mosaic-customize.png',
  },
  serviceHighlights: [
    { title: 'Dress & Gown Alterations', description: 'Bridesmaid, prom, and evening gowns fitted to perfection.', icon: 'specialty' },
    { title: 'Resizing & Reshaping', description: 'Take-in, let-out, and reshaping for a flattering silhouette.', icon: 'tailored' },
    { title: 'Quick & Reliable Service', description: 'Most alterations completed within two weeks.', icon: 'quick' },
  ],
  fitCta: {
    title: 'REDEFINE THE WAY',
    subtitle: 'YOU WEAR!',
    description:
      'Transform your favorite garments — contact us for a flawless fit today.',
    buttonText: 'Book a Fitting',
    buttonHref: '/book-appointment?service=Alterations',
    imageFile: 'mosaic-women.png',
  },
  seoTitle: "Women's Alterations in Louisville, KY | Ace Custom Tailors",
  seoDescription:
    "Expert women's clothing alterations in Louisville, KY — dresses, gowns, formalwear, and resizing. Precise tailoring with quick turnaround.",
}
