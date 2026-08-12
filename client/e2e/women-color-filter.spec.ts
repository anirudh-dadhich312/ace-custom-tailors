import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(800);
}

// The "Browse by Colour" filter on the women pages was decorative (swatches did
// nothing). Each page should now filter its product grid by the chosen colour.
const PAGES = [
  { path: "/women/all-shirts", color: "Black" },
  { path: "/women/all-pants", color: "Navy" },
  { path: "/women/all-skirts", color: "Black" },
  { path: "/women/all-dresses", color: "Navy" },
  { path: "/women/all-tuxedos", color: "Black" },
];

for (const { path, color } of PAGES) {
  test(`colour filter narrows results on ${path}`, async ({ page }) => {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await waitHydrated(page);

    // "Showing N ..." count before filtering.
    const showing = page.getByText(/^Showing\s+\d+/i).first();
    await expect(showing).toBeVisible();
    const before = Number((await showing.innerText()).match(/\d+/)?.[0] ?? "0");
    expect(before).toBeGreaterThan(0);

    // Click a colour swatch (BrowseByColor renders each as a button with the
    // colour name as its aria-label / title).
    const swatch = page.locator(`button[aria-label="${color}"]`).first();
    await expect(swatch).toBeVisible();
    await swatch.click();
    await page.waitForTimeout(300);

    // The count should drop (a colour is a strict subset of all products).
    const after = Number((await showing.innerText()).match(/\d+/)?.[0] ?? "0");
    expect(after).toBeGreaterThan(0);
    expect(after).toBeLessThan(before);
  });
}
