import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tuxedo Rentals",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
