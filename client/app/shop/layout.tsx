import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Shop Custom Suits, Shirts and Dresses | Ace Custom Tailors" },
  description:
    "Shop custom suits, tuxedos, shirts, dresses, skirts and trousers from Ace Custom Tailors, each piece cut to your measurements at our Louisville KY studio.",
  alternates: { canonical: "https://www.acecustomtailors.com/shop" },
  openGraph: {
    title: "Shop Custom Suits, Shirts and Dresses | Ace Custom Tailors",
    description:
      "Shop custom suits, tuxedos, shirts, dresses, skirts and trousers from Ace Custom Tailors, each piece cut to your measurements at our Louisville KY studio.",
    url: "https://www.acecustomtailors.com/shop",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
