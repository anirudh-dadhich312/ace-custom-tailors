import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// Quick-add from the shop grid must produce a complete variant line — including
// a Fit — not an unconfigured product. Previously fit was left blank.
test("quick-add from shop grid sets a Fit on the cart line", async ({
  page,
}) => {
  await page.goto("/shop", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  await page.locator('button[aria-label="Add to cart"]').first().click();
  await page.waitForTimeout(400);

  await page.goto("/cart", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  // The cart line shows a Fit (the detail page's default "Modern Fit").
  await expect(page.getByText(/Fit:\s*Modern Fit/i)).toBeVisible();
});
