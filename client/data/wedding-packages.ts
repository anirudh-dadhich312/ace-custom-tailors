import { RentalPackage, PageConfig } from "@/types/rental";
export const rentalCategories = [
  {
    id: 1,
    title: "Classic Black Tie Wedding",
    image: "/images/wedding-packages/wedding-gallery-1.png",
  },
  {
    id: 2,
    title: "Modern Navy Wedding",
    image: "/images/wedding-packages/wedding-gallery-2.png",
  },
  {
    id: 3,
    title: "White Tie Luxury Wedding",
    image: "/images/wedding-packages/wedding-gallery-3.png",
  },
  {
    id: 4,
    title: "Garden Wedding",
    image: "/images/wedding-packages/wedding-gallery-4.png",
  },
  {
    id: 5,
    title: "Royal Formal Wedding",
    image: "/images/wedding-packages/wedding-gallery-5.png",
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
    title: "Silver Package",
    description: "Perfect for intimate wedding celebrations.",
    image: "/images/wedding-packages/wedding-package-1.png",
    price: "$99",
    featured: false,
    features: ["Jacket", "Pants", "Standard Fitting"],
  },
  {
    title: "PREMIUM PACKAGE",
    description: "The perfect balance of style and sophistication.",
    image: "/images/wedding-packages/wedding-package-2.png",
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
    image: "/images/wedding-packages/wedding-package-3.png",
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
  sectionTitle: "Wedding Packages",
  sectionSubtitle: "Find the perfect suit for your special occasion",
  ctaText: "Select Package",
  ctaLink: "/book-appointment?service=Wedding Suits",
  showPrice: true,
  columns: 3,
  showBadge: true,
  titleColor: "#171717",
  accentColor: "#9B8538",
  bgColor: "white",
};