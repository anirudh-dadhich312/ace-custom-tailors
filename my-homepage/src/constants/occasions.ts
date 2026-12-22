import type { Occasion } from "@/types";

export const OCCASIONS: readonly Occasion[] = [
  {
    title: "Wedding",
    description: "Custom wedding suits, tuxedos, shirts, and trousers tailored to make your special day unforgettable.",
    href: "/#wedding",
    image: { src: "/images/occasions/wedding.jpg", alt: "Groom in a beige pinstripe suit holding a bouquet, with the bride behind him" },
  },
  {
    title: "Business",
    description: "Refined business suits, formal shirts, trousers, and tailored separates for a polished professional look.",
    href: "/#business",
    image: { src: "/images/occasions/business.png", alt: "Man in a charcoal business suit and navy tie adjusting his jacket button" },
  },
  {
    title: "Black Tie",
    description: "Elegant tuxedos, dinner jackets, formal shirts, and sophisticated accessories for distinguished occasions.",
    href: "/#black-tie",
    image: { src: "/images/occasions/black-tie.png", alt: "Man in a black tuxedo and bow tie adjusting his cuff" },
  },
  {
    title: "Everyday",
    description: "Versatile shirts, trousers, chinos, and smart casual essentials crafted for effortless everyday style.",
    href: "/#everyday",
    image: { src: "/images/occasions/everyday.png", alt: "Man in a white shirt and navy trousers walking past stone columns" },
  },
];
