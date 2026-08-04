import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Women's Dresses",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
