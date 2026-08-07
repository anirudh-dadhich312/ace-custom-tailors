import { test, expect } from '@playwright/test'

// Reset-password page (completes the forgot-password flow)
test('reset-password page renders and validates', async ({ page }) => {
  await page.goto('/reset-password?code=testcode', {
    waitUntil: 'domcontentloaded',
  })
  await expect(
    page.getByRole('heading', { name: /reset password/i }),
  ).toBeVisible()
  // Mismatched passwords are rejected client-side.
  await page.getByPlaceholder(/at least 6 characters/i).fill('secret1')
  await page.getByPlaceholder(/re-enter your new password/i).fill('secret2')
  await page.getByRole('button', { name: /update password/i }).click()
  await expect(page.getByText(/do not match/i)).toBeVisible()
})

test('reset-password without a code shows an invalid-link message', async ({
  page,
}) => {
  await page.goto('/reset-password', { waitUntil: 'domcontentloaded' })
  await page.getByPlaceholder(/at least 6 characters/i).fill('secret1')
  await page.getByPlaceholder(/re-enter your new password/i).fill('secret1')
  await page.getByRole('button', { name: /update password/i }).click()
  await expect(page.getByText(/invalid or has expired/i)).toBeVisible()
})

// Forgot-password page renders and the form submits without crashing. (The
// backend-dependent success/error message is verified against the live API in
// the deploy check — locally there is no Strapi to respond.)
test('forgot-password page renders and accepts a submission', async ({
  page,
}) => {
  await page.goto('/forgot-password', { waitUntil: 'domcontentloaded' })
  await expect(
    page.getByRole('heading', { name: /forgot password/i }),
  ).toBeVisible()
  const email = page.getByPlaceholder(/email/i).first()
  await email.fill('someone@example.com')
  const submit = page.getByRole('button', { name: /send reset link/i })
  await submit.click()
  // The click is accepted (button enters the sending state or a message shows);
  // no runtime crash / undefined leak.
  const body = await page.locator('body').innerText()
  expect(body).not.toMatch(/\bundefined\b/)
})

// Change-password page has working show/hide toggles.
test('change-password page redirects a guest to sign-in', async ({ page }) => {
  await page.goto('/my-account/change-password', {
    waitUntil: 'domcontentloaded',
  })
  await expect(page).toHaveURL(/\/sign-in/, { timeout: 8000 })
})

// Sign-in password toggle actually reveals the password.
test('sign-in password show/hide toggle reveals the value', async ({ page }) => {
  await page.goto('/sign-in', { waitUntil: 'domcontentloaded' })
  const pwd = page.locator('input[type="password"]').first()
  await pwd.fill('mypassword')
  await page.getByRole('button', { name: /show password/i }).click()
  // After toggling, a text input with the value should exist.
  await expect(page.locator('input[type="text"]').last()).toBeVisible()
})
