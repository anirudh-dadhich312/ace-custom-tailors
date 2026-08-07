import { test, expect } from '@playwright/test'

// The /wedding-suits "Browse Weddings by Type" tiles must be real links to the
// pre-filtered browse view (not dead images / generic categories).
test('wedding landing category tiles link to the filtered browse view', async ({
  page,
}) => {
  await page.goto('/wedding-suits', { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor()

  await expect(
    page.getByRole('heading', { name: /browse weddings by type/i }),
  ).toBeVisible()

  // Every tile is a link to /wedding-suits/all-suits?type=<WeddingType>.
  const typeLinks = page.locator(
    'a[href*="/wedding-suits/all-suits?type="]',
  )
  await expect(typeLinks.first()).toBeVisible()
  const hrefs = await typeLinks.evaluateAll((els) =>
    els.map((e) => (e as HTMLAnchorElement).getAttribute('href') || ''),
  )
  // Covers all four wedding types.
  const joined = hrefs.join(' ')
  for (const t of ['Formal', 'Destination', 'Informal', 'Traditional']) {
    expect(joined).toContain(`type=${t}`)
  }
})

// Deep-linking with ?type= pre-selects that wedding-type filter on the browse
// page (the tile → filtered result flow works).
test('wedding browse view pre-selects the type from ?type=', async ({ page }) => {
  await page.goto('/wedding-suits/all-suits?type=Formal', {
    waitUntil: 'domcontentloaded',
  })
  await page.locator('footer').first().waitFor()

  // The "Formal" wedding-type pill is active.
  await expect(
    page.getByRole('button', { name: /^Formal$/ }),
  ).toHaveAttribute('aria-pressed', 'true')
})

// Clicking a tile navigates to the filtered browse view end to end.
test('clicking a wedding tile lands on the filtered browse view', async ({
  page,
}) => {
  await page.goto('/wedding-suits', { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor()
  await page
    .locator('a[href="/wedding-suits/all-suits?type=Destination"]')
    .first()
    .click()
  await expect(page).toHaveURL(/\/wedding-suits\/all-suits\?type=Destination/)
  await expect(
    page.getByRole('button', { name: /^Destination$/ }),
  ).toHaveAttribute('aria-pressed', 'true')
})
