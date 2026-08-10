import { test, expect } from "@playwright/test";

// SEO audit fixes: titles/descriptions in the server-rendered HTML, the new
// /search H1, and the champagne-wedding-suit "xyz" placeholder correction.

test("static page titles + descriptions are in the SSR HTML", async ({
  request,
}) => {
  const cases: Array<{ path: string; title: string; descStartsWith: string }> = [
    {
      path: "/shop",
      title: "Shop Custom Suits, Shirts and Dresses | Ace Custom Tailors",
      descStartsWith: "Shop custom suits, tuxedos",
    },
    {
      path: "/about",
      title: "About Our Louisville KY Tailoring Shop | Ace Custom Tailors",
      descStartsWith: "Ace Custom Tailors has been cutting",
    },
    {
      path: "/build-your-suit",
      title: "Build Your Own Custom Suit Online | Ace Custom Tailors",
      descStartsWith: "Build your own custom suit online",
    },
    {
      path: "/search",
      title: "Search Custom Tailoring Products | Ace Custom Tailors",
      descStartsWith: "Search the full Ace Custom Tailors range",
    },
  ];

  for (const c of cases) {
    const html = await (await request.get(c.path)).text();
    // Exact title — no doubled "| Ace Custom Tailors" suffix.
    expect(html, c.path).toContain(`<title>${c.title}</title>`);
    expect(html, c.path).toContain(
      `<meta name="description" content="${c.descStartsWith}`,
    );
    // Generic fallback title must not leak onto a page with a specific title.
    expect(html).not.toContain("<title>Ace Custom Tailors | Louisville KY</title>");
  }
});

test("/search has a server-rendered H1 'Search'", async ({ request }) => {
  const html = await (await request.get("/search")).text();
  expect(html).toMatch(/<h1[^>]*>\s*Search\s*<\/h1>/);
});

test("champagne-wedding-suit: correct title/H1, no 'xyz' placeholder", async ({
  request,
}) => {
  const html = await (await request.get("/shop/champagne-wedding-suit")).text();
  expect(html).toContain(
    "<title>Custom Champagne Wedding Suit Online | Ace Custom Tailors</title>",
  );
  expect(html).toMatch(/<h1[^>]*>\s*Champagne Wedding Suit\s*<\/h1>/);
  expect(html).not.toContain("xyz");
});

test("product SEO override drives title + description", async ({ request }) => {
  const html = await (await request.get("/shop/linen-summer-suit")).text();
  expect(html).toContain(
    "<title>Linen Summer Suit in Louisville | Ace Custom Tailors</title>",
  );
  expect(html).toContain(
    '<meta name="description" content="Every Linen Summer Suit from Ace Custom Tailors',
  );
});
