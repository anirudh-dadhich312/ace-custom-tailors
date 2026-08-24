import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// Homepage "Shop by Category" strip: heading present, and EVERY tile deep-links
// into /shop pre-filtered by its category.
test("homepage category strip has heading and all tiles link to /shop", async ({
  page,
}) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  const heading = page.getByRole("heading", { name: /shop by category/i });
  await expect(heading).toBeVisible();
  const section = page.locator("section", { has: heading });

  // Every tile points at /shop?category=... (unified shop, no women-hub links).
  for (const group of [
    "Suits",
    "Shirts",
    "Skirts",
    "Pants",
    "Shoes",
    "Watches",
    "Tuxedos",
    "Dresses",
  ]) {
    await expect(
      section.locator(`a[href="/shop?category=${group}"]`).first(),
    ).toBeVisible();
  }
  // Jeans is gone from the strip.
  await expect(section.getByText("Jeans", { exact: true })).toHaveCount(0);
});

// A GROUP deep-link (?category=Shirts) must match every shirt product-type, and
// the URL must stay in sync when the user clicks a different category chip.
test("shop group filter + URL sync", async ({ page }) => {
  await page.route("**/api/products**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: [
          mkProduct(1, "white-oxford-shirt", "White Oxford Shirt", "oxford-shirts"),
          mkProduct(2, "navy-business-shirt", "Navy Business Shirt", "business-shirts"),
          mkProduct(3, "classic-oxford-shoes", "Classic Oxford Shoes", "Shoes"),
          mkProduct(4, "modern-burgundy-suit", "Modern Burgundy Suit", "Formal Suit"),
        ],
        meta: {},
      }),
    });
  });

  await page.goto("/shop?category=Shirts", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  // Both shirt sub-types show; the shoe and suit do not.
  await expect(page.getByText("White Oxford Shirt")).toBeVisible();
  await expect(page.getByText("Navy Business Shirt")).toBeVisible();
  await expect(page.getByText("Classic Oxford Shoes")).toHaveCount(0);
  await expect(page.getByText("Modern Burgundy Suit")).toHaveCount(0);

  // Click a specific category chip → the URL updates to match.
  await page.getByRole("button", { name: /oxford-shirts/i }).first().click();
  await page.waitForTimeout(300);
  await expect(page).toHaveURL(/[?&]category=oxford-shirts/);
});

function mkProduct(id: number, slug: string, name: string, productType: string) {
  return {
    id,
    attributes: {
      slug,
      name,
      productType,
      price: 199,
      salePrice: 159,
      images: { data: [] },
    },
  };
}
