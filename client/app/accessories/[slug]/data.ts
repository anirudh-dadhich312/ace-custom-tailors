import type { Product, RelatedProduct } from "./types";

// In production these would hit a CMS/DB. Kept as async functions so
// page.tsx doesn't care whether the source is local, a database, or an API.
// Slugs/categories here must line up with client/data/accessories.ts, which
// feeds the /accessories listing page.

const BELT_SIZES = ["30", "32", "34", "36", "38", "40"].map((label) => ({
  label,
  available: true,
}));

export const PRODUCTS: Product[] = [
  {
    id: "acc-1",
    slug: "silk-tie-navy",
    category: "Silk Ties",
    name: "Navy Silk Tie",
    price: 69,
    rating: 4.8,
    reviewCount: 42,
    description:
      "A refined navy silk tie woven from 100% mulberry silk, finished with a hand-rolled edge for a rich drape and lasting shape.",
    images: Array(4).fill("/images/accessories/silk-tie-navy.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content:
          "Hand-finished navy silk tie, 8cm width, suited to both business and formal occasions.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-2",
    slug: "burgundy-silk-tie",
    category: "Silk Ties",
    name: "Burgundy Silk Tie",
    price: 69,
    rating: 4.7,
    reviewCount: 35,
    description:
      "A deep burgundy silk tie that pairs effortlessly with navy, charcoal, and black suiting for weddings and formal events.",
    images: Array(4).fill("/images/accessories/burgundy-silk-tie.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content:
          "Hand-finished burgundy silk tie, 8cm width, ideal for weddings and evening events.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-3",
    slug: "black-bow-tie",
    category: "Bow Ties",
    name: "Black Bow Tie",
    price: 69,
    rating: 4.9,
    reviewCount: 58,
    description:
      "A classic black silk bow tie, pre-tied with an adjustable neck strap for a consistently sharp, symmetrical knot.",
    images: Array(4).fill("/images/accessories/black-bow-tie.png"),
    fabricLabel: "100% Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Pre-tied black silk bow tie with an adjustable strap, one size fits most.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Store flat to preserve shape.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-4",
    slug: "white-pocket-square",
    category: "Pocket Squares",
    name: "White Pocket Square",
    price: 69,
    rating: 4.6,
    reviewCount: 21,
    description:
      "A crisp white pocket square in fine cotton, hand-rolled at the edges for a clean fold in any jacket breast pocket.",
    images: Array(4).fill("/images/accessories/pocket-square.png"),
    fabricLabel: "100% Cotton",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Hand-rolled white cotton pocket square, 30cm x 30cm.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Machine washable on a gentle cycle; iron on low heat.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-5",
    slug: "classic-cufflinks",
    category: "Cufflinks",
    name: "Classic Cufflinks",
    price: 69,
    rating: 4.8,
    reviewCount: 30,
    description:
      "Polished classic cufflinks in a timeless rectangular design, finished for everyday formal wear.",
    images: Array(4).fill("/images/accessories/classic-cufflinks.png"),
    fabricLabel: "Rhodium-Plated Brass",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Classic rectangular cufflinks with a secure swivel-bar fastening.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Wipe clean with a soft, dry cloth. Avoid contact with water.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-6",
    slug: "silver-cufflinks",
    category: "Cufflinks",
    name: "Silver Cufflinks",
    price: 69,
    rating: 4.7,
    reviewCount: 27,
    description:
      "Sterling silver-tone cufflinks with a brushed finish, a versatile choice for both business and black-tie occasions.",
    images: Array(4).fill("/images/accessories/silver-cufflinks.png"),
    fabricLabel: "Sterling Silver-Plated Brass",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Brushed silver-tone cufflinks with a secure swivel-bar fastening.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Wipe clean with a soft, dry cloth. Avoid contact with water.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-7",
    slug: "leather-belt",
    category: "Leather Belts",
    name: "Leather Belt",
    price: 69,
    rating: 4.6,
    reviewCount: 40,
    description:
      "A full-grain black leather belt with a polished buckle, built to pair with formal trousers and suiting.",
    images: Array(4).fill("/images/accessories/leather-belt.png"),
    fabricLabel: "Full-Grain Leather",
    fabrics: [],
    sizes: BELT_SIZES,
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Full-grain leather belt, 3.5cm width, with a polished metal buckle.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Condition leather periodically; avoid prolonged moisture exposure.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-8",
    slug: "brown-belt",
    category: "Leather Belts",
    name: "Brown Belt",
    price: 69,
    rating: 4.5,
    reviewCount: 33,
    description:
      "A rich brown leather belt with a brushed buckle, a versatile match for both business and casual formal looks.",
    images: Array(4).fill("/images/accessories/brown-belt.png"),
    fabricLabel: "Full-Grain Leather",
    fabrics: [],
    sizes: BELT_SIZES,
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Full-grain brown leather belt, 3.5cm width, with a brushed metal buckle.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Condition leather periodically; avoid prolonged moisture exposure.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-9",
    slug: "navy-suspenders",
    category: "Suspenders",
    name: "Navy Suspenders",
    price: 69,
    rating: 4.6,
    reviewCount: 18,
    description:
      "Adjustable navy suspenders with sturdy metal clasps, an elegant alternative to a belt for formal trousers.",
    images: Array(4).fill("/images/accessories/suspenders.png"),
    fabricLabel: "Elastic Weave",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Y-back navy suspenders with adjustable straps and metal clasps.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Spot clean only.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-10",
    slug: "leather-wallet",
    category: "Leather Wallets",
    name: "Leather Wallet",
    price: 69,
    rating: 4.8,
    reviewCount: 51,
    description:
      "A slim bifold wallet in full-grain leather with card slots and a bill compartment, built to age gracefully.",
    images: Array(4).fill("/images/accessories/leather-wallet.png"),
    fabricLabel: "Full-Grain Leather",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Slim bifold leather wallet with 6 card slots and a bill compartment.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Condition leather periodically; avoid prolonged moisture exposure.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-11",
    slug: "formal-socks",
    category: "Dress Socks",
    name: "Formal Dress Socks",
    price: 69,
    rating: 4.5,
    reviewCount: 22,
    description:
      "Fine-gauge dress socks in a breathable cotton blend, cut long to stay put through a full day of wear.",
    images: Array(4).fill("/images/accessories/formal-socks.png"),
    fabricLabel: "Cotton Blend",
    fabrics: [],
    sizes: [{ label: "One Size", available: true }],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Over-the-calf dress socks in a fine-gauge cotton blend.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Machine washable; tumble dry low.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-12",
    slug: "silk-tie-dotted-1",
    category: "Silk Ties",
    name: "Polka Dot Silk Tie — Navy",
    price: 69,
    rating: 4.6,
    reviewCount: 15,
    description: "A navy silk tie finished with a fine polka dot pattern.",
    images: Array(4).fill("/images/accessories/silk-tie-dotted.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Polka dot silk tie, 8cm width, in navy.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-13",
    slug: "silk-tie-dotted-2",
    category: "Silk Ties",
    name: "Polka Dot Silk Tie — Burgundy",
    price: 69,
    rating: 4.6,
    reviewCount: 12,
    description: "A burgundy silk tie finished with a fine polka dot pattern.",
    images: Array(4).fill("/images/accessories/silk-tie-dotted.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Polka dot silk tie, 8cm width, in burgundy.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-14",
    slug: "silk-tie-dotted-3",
    category: "Silk Ties",
    name: "Polka Dot Silk Tie — Charcoal",
    price: 69,
    rating: 4.5,
    reviewCount: 11,
    description: "A charcoal silk tie finished with a fine polka dot pattern.",
    images: Array(4).fill("/images/accessories/silk-tie-dotted.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Polka dot silk tie, 8cm width, in charcoal.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-15",
    slug: "silk-tie-dotted-4",
    category: "Silk Ties",
    name: "Polka Dot Silk Tie — Forest Green",
    price: 69,
    rating: 4.6,
    reviewCount: 9,
    description: "A forest green silk tie finished with a fine polka dot pattern.",
    images: Array(4).fill("/images/accessories/silk-tie-dotted.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Polka dot silk tie, 8cm width, in forest green.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
  {
    id: "acc-16",
    slug: "silk-tie-dotted-5",
    category: "Silk Ties",
    name: "Polka Dot Silk Tie — Grey",
    price: 69,
    rating: 4.5,
    reviewCount: 8,
    description: "A grey silk tie finished with a fine polka dot pattern.",
    images: Array(4).fill("/images/accessories/silk-tie-dotted.png"),
    fabricLabel: "100% Mulberry Silk",
    fabrics: [],
    sizes: [],
    fits: [],
    sections: [
      {
        id: "description",
        title: "Description",
        content: "Polka dot silk tie, 8cm width, in grey.",
      },
      {
        id: "instruction",
        title: "Instruction",
        content: "Dry clean only. Hang or roll to store; avoid folding.",
      },
      {
        id: "shipping",
        title: "Shipping",
        content: "Ships within 3–5 business days worldwide.",
      },
    ],
  },
];

export const RELATED: RelatedProduct[] = PRODUCTS.map((p) => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  category: p.category,
  price: p.price,
  imageUrl: p.images[0],
}));

import {
  getStrapiProductDetail,
  getStrapiRelated,
} from "@/lib/strapi";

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
