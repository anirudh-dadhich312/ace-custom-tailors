import { test, expect } from '@playwright/test'

// Guards against content drift the browser can see. These are the canonical
// business details; they must be consistent everywhere they appear.
const CANON_EMAIL = 'acecustomtailors@yahoo.com'
const CANON_PHONE_DISPLAY = '+1 (502) 432-4366'
const OLD_EMAIL = 'contact@acecustomtailors.com'

test('footer shows the canonical email + phone', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const footer = page.locator('footer').first()
  await footer.waitFor()
  const text = await footer.innerText()
  expect(text).toContain(CANON_EMAIL)
  expect(text).toContain(CANON_PHONE_DISPLAY)
  expect(text).not.toContain(OLD_EMAIL)
})

test('contact page shows the canonical email + phone', async ({ page }) => {
  await page.goto('/contact', { waitUntil: 'domcontentloaded' })
  const body = await page.locator('body').innerText()
  expect(body).toContain(CANON_EMAIL)
  expect(body).toContain(CANON_PHONE_DISPLAY)
  expect(body).not.toContain(OLD_EMAIL)
})

test('no page leaks the stale contact email', async ({ page }) => {
  for (const route of ['/', '/contact', '/book-appointment', '/about']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await page.locator('footer').first().waitFor()
    const body = await page.locator('body').innerText()
    expect(body, `stale email on ${route}`).not.toContain(OLD_EMAIL)
  }
})

test('order confirmation never shows a fabricated placeholder order', async ({
  page,
}) => {
  // Direct visit (no snapshot): must not show the old hardcoded persona/date.
  await page.goto('/shop/order-confirmed?order=ACE-TEST123', {
    waitUntil: 'domcontentloaded',
  })
  // The order number renders client-side from the query param (Suspense) —
  // wait for it to appear rather than reading the body too early.
  await expect(page.getByText('ACE-TEST123')).toBeVisible({ timeout: 8000 })
  const body = await page.locator('body').innerText()
  expect(body).not.toContain('karthi@email.com')
  expect(body).not.toContain('ACE1979876') // old hardcoded order number
})
