import type { NavItem } from "@/types";

export const SITE = {
  name: "Ace Custom Tailors",
  description: "Personal style, precisely tailored in Louisville, Kentucky. Custom suits, tuxedos, rentals and alterations.",
  announcement: "Personal style. Precisely tailored in Louisville.",
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Suits", href: "/#suits" },
  { label: "Wedding", href: "/#wedding" },
  { label: "Rentals", href: "/#rentals" },
  { label: "Shop", href: "/#shop" },
  { label: "Alterations", href: "/#alterations" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
