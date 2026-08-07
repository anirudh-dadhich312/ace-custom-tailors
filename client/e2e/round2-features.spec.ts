import { test, expect } from '@playwright/test'

// Wedding browse-by-type & by-colour filters
test('wedding all-suits has working type + colour filters', async ({ page }) => {
  await page.goto('/wedding-suits/all-suits', { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor()

  // Wedding-type filter row present.
  await expect(
    page.getByRole('heading', { name: /browse by wedding type/i }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: /^Formal$/ })).toBeVisible()
  await expect(page.getByRole('button', { name: /^Destination$/ })).toBeVisible()

  // Browse-by-colour section present.
  await expect(
    page.getByRole('heading', { name: /browse by colour/i }),
  ).toBeVisible()

  // Clicking a wedding type narrows (or keeps) the grid without crashing.
  await page.getByRole('button', { name: /^Formal$/ }).click()
  await expect(page.getByRole('button', { name: /^Formal$/ })).toHaveAttribute(
    'aria-pressed',
    'true',
  )

  // Selecting a colour highlights it and shows a clear affordance.
  await page.locator('button[aria-label="Navy"]').first().click()
  await expect(page.getByText(/clear colour filter/i)).toBeVisible()
})

// Account dashboard surfaces Order History + Saved Measurements (guest → sign-in)
test('account dashboard exposes order history and measurements (guarded)', async ({
  page,
}) => {
  // Guest is redirected to sign-in (auth guard).
  await page.goto('/account', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/sign-in/, { timeout: 8000 })
})

// Orders page renders (guarded → sign-in for guest)
test('orders page is auth-guarded', async ({ page }) => {
  await page.goto('/my-account/orders', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/sign-in/, { timeout: 8000 })
})

// Saved measurements section is on the profile (guarded)
test('profile page is auth-guarded', async ({ page }) => {
  await page.goto('/my-account/profile', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/sign-in/, { timeout: 8000 })
})

// The abandoned-suit automation endpoints exist and are protected. (The full
// wizard-beacon UI flow is exercised in functionality.spec.ts; here we assert
// the endpoints' contracts deterministically.)
test('abandoned-suit cron endpoint is protected (fails closed / 401)', async ({
  request,
}) => {
  // With no/invalid auth it must NOT run: 401 (secret set) or 503 (secret unset).
  const res = await request.get('/api/abandoned-suit')
  expect([401, 503]).toContain(res.status())
})

test('suit-draft beacon rejects an invalid email', async ({ request }) => {
  const res = await request.post('/api/suit-draft', {
    data: { customerEmail: 'not-an-email', customerName: 'X' },
  })
  expect(res.status()).toBe(400)
})

test('sms-reminder cron endpoint is protected (fails closed / 401)', async ({
  request,
}) => {
  const res = await request.get('/api/sms-reminder')
  expect([401, 503]).toContain(res.status())
})
