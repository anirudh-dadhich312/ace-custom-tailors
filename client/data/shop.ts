import type {
  Product,
  CategoryOption,
  SizeOption,
  ColorOption,
} from "@/types/shop";

export const categories: CategoryOption[] = [
  { id: "all", label: "All Suits", count: 42 },
  { id: "formal", label: "Formal Suits", count: 34 },
  { id: "wedding", label: "Wedding Suits", count: 12 },
  { id: "business", label: "Business Suits", count: 23 },
  { id: "blazer", label: "Blazer", count: 10 },
  { id: "vest", label: "Vest", count: 22 },
];

export const sizes: SizeOption[] = [
  { id: "xxs", label: "XXS" },
  { id: "xs", label: "XS" },
  { id: "s", label: "S" },
  { id: "m", label: "M" },
  { id: "l", label: "L" },
  { id: "xl", label: "XL" },
  { id: "xxl", label: "XXL" },
  { id: "xxxl", label: "XXXL" },
];

export const colors: ColorOption[] = [
  { id: "black", hex: "#1A1A1A", label: "Black" },
  { id: "orange", hex: "#D9782D", label: "Orange" },
  { id: "green", hex: "#3E7A4C", label: "Green" },
  { id: "blue", hex: "#8FA3C7", label: "Blue" },
  { id: "gold", hex: "#E4C87A", label: "Gold" },
  { id: "pink", hex: "#D89A9A", label: "Pink" },
  { id: "brown", hex: "#7A5A3A", label: "Brown" },
  { id: "maroon", hex: "#5A2E2E", label: "Maroon" },
];

export const products: Product[] = Array.from({ length: 12 }).map((_, i) => ({
  id: `suit-${i + 1}`,
  category: "Formal Suit",
  name: "Modern Burgundy Suit",
  image: `/images/shop/Rectangle 2843.png`,
  originalPrice: 399,
  salePrice: 299,
  isFavorite: false,
}));