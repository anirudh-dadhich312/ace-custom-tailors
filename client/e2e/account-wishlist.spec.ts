import { test, expect } from '@playwright/test'

// The account wishlist keeps the user inside the account UI (sidebar visible),
// instead of bouncing to the standalone /wishlist page.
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
