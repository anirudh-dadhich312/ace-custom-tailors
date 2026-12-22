import type { Category } from "@/types";

/**
 * To show a photo for a category, add an `image` entry pointing at a file in /public/images/categories,
 * e.g. image: { src: "/images/categories/tuxedos.png", alt: "..." }. Until then a placeholder is shown.
 */
export const CATEGORIES: readonly Category[] = [
  {
    name: "Suits",
    styles: 48,
    image: { src: "/images/categories/suits.png", alt: "Man in a tan pinstripe suit with a white shirt and pocket square" },
  },
  { name: "Tuxedos", styles: 22 },
  { name: "Blazers", styles: 31 },
  { name: "Shirts", styles: 60 },
  { name: "Trousers", styles: 36 },
  { name: "Shoes", styles: 18 },
];
