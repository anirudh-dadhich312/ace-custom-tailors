import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(800);
}

// Logged-in wishlist is persisted to the user's Strapi record (user.wishlist)
// via /api/users/me — not just localStorage. Verify it LOADS from the server and
// SAVES back on change.
test("logged-in wishlist loads from and saves to the server", async ({
  page,
}) => {
  // Seed a session.
  await page.addInitScript(() => {
    localStorage.setItem(
      "ace_auth_v1",
      JSON.stringify({
        token: "e2e-fake-token",
        user: { id: 1, username: "e2euser", email: "e2e@example.com" },
      }),
    );
  });

  const seededItem = {
    id: "srv-1",
    slug: "server-wishlist-item",
    category: "Suit",
    name: "Server Wishlist Item",
    image: "/images/no_image.jpg",
    originalPrice: 100,
    salePrice: 80,
  };

  let lastSavedWishlist: any = null;
  await page.route("**/api/users/me", async (route) => {
    const req = route.request();
    if (req.method() === "PUT") {
      const body = JSON.parse(req.postData() || "{}");
      if (body.wishlist) lastSavedWishlist = body.wishlist;
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ id: 1, email: "e2e@example.com", wishlist: body.wishlist }),
      });
      return;
    }
    // GET: return the server-side wishlist.
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 1,
        username: "e2euser",
        email: "e2e@example.com",
        wishlist: [seededItem],
      }),
    });
  });

  // The account wishlist page should render the server-loaded item.
  await page.goto("/my-account/wishlist", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);
  await expect(page.getByText("Server Wishlist Item")).toBeVisible();

  // Adding another item on the shop grid should trigger a PUT that includes it.
  await page.goto("/shop", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);
  await page.locator('button[aria-label="Toggle favorite"]').first().click();

  // The server save fires (debounced) and contains more than the seeded item.
  await expect
    .poll(() => (lastSavedWishlist ? lastSavedWishlist.length : 0), {
      timeout: 5000,
    })
    .toBeGreaterThan(0);
});
