import { RentalPackage, PageConfig } from "@/types/rental";

export const rentalCategories = [
  {
    id: 1,
    title: "Classic Black Tuxedos",
    image: "/images/rental-suit/classic-black.png",
  },
  {
    id: 2,
    title: "White Dinner Jackets",
    image: "/images/rental-suit/white-dinner.png",
  },
  {
    id: 3,
    title: "Navy Formal Suits",
    image: "/images/rental-suit/navy-formal.png",
  },
  {
    id: 4,
    title: "Wedding Party Rentals",
    image: "/images/rental-suit/wedding-party.png",
  },
  {
    id: 5,
    title: "Burgundy Tuxedos",
    image: "/images/rental-suit/burgundy.png",
  },
];



export const featuredRentals = [
  {
    id: 1,
    title: "Black Peak Lapel Tuxedo",
    price: "$129",
    image: "/images/rental-suit/black-peak.png",
  },
  {
    id: 2,
    title: "Navy Wedding Suit",
    price: "$119",
    image: "/images/rental-suit/navy-wedding.png",
  },
  {
    id: 3,
    title: "White Dinner Jacket",
    price: "$139",
    image: "/images/rental-suit/white-dinner.png",
  },
  {
    id: 4,
    title: "Velvet Tuxedo (Jet Black)",
    price: "$159",
    image: "/images/rental-suit/velvet-black.png",
  },
  {
    id: 5,
    title: "Slim Fit Black Suit",
    price: "$109",
    image: "/images/rental-suit/slim-fit.png",
  },
];

export const rentalPackages: RentalPackage[] = [
  {
    title: "CLASSIC PACKAGE",
    description: "Timeless style for any formal occasion.",
    image: "/images/rental-suit/classic.png",
    price: "$99",
    featured: false,
    features: ["Jacket", "Pants", "Standard Fitting"],
  },
  {
    title: "PREMIUM PACKAGE",
    description: "The perfect balance of style and sophistication.",
    image: "/images/rental-suit/premium.png",
    price: "$149",
    featured: true,
    features: [
      "Jacket",
      "Pants",
      "Shoes",
      "Bow Tie / Necktie",
      "Pocket Square",
      "Garment Bag",
    ],
  },
  {
    title: "LUXURY PACKAGE",
    description: "The complete look for your most memorable moments.",
    image: "/images/rental-suit/luxury.png",
    price: "$199",
    featured: false,
    features: [
      "Jacket",
      "Pants",
      "Shoes",
      "Bow Tie / Necktie",
      "Pocket Square",
      "Garment Bag",
    ],
  },
];

export const rentalPageConfig: PageConfig = {
  sectionTitle: "RENTAL PACKAGES",
  sectionSubtitle: "Find the perfect suit for your special occasion",
  ctaText: "Select Package",
  ctaLink: "#rental-enquiry",
  showPrice: true,
  columns: 3,
  showBadge: true,
  titleColor: "#171717",
  accentColor: "#9B8538",
  bgColor: "white",
};