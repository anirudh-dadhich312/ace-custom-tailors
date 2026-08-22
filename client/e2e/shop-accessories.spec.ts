import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// Homepage "Shop by Category" strip: heading present, and Shoes/Watches tiles
// deep-link into /shop pre-filtered.
test("homepage category strip has heading and correct links", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  const heading = page.getByRole("heading", { name: /shop by category/i });
  await expect(heading).toBeVisible();

  // Scope to the "Shop by Category" section (the header nav also links to
  // /women/all-pants, so match within this section to avoid ambiguity).
  const section = page.locator("section", { has: heading });

  // Pants replaced Jeans; Shoes/Watches deep-link to the filtered shop.
  // (The Accessories banner also links to ?category=Shoes, so use .first() for
  // the tile.)
  await expect(
    section.locator('a[href="/women/all-pants"]').first(),
  ).toBeVisible();
  await expect(
    section.locator('a[href="/shop?category=Shoes"]').first(),
  ).toBeVisible();
  await expect(
    section.locator('a[href="/shop?category=Watches"]').first(),
  ).toBeVisible();
  // Jeans is gone from the strip.
  await expect(section.getByText("Jeans", { exact: true })).toHaveCount(0);
});

// /shop?category=Shoes filters the grid to shoes only. Stub the products API so
// the assertion is deterministic (a shoe + a suit; only the shoe should show).
test("shop filters to Shoes via ?category deep-link", async ({ page }) => {
  await page.route("**/api/products**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: [
          {
            id: 1,
            attributes: {
              slug: "classic-oxford-shoes",
              name: "Classic Oxford Shoes",
              productType: "Shoes",
              price: 199,
              salePrice: 159,
              images: { data: [] },
            },
          },
          {
            id: 2,
            attributes: {
              slug: "modern-burgundy-suit",
              name: "Modern Burgundy Suit",
              productType: "Formal Suit",
              price: 399,
              salePrice: 299,
              images: { data: [] },
            },
          },
        ],
        meta: {},
      }),
    });
  });

  await page.goto("/shop?category=Shoes", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  await expect(page.getByText("Classic Oxford Shoes")).toBeVisible();
  await expect(page.getByText("Modern Burgundy Suit")).toHaveCount(0);
});
