import type { Product } from "@/types";

export const BEST_SELLERS: readonly Product[] = [
  {
    id: "navy-two-piece-suit",
    category: "Suits",
    name: "Navy Two-Piece Suit",
    badge: { label: "Best seller", tone: "bestSeller" },
    price: [{ text: "$449.00" }],
    image: { src: "/images/products/navy-two-piece-suit.png", alt: "Man in a navy two-piece suit with a grey tie", position: "50% 20%" },
  },
  {
    id: "charcoal-wool-suit",
    category: "Suits",
    name: "Charcoal Wool Suit",
    badge: { label: "Sale", tone: "sale" },
    price: [
      { text: "$349.00", sale: true },
      { text: "$449.00", sale: true },
    ],
    image: { src: "/images/products/charcoal-wool-suit.png", alt: "Man in a grey wool suit with a paisley tie", position: "50% 20%" },
  },
  {
    id: "black-notch-lapel-tuxedo",
    category: "Tuxedos",
    name: "Black Notch Lapel Tuxedo",
    badge: { label: "New", tone: "new" },
    price: [{ text: "$529.00" }],
    image: { src: "/images/products/black-notch-lapel-tuxedo.png", alt: "Man in a black tuxedo with a bow tie on a yacht", position: "50% 20%" },
  },
  {
    id: "grey-slim-fit-suit",
    category: "Suits",
    name: "Grey Slim Fit Suit",
    badge: { label: "Best seller", tone: "bestSeller" },
    price: [{ text: "$419.00" }],
    image: { src: "/images/products/grey-slim-fit-suit.png", alt: "Man in a grey slim fit three-piece suit", position: "50% 20%" },
  },
  {
    id: "midnight-shawl-tuxedo",
    category: "Tuxedos",
    name: "Midnight Shawl Tuxedo",
    badge: { label: "Rental", tone: "rental" },
    price: [{ text: "From $99" }, { text: "Buy $549" }],
    image: { src: "/images/products/midnight-shawl-tuxedo.png", alt: "Man in a black tuxedo and bow tie standing on a lawn", position: "52% 50%" },
  },
];
