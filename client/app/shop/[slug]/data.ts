import type { Product, RelatedProduct } from "./types";

// In production these would hit a CMS/DB. Kept as async functions so
// page.tsx doesn't care whether the source is local, a database, or an API.

export const PRODUCTS: Product[] = [
    {
      id: "suit-1",
      slug: "modern-burgundy-suit",
      category: "Formal Suit",
      name: "Modern Burgundy Suit",
      price: 299,
      compareAtPrice: 399,
      rating: 4.8,
      reviewCount: 128,
      description:
        "A premium burgundy suit crafted from luxurious wool blend fabric. Designed with a modern silhouette and exceptional comfort for business meetings, weddings, and formal occasions.",
      images: [
        "/images/shop/Rectangle 2843.png",
        "/images/shop/Rectangle 2843.png",
        "/images/shop/Rectangle 2843.png",
        "/images/shop/Rectangle 2843.png",
      ],
      fabricLabel: "Italian Wool Blend",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38", "40", "42", "44", "46", "48", "50", "52"].map((label) => ({
        label,
        available: true,
      })),
      fits: [
        { type: "slim", label: "Slim Fit" },
        { type: "modern", label: "Modern Fit" },
        { type: "classic", label: "Classic Fit" },
      ],
      sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-2",
      slug: "classic-navy-suit",
      category: "Business Suit",
      name: "Classic Navy Suit",
      price: 329,
      compareAtPrice: 429,
      rating: 4.7,
      reviewCount: 102,
      description: "Classic navy business suit tailored for professionals.",
      images: Array(4).fill("/images/shop/Rectangle 2849.png"),
      fabricLabel: "Super 120's Wool",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [
        { type: "slim", label: "Slim Fit" },
        { type: "modern", label: "Modern Fit" },
      ],
      sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-3",
      slug: "elegant-white-tuxedo",
      category: "Wedding Suit",
      name: "Elegant White Tuxedo",
      price: 379,
      compareAtPrice: 499,
      rating: 4.9,
      reviewCount: 87,
      description: "Elegant white tuxedo crafted for weddings and black-tie occasions.",
      images: Array(4).fill("/images/shop/Rectangle 2855.png"),
      fabricLabel: "Premium Wool Satin",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [
        { type: "slim", label: "Slim Fit" },
        { type: "classic", label: "Classic Fit" },
      ],
      sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-4",
      slug: "premium-brown-blazer",
      category: "Blazer",
      name: "Premium Brown Blazer",
      price: 269,
      compareAtPrice: 349,
      rating: 4.6,
      reviewCount: 74,
      description: "Premium brown blazer with versatile styling.",
      images: Array(4).fill("/images/shop/Rectangle 2864.png"),
      fabricLabel: "Premium Cotton Blend",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [
        { type: "modern", label: "Modern Fit" },
      ],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-5",
      slug: "royal-blue-suit",
      category: "Formal Suit",
      name: "Royal Blue Suit",
      price: 309,
      compareAtPrice: 419,
      rating: 4.8,
      reviewCount: 94,
      description: "Royal blue tailored suit with timeless elegance.",
      images: Array(4).fill("/images/shop/Rectangle 2843.png"),
      fabricLabel: "Italian Wool",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "modern", label: "Modern Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-6",
      slug: "executive-charcoal-suit",
      category: "Business Suit",
      name: "Executive Charcoal Suit",
      price: 329,
      compareAtPrice: 439,
      rating: 4.7,
      reviewCount: 66,
      description: "Executive charcoal suit for business professionals.",
      images: Array(4).fill("/images/shop/Rectangle 2849.png"),
      fabricLabel: "Merino Wool",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "classic", label: "Classic Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-7",
      slug: "ivory-wedding-tuxedo",
      category: "Wedding Suit",
      name: "Ivory Wedding Tuxedo",
      price: 399,
      compareAtPrice: 529,
      rating: 5,
      reviewCount: 55,
      description: "Luxury ivory tuxedo for memorable wedding ceremonies.",
      images: Array(4).fill("/images/shop/Rectangle 2855.png"),
      fabricLabel: "Italian Wool",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "slim", label: "Slim Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-8",
      slug: "slim-fit-camel-blazer",
      category: "Blazer",
      name: "Slim Fit Camel Blazer",
      price: 279,
      compareAtPrice: 359,
      rating: 4.5,
      reviewCount: 48,
      description: "Sophisticated camel blazer for casual and business wear.",
      images: Array(4).fill("/images/shop/Rectangle 2864.png"),
      fabricLabel: "Cotton Linen Blend",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "modern", label: "Modern Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-9",
      slug: "midnight-black-suit",
      category: "Formal Suit",
      name: "Midnight Black Suit",
      price: 339,
      compareAtPrice: 449,
      rating: 4.9,
      reviewCount: 133,
      description: "Classic black suit perfect for evening occasions.",
      images: Array(4).fill("/images/shop/Rectangle 2843.png"),
      fabricLabel: "Premium Wool",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "slim", label: "Slim Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-10",
      slug: "slate-grey-business-suit",
      category: "Business Suit",
      name: "Grey Office Suit",
      price: 289,
      compareAtPrice: 389,
      rating: 4.6,
      reviewCount: 79,
      description: "Tailored grey office suit for daily executive wear.",
      images: Array(4).fill("/images/shop/Rectangle 2849.png"),
      fabricLabel: "Super Fine Wool",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "classic", label: "Classic Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-11",
      slug: "champagne-wedding-suit",
      category: "Wedding Suit",
      name: "Luxury Groom Suit",
      price: 429,
      compareAtPrice: 549,
      rating: 5,
      reviewCount: 91,
      description: "Luxury groom suit designed for unforgettable weddings.",
      images: Array(4).fill("/images/shop/Rectangle 2855.png"),
      fabricLabel: "Luxury Wool Blend",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "modern", label: "Modern Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  
    {
      id: "suit-12",
      slug: "tailored-green-blazer",
      category: "Blazer",
      name: "Signature Linen Blazer",
      price: 289,
      compareAtPrice: 369,
      rating: 4.5,
      reviewCount: 57,
      description: "Lightweight linen blazer ideal for summer styling.",
      images: Array(4).fill("/images/shop/Rectangle 2864.png"),
      fabricLabel: "100% Linen",
      fabrics: [
        { id: "burgundy", name: "Burgundy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2753.png" },
        { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
        { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
        { id: "navy-textured", name: "Navy Textured", swatchUrl: "/images/custom-made/fabrics/Rectangle 2756.png" },
      ],
      sizes: ["38","40","42","44","46","48","50","52"].map(label=>({label,available:true})),
      fits: [{ type: "modern", label: "Modern Fit" }],
       sections: [
        {
          id: "description",
          title: "Description",
          content:
            "Crafted with premium Italian wool, featuring a modern two-button closure and notch lapel.",
        },
        {
          id: "fabric",
          title: "Fabric",
          content: "Italian Wool Blend with breathable four-season construction.",
        },
        {
          id: "instruction",
          title: "Instruction",
          content: "Dry clean only. Store on a broad wooden hanger.",
        },
        {
          id: "shipping",
          title: "Shipping",
          content: "Ships within 7–10 business days worldwide.",
        },
      ],
    },
  ];
export const RELATED: RelatedProduct[] = [
  {
    id: "r1",
    slug: "classic-navy-suit",
    name: "Classic Navy Suit",
    category: "Business Suit",
    price: 329,
    imageUrl: "/images/shop/Rectangle 2849.png",
  },
  {
    id: "r2",
    slug: "elegant-white-tuxedo",
    name: "Elegant White Tuxedo",
    category: "Wedding Suit",
    price: 379,
    imageUrl: "/images/shop/Rectangle 2855.png",
  },
  {
    id: "r3",
    slug: "premium-brown-blazer",
    name: "Premium Brown Blazer",
    category: "Blazer",
    price: 269,
    imageUrl: "/images/shop/Rectangle 2864.png",
  },
  {
    id: "r4",
    slug: "royal-blue-suit",
    name: "Royal Blue Suit",
    category: "Formal Suit",
    price: 309,
    imageUrl: "/images/shop/Rectangle 2843.png",
  },
  {
    id: "r5",
    slug: "executive-charcoal-suit",
    name: "Executive Charcoal Suit",
    category: "Business Suit",
    price: 329,
    imageUrl: "/images/shop/Rectangle 2849.png",
  },
];

import {
  getStrapiProductDetail,
  getStrapiRelated,
} from "@/lib/strapi";

// The curated wedding suits (shown on /wedding-suits/all-suits) link to
// /shop/[slug]. Ensure every one of those slugs resolves to a detail page even
// when Strapi is unreachable — otherwise the "View Details" link 404s.
const WEDDING_SUIT_DETAILS: {
  slug: string;
  name: string;
  fabric: { id: string; name: string };
  image: string;
}[] = [
  { slug: "classic-navy-suit", name: "Classic Navy Suit", fabric: { id: "navy", name: "Navy" }, image: "/images/wedding/classic/navy.png" },
  { slug: "classic-black-suit", name: "Classic Black Suit", fabric: { id: "black", name: "Black" }, image: "/images/wedding/classic/black.png" },
  { slug: "classic-charcoal-suit", name: "Classic Charcoal Suit", fabric: { id: "charcoal", name: "Charcoal" }, image: "/images/wedding/classic/charcoal.png" },
  { slug: "classic-light-grey-suit", name: "Classic Light Grey Suit", fabric: { id: "grey", name: "Light Grey" }, image: "/images/wedding/classic/light-grey.png" },
  { slug: "classic-brown-suit", name: "Classic Brown Suit", fabric: { id: "brown", name: "Brown" }, image: "/images/wedding/classic/brown.png" },
  { slug: "classic-beige-suit", name: "Classic Beige Suit", fabric: { id: "beige", name: "Beige" }, image: "/images/wedding/classic/beige.png" },
  { slug: "classic-midnight-blue-suit", name: "Classic Midnight Blue Suit", fabric: { id: "royal-blue", name: "Midnight Blue" }, image: "/images/wedding/classic/midnight-blue.png" },
  { slug: "classic-olive-green-suit", name: "Classic Olive Green Suit", fabric: { id: "olive", name: "Olive" }, image: "/images/wedding/classic/olive.png" },
  { slug: "classic-steel-grey-suit", name: "Classic Steel Grey Suit", fabric: { id: "grey", name: "Steel Grey" }, image: "/images/wedding/classic/steel-grey.png" },
  { slug: "classic-wine-suit", name: "Classic Wine Suit", fabric: { id: "wine", name: "Wine" }, image: "/images/wedding/classic/wine.png" },
];

for (const w of WEDDING_SUIT_DETAILS) {
  if (PRODUCTS.some((p) => p.slug === w.slug)) continue;
  PRODUCTS.push({
    id: w.slug,
    slug: w.slug,
    category: "Wedding Suit",
    name: w.name,
    price: 799,
    compareAtPrice: 899,
    rating: 4.8,
    reviewCount: 64,
    description:
      "A handcrafted wedding suit tailored from premium fabric for a flawless fit on your special day.",
    images: Array(4).fill(w.image),
    fabricLabel: "Premium Wool Blend",
    fabrics: [
      { id: w.fabric.id, name: w.fabric.name, swatchUrl: w.image },
      { id: "black", name: "Black", swatchUrl: "/images/custom-made/fabrics/Rectangle 2754.png" },
      { id: "navy", name: "Navy", swatchUrl: "/images/custom-made/fabrics/Rectangle 2755.png" },
    ],
    sizes: ["38", "40", "42", "44", "46", "48", "50", "52"].map((label) => ({
      label,
      available: true,
    })),
    fits: [
      { type: "slim", label: "Slim Fit" },
      { type: "modern", label: "Modern Fit" },
      { type: "classic", label: "Classic Fit" },
    ],
    sections: [
      { id: "description", title: "Description", content: "Handcrafted wedding suit with a refined silhouette and premium construction." },
      { id: "fabric", title: "Fabric", content: "Premium wool blend with a soft finish and comfortable drape." },
      { id: "instruction", title: "Instruction", content: "Dry clean only. Store on a broad wooden hanger." },
      { id: "shipping", title: "Shipping", content: "Ships within 7–10 business days worldwide." },
    ],
  } as Product);
}

export async function getProduct(slug: string): Promise<Product | null> {
  // Prefer live Strapi data; fall back to the bundled static product so the
  // page still renders if the CMS is unreachable or the slug isn't in Strapi.
  const live = await getStrapiProductDetail(slug);
  if (live) return live as Product;
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export async function getRelatedProducts(
  category: string,
  excludeSlug: string,
): Promise<RelatedProduct[]> {
  const live = await getStrapiRelated(category, excludeSlug);
  if (live.length) return live as RelatedProduct[];
  return RELATED.filter(
    (p) => p.category === category && p.slug !== excludeSlug,
  );
}
