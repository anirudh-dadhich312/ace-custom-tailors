import type { MetadataRoute } from "next";

const BASE = "https://www.acecustomtailors.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Don't index transactional / account pages.
      disallow: ["/checkout", "/shop/order-confirmed", "/api/"],
    },
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
