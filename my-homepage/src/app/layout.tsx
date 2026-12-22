import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, Roboto } from "next/font/google";
import { AnnouncementBar, Footer, Header } from "@/components/layout";
import { SITE } from "@/constants";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const roboto = Roboto({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-roboto", display: "swap" });

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${cormorant.variable} ${roboto.variable}`}>
      <body className="font-sans">
        <AnnouncementBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
