import type { FooterColumn, SocialLink } from "@/types";

// Links set to "#" point at pages or profiles that do not exist yet.
export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Shop",
    links: [
      { label: "Suits", href: "/#suits" },
      { label: "Tuxedos", href: "/#suits" },
      { label: "Blazers", href: "/#suits" },
      { label: "Shirts", href: "/#suits" },
      { label: "Rentals", href: "/#rentals" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Book a fitting", href: "/#fitting" },
      { label: "Alterations", href: "/#alterations" },
      { label: "Size guide", href: "#" },
      { label: "Delivery and returns", href: "#" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: "Facebook", abbr: "F", href: "#" },
  { name: "Instagram", abbr: "IG", href: "#" },
  { name: "Google", abbr: "G", href: "#" },
];

export const PAYMENT_METHODS = ["Visa", "Mastercard", "Amex", "Apple Pay", "Google Pay"] as const;
