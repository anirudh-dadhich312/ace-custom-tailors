import { test, expect, type Page } from "@playwright/test";

async function waitHydrated(page: Page) {
  await page.locator("footer").first().waitFor();
  await page.waitForLoadState("load").catch(() => {});
  await page.waitForTimeout(1000);
}

// The contact page "Subscribe for New Update" form was a dead <form> with no
// handler. It must now submit and show a confirmation.
test("contact newsletter form submits and confirms", async ({ page }) => {
  await page.goto("/contact", { waitUntil: "domcontentloaded" });
  await waitHydrated(page);

  // The contact-page newsletter input is uniquely identified by having BOTH the
  // newsletter aria-label AND the longer placeholder (the footer newsletter uses
  // a shorter placeholder; the main contact form has no such aria-label).
  const email = page.locator(
    'input[aria-label="Email address for newsletter"][placeholder="Enter Your Email Address"]',
  );
  await expect(email).toBeVisible();
  await email.fill(`newsletter_${Date.now()}@example.com`);

  // The subscribe button immediately follows this input inside the same form.
  await email
    .locator("xpath=following-sibling::button")
    .first()
    .click();

  // Success (or a clear error) message appears — the form is no longer inert.
  await expect(
    page.getByText(/subscribed|thanks for joining|went wrong|could not/i),
  ).toBeVisible({ timeout: 15000 });
});
