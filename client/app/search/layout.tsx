import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Search Custom Tailoring Products | Ace Custom Tailors" },
  description:
    "Search the full Ace Custom Tailors range of made to measure suits, tuxedos, shirts, dresses and skirts, then book a fitting at our Louisville KY studio.",
  alternates: { canonical: "https://ace-custom-tailors.vercel.app/search" },
  openGraph: {
    title: "Search Custom Tailoring Products | Ace Custom Tailors",
    description:
      "Search the full Ace Custom Tailors range of made to measure suits, tuxedos, shirts, dresses and skirts, then book a fitting at our Louisville KY studio.",
    url: "https://ace-custom-tailors.vercel.app/search",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
