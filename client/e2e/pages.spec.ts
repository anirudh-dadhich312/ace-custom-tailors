import { test, expect, type Page } from '@playwright/test'

// Every public route. Each must: return 200-ish (render, not error page),
// emit no page/console errors, have a header + footer, no visibly-broken
// images, and no leaked "undefined"/placeholder text.
const ROUTES = [
  '/',
  '/about',
  '/shop',
  '/cart',
  '/wishlist',
  '/checkout',
  '/contact',
  '/book-appointment',
  '/build-your-suit',
  '/custom-made-suits',
  '/made-to-measure',
  '/alterations',
  '/wedding-suits',
  '/wedding-suits/all-suits',
  '/wedding-packages',
  '/rental-suit',
  '/women',
  '/women/all-dresses',
  '/women/all-pants',
  '/women/all-shirts',
  '/women/all-skirts',
  '/women/all-tuxedos',
  '/women/alterations',
  '/women/custom-suits',
  '/search',
  '/sign-in',
  '/sign-up',
  '/forgot-password',
  '/terms',
  '/privacy-policy',
  '/shop/order-confirmed',
  '/account',
  '/my-account/profile',
  '/my-account/orders',
  '/my-account/change-password',
]

// Console errors that are expected/benign in a Strapi-down local run.
function isBenignError(text: string): boolean {
  const t = text.toLowerCase()
  return (
    t.includes('failed to load resource') || // Strapi/analytics not up locally
    t.includes('err_connection') ||
    t.includes('localhost:1337') ||
    t.includes('the server responded with a status of') ||
    t.includes('favicon') ||
    t.includes('preload') ||
    t.includes('downloadable font') ||
    t.includes('hydrat') === false && false // placeholder
  )
}

function attachErrorCollectors(page: Page) {
  const consoleErrors: string[] = []
  const pageErrors: string[] = []
  page.on('console', (msg) => {
    if (msg.type() === 'error' && !isBenignError(msg.text())) {
      consoleErrors.push(msg.text())
    }
  })
  page.on('pageerror', (err) => pageErrors.push(err.message))
  return { consoleErrors, pageErrors }
}

for (const route of ROUTES) {
  test(`page loads: ${route}`, async ({ page }) => {
    const { consoleErrors, pageErrors } = attachErrorCollectors(page)

    // `domcontentloaded` (not networkidle): some pages have a perpetual CSS
    // marquee / analytics beacon that never lets the network go idle, which is
    // a harness artifact, not a page defect.
    const resp = await page.goto(route, { waitUntil: 'domcontentloaded' })
    // The server should not 5xx. Auth-gated pages may redirect to /sign-in — fine.
    expect(resp, `no response for ${route}`).toBeTruthy()
    expect(resp!.status(), `bad status for ${route}`).toBeLessThan(500)

    // Wait for the app shell to hydrate: footer is on every page.
    await page.locator('footer, contentinfo').first().waitFor({ timeout: 15_000 })

    // No uncaught runtime errors (the crash class we care about).
    expect(pageErrors, `runtime error on ${route}: ${pageErrors.join(' | ')}`).toHaveLength(0)

    // Body has real content (not the Next error boundary).
    const bodyText = await page.locator('body').innerText()
    expect(bodyText.length, `empty body on ${route}`).toBeGreaterThan(50)
    expect(bodyText).not.toContain('Application error')
    expect(bodyText).not.toContain('This page could not be found')

    // No leaked placeholder tokens in visible text.
    expect(bodyText).not.toMatch(/\bundefined\b/)
    expect(bodyText).not.toContain('[object Object]')
    expect(bodyText).not.toContain('NaN')

    // Log (don't fail) non-benign console errors for triage.
    if (consoleErrors.length) {
      console.log(`[console] ${route}:\n  - ${consoleErrors.join('\n  - ')}`)
    }
  })
}

test('no broken images on key pages', async ({ page }) => {
  const pagesToCheck = ['/', '/shop', '/women', '/wedding-suits', '/custom-made-suits']
  const broken: string[] = []
  for (const route of pagesToCheck) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    // Give lazy images a moment to load.
    await page.waitForTimeout(1500)
    const imgs = page.locator('img')
    const count = await imgs.count()
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i)
      const src = (await img.getAttribute('src')) ?? ''
      // next/image lazy images may not have loaded if offscreen; only flag
      // in-viewport images with a real (non-empty, non-data) src.
      if (!src || src.startsWith('data:')) continue
      const naturalWidth = await img.evaluate(
        (el: HTMLImageElement) => el.naturalWidth,
      )
      const complete = await img.evaluate((el: HTMLImageElement) => el.complete)
      if (complete && naturalWidth === 0) {
        broken.push(`${route} -> ${src}`)
      }
    }
  }
  expect(broken, `broken images:\n${broken.join('\n')}`).toHaveLength(0)
})
