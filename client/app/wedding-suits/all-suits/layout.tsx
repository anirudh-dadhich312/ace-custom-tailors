import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wedding Suits Collection",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
