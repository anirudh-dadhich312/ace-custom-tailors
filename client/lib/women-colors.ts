// Shared colour helpers for the women's collection pages (shirts / pants /
// skirts / dresses / tuxedos). Their product data carries no `color` field and
// live rows from getCollectionByCategory don't either, so the colour swatches
// were purely decorative. Here we derive a base colour from the product's
// slug/title/name and build the swatch list from the colours actually present,
// so the "Browse by Colour" filter works and never shows a dead swatch.

export interface WomenColor {
  id: number;
  name: string;
  color: string;
}

// Canonical base colours (name -> hex) that appear in these catalogs. Order
// matters: more specific tokens (e.g. "royal blue", "midnight") are checked
// before generic ones ("blue"), and multi-word tokens before single words.
const COLOR_TOKENS: Array<{ name: string; hex: string; match: string[] }> = [
  { name: "Black", hex: "#1F1F1F", match: ["black", "charcoal", "midnight-black"] },
  { name: "Navy", hex: "#1E2543", match: ["navy", "midnight-blue", "midnight"] },
  { name: "Royal Blue", hex: "#1F3FB0", match: ["royal-blue", "royal", "sky-blue", "sky", "blue"] },
  { name: "Grey", hex: "#9C9CA1", match: ["grey", "gray", "steel"] },
  { name: "White", hex: "#F5F5F5", match: ["white"] },
  { name: "Ivory", hex: "#F3F1EE", match: ["ivory", "cream", "champagne"] },
  { name: "Beige", hex: "#D7BC98", match: ["beige", "camel", "tan"] },
  { name: "Brown", hex: "#6B4A2B", match: ["brown"] },
  { name: "Olive", hex: "#5C7530", match: ["olive", "green", "emerald"] },
  { name: "Burgundy", hex: "#5C2A34", match: ["burgundy", "wine", "maroon"] },
  { name: "Pink", hex: "#E9B7CB", match: ["pink", "blush"] },
];

// Derive a base colour NAME from a product (checks slug, then title/name).
export function colorNameFor(product: {
  slug?: string;
  title?: string;
  name?: string;
}): string | null {
  const hay = `${product.slug ?? ""} ${product.title ?? ""} ${product.name ?? ""}`
    .toLowerCase()
    .replace(/\s+/g, "-");
  for (const token of COLOR_TOKENS) {
    if (token.match.some((m) => hay.includes(m))) return token.name;
  }
  return null;
}

// Attach a derived `color` to each product so the page can filter on it.
export function withColors<T extends { slug?: string; title?: string; name?: string }>(
  products: T[],
): Array<T & { color: string | null }> {
  return products.map((p) => ({ ...p, color: colorNameFor(p) }));
}

// Build the swatch list from the colours actually present in a product set —
// so every swatch filters to at least one product (no dead swatches), in the
// canonical palette order.
export function swatchesFor(products: Array<{ slug?: string; title?: string; name?: string }>): WomenColor[] {
  const present = new Set<string>();
  for (const p of products) {
    const c = colorNameFor(p);
    if (c) present.add(c);
  }
  return COLOR_TOKENS.filter((t) => present.has(t.name)).map((t, i) => ({
    id: i + 1,
    name: t.name,
    color: t.hex,
  }));
}
