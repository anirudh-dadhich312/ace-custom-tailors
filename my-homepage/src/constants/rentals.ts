import type { RentalDate, RentalPackage } from "@/types";

export const RENTAL_MONTH = "Jun";

// Placeholder pricing and availability until real data is confirmed.
export const RENTAL_PACKAGES: readonly RentalPackage[] = [
  {
    name: "Classic",
    tagline: "Everything you need",
    price: 99,
    features: ["Jacket and trousers", "Dress shirt", "Tie or bow tie"],
  },
  {
    name: "Premium",
    tagline: "Complete the look",
    price: 149,
    features: ["Jacket and trousers", "Shirt and vest", "Tie, cufflinks, pocket square", "Shoes"],
    featured: true,
  },
  {
    name: "Luxury",
    tagline: "Finest fabrics",
    price: 199,
    features: ["Luxury fabric jacket", "Shirt, vest, accessories", "Shoes and belt", "Priority fitting"],
  },
];

export const RENTAL_DATES: readonly RentalDate[] = [
  { weekday: "Fri", day: 5, available: true },
  { weekday: "Sat", day: 6, available: true },
  { weekday: "Fri", day: 12, available: true },
  { weekday: "Sat", day: 13, available: false },
  { weekday: "Fri", day: 19, available: true },
  { weekday: "Sat", day: 20, available: true },
  { weekday: "Fri", day: 26, available: true },
  { weekday: "Sat", day: 27, available: true },
];

/** The suit is picked up this many days before the event and returned this many days after. */
export const RENTAL_PICKUP_DAYS_BEFORE = 2;
export const RENTAL_RETURN_DAYS_AFTER = 2;
