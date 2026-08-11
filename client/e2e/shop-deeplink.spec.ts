import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// The wedding page must offer a deep-link into the full /shop catalog carrying
// the current selection — so a shopper is never stranded on the curated set.
test("wedding page links to /shop pre-filtered", async ({ page }) => {
  await page.goto("/wedding-suits/all-suits", {
    waitUntil: "domcontentloaded",
  });
  await waitHydrated(page);

  const cta = page.getByRole("link", { name: /see all .*in shop/i });
  await expect(cta).toBeVisible();
  const href = await cta.getAttribute("href");
  expect(href).toContain("/shop?");
  expect(href).toContain("category=Wedding");
});

// A ?color= deep-link must actually select the matching swatch (the colour
// names map to the catalog's hex values). Regression: Beige (#f5f2ea) wasn't
// selected. We stub the products API with a beige product so the assertion is
// deterministic and doesn't depend on the live (cold-starting) backend.
test("shop deep-link selects the colour swatch", async ({ page }) => {
  await page.route("**/api/products**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: [
          {
            id: 1,
            attributes: {
              slug: "beige-wedding-tuxedo",
              name: "Beige Wedding Tuxedo",
              productType: "Wedding Suit",
              price: 499,
              salePrice: 379,
              colors: ["#f5f2ea", "#111111"],
              sizes: ["40", "42"],
              images: { data: [] },
            },
          },
        ],
        meta: {},
      }),
    });
  });

  await page.goto("/shop?color=Beige", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  // The Beige swatch is present and in the selected (ring) state from the link.
  const beige = page.locator('button[aria-label="Beige"]').first();
  await expect(beige).toBeVisible();
  await expect(beige).toHaveClass(/ring-2/);
});

// A ?q= that matches nothing must land on the friendly empty state (with a
// consultation CTA), not a blank grid.
test("shop shows empty state + consultation CTA on no matches", async ({
  page,
}) => {
  await page.goto("/shop?q=zzzznomatchexpected", {
    waitUntil: "domcontentloaded",
  });
  await waitHydrated(page);

  await expect(page.getByText(/no suits match your filters/i)).toBeVisible();
  const book = page.getByRole("link", { name: /book a consultation/i });
  await expect(book).toBeVisible();
  await expect(book).toHaveAttribute("href", "/book-appointment");

  // Clearing filters restores the grid.
  await page.getByRole("button", { name: /clear all filters/i }).click();
  await expect(
    page.getByText(/no suits match your filters/i),
  ).toBeHidden();
});
