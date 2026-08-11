import { test, expect } from '@playwright/test'

// The account wishlist is auth-guarded (like the other /my-account/* pages), so
// seed a session before visiting. It then keeps the user inside the account UI
// (sidebar visible) instead of bouncing to the standalone /wishlist page.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      'ace_auth_v1',
      JSON.stringify({
        token: 'e2e-fake-token',
        user: { id: 1, username: 'e2euser', email: 'e2e@example.com' },
      }),
    )
  })
  // Stub the profile fetch so the guarded page renders without a live backend.
  await page.route('**/api/users/me', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ id: 1, username: 'e2euser', email: 'e2e@example.com' }),
    }),
  )
})

test('account wishlist renders inside the account UI with the sidebar', async ({
  page,
}) => {
  await page.goto('/my-account/wishlist', { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor()

  // The account sidebar (My Profile / My Orders / Change Password links) is present.
  await expect(page.getByRole('link', { name: /my profile/i })).toBeVisible()
  await expect(page.getByRole('link', { name: /my orders/i })).toBeVisible()
  // The wishlist heading.
  await expect(
    page.getByRole('heading', { name: /my wishlist/i }),
  ).toBeVisible()
})

// The account-sidebar "Wishlist" link points to the in-account wishlist,
// not the standalone /wishlist page.
test('account sidebar Wishlist link stays in the account area', async ({
  page,
}) => {
  await page.goto('/my-account/wishlist', { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor()
  // Scope to the account sidebar (an <aside>), not the global header heart.
  const wishLink = page
    .locator('aside')
    .getByRole('link', { name: /^wishlist$/i })
    .first()
  await expect(wishLink).toHaveAttribute('href', '/my-account/wishlist')
})

// The new guard: a genuine guest is redirected to sign-in.
test('account wishlist redirects a guest to sign-in', async ({ browser }) => {
  // Fresh context with NO seeded session.
  const ctx = await browser.newContext()
  const page = await ctx.newPage()
  await page.goto('/my-account/wishlist', { waitUntil: 'domcontentloaded' })
  await expect(page).toHaveURL(/\/sign-in/, { timeout: 8000 })
  await ctx.close()
})
