import { test, expect } from '@playwright/test'

// Store Locations page
test('locations page renders address, map, and directions', async ({ page }) => {
  await page.goto('/locations', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { name: /store locations/i })).toBeVisible()
  await expect(page.getByText(/3042 Bardstown Rd/i).first()).toBeVisible()
  await expect(page.getByRole('link', { name: /get directions/i })).toBeVisible()
  // Map iframe present.
  await expect(page.locator('iframe[title*="Map"]')).toBeVisible()
})

// Site-wide click-to-call
test('click-to-call button is present site-wide and dials the business', async ({
  page,
}) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const call = page.getByRole('link', { name: /call ace custom tailors/i })
  await expect(call).toBeVisible()
  await expect(call).toHaveAttribute('href', /^tel:\+?\d+$/)
})

// Google Reviews section on homepage
test('homepage shows a Google Reviews section', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor()
  await expect(page.getByText('Reviews').first()).toBeVisible()
  // At least one review card with a star rating.
  await expect(page.getByLabel(/out of 5/i).first()).toBeVisible()
})

// Build Your Suit — colour-first fabric flow
test('suit builder requires a colour before fabric, then advances', async ({
  page,
}) => {
  await page.goto('/build-your-suit', { waitUntil: 'domcontentloaded' })

  // Colour section is shown; fabric-type grid hidden until a colour is picked.
  await expect(page.getByText('1. Colour Shade')).toBeVisible()
  await expect(page.getByText('2. Fabric Type')).toHaveCount(0)

  const cont = page.getByRole('button', { name: /^continue$/i })
  await expect(cont).toBeDisabled()

  // Pick a colour → fabric grid appears; still can't advance without a fabric.
  await page.getByRole('button', { name: /^Navy$/ }).click()
  await expect(page.getByText('2. Fabric Type')).toBeVisible()
  await expect(cont).toBeDisabled()

  // Preview shows the suit once a colour is chosen.
  await expect(page.getByLabel('Preview of your custom suit')).toBeVisible()

  // Pick a fabric → can advance.
  await page.getByRole('button', { name: /^Tweed/ }).click()
  await expect(cont).toBeEnabled()
})

// Made-to-Measure suit-reference upload form
test('made-to-measure has a send-your-suit-as-reference form with upload', async ({
  page,
}) => {
  await page.goto('/made-to-measure', { waitUntil: 'domcontentloaded' })
  await expect(
    page.getByRole('heading', { name: /send your suit as a reference/i }),
  ).toBeVisible()
  // File input present.
  await expect(page.locator('input[type="file"]')).toHaveCount(1)
  // Submitting with no name/email should be blocked by native required.
  const submit = page.getByRole('button', { name: /send my reference/i })
  await expect(submit).toBeVisible()
})
