import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Accessories",
};

export default function Layout() {
  notFound();
}
