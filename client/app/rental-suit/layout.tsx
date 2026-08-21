import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Tuxedo Rentals in Louisville KY | Ace Custom Tailors" },
  description:
    "Tuxedo rentals in Louisville KY for weddings, proms and black tie events, fitted in store by our tailors so the rental sits as well as a made to measure one.",
  alternates: { canonical: "https://ace-custom-tailors.vercel.app/rental-suit" },
  openGraph: {
    title: "Tuxedo Rentals in Louisville KY | Ace Custom Tailors",
    description:
      "Tuxedo rentals in Louisville KY for weddings, proms and black tie events, fitted in store by our tailors so the rental sits as well as a made to measure one.",
    url: "https://ace-custom-tailors.vercel.app/rental-suit",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
