import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// Checkout order summary must have working quantity + remove controls for a
// real cart (previously it was a read-only summary).
test("checkout order summary has quantity stepper and remove", async ({
  page,
}) => {
  // Add a product to the cart from the shop grid.
  await page.goto("/shop", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);
  await page.locator('button[aria-label="Add to cart"]').first().click();
  await page.waitForTimeout(400);

  await page.goto("/checkout", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  // There's a way back to the cart.
  const backToCart = page.getByRole("link", { name: /back to cart/i });
  await expect(backToCart).toBeVisible();
  await expect(backToCart).toHaveAttribute("href", "/cart");

  // Summary shows the item with editable controls.
  await expect(page.getByText("ORDERS SUMMARY")).toBeVisible();
  const inc = page.locator('button[aria-label="Increase quantity"]').first();
  const dec = page.locator('button[aria-label="Decrease quantity"]').first();
  const rem = page.locator('button[aria-label="Remove item"]').first();
  await expect(inc).toBeVisible();
  await expect(dec).toBeVisible();
  await expect(rem).toBeVisible();

  // Increase quantity → the total updates (qty 2 appears).
  await inc.click();
  await expect(page.getByText("2").first()).toBeVisible();

  // Remove the item → empties the cart → empty-cart state shows.
  await rem.click();
  await expect(page.getByText(/your cart is empty/i)).toBeVisible({
    timeout: 5000,
  });
});
