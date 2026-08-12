import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// The profile page mounts 5 sections that each fetch the profile. Without
// deduping they fire ~5 identical GET /api/users/me requests. Assert the
// browser makes at most ONE (concurrent calls collapse into a single request).
test("profile page fetches /users/me only once", async ({ page }) => {
  // Seed a fake session so the profile page renders instead of redirecting.
  await page.addInitScript(() => {
    localStorage.setItem(
      "ace_auth_v1",
      JSON.stringify({
        token: "e2e-fake-token",
        user: { id: 1, username: "e2euser", email: "e2e@example.com" },
      }),
    );
  });

  // Count + stub the profile endpoint so the assertion doesn't depend on the
  // live backend and the fake token doesn't matter.
  let meCalls = 0;
  await page.route("**/api/users/me", async (route) => {
    if (route.request().method() === "GET") meCalls += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        id: 1,
        username: "e2euser",
        email: "e2e@example.com",
        firstName: "E2E",
      }),
    });
  });

  await page.goto("/my-account/profile", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);
  await page.waitForTimeout(1500);

  // Deduped: the five sections share one request (was ~5 before the fix).
  expect(meCalls).toBeLessThanOrEqual(1);
});
