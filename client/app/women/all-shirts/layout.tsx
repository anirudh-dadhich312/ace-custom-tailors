import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Women's Shirts",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
