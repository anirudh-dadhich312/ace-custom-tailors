import type { MetadataRoute } from "next";
import { getShopProducts } from "@/lib/strapi";

const BASE = "https://ace-custom-tailors.vercel.app";

// Static routes that exist in the app today.
const STATIC_ROUTES = [
  "",
  "/shop",
  "/search",
  "/custom-made-suits",
  "/wedding-suits",
  "/made-to-measure",
  "/alterations",
  "/women/custom-suits",
  "/women/alterations",
  "/build-your-suit",
  "/book-appointment",
  "/rental-suit",
  "/wedding-packages",
  "/about",
  "/contact",
  "/locations",
  "/checkout",
  "/cart",
  "/wishlist",
  "/sign-in",
  "/sign-up",
  "/terms",
  "/privacy-policy",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE}${route}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));

  // Live product detail pages from Strapi (best-effort — never fail the build).
  let productEntries: MetadataRoute.Sitemap = [];
  try {
    const products = await getShopProducts();
    productEntries = products.map((p) => ({
      url: `${BASE}/shop/${p.slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch {
    productEntries = [];
  }

  return [...staticEntries, ...productEntries];
}
