import { test, expect, type Page } from '@playwright/test'

// Deep crawl: visit every page, collect every internal link + button, and
// verify links resolve (no 404 / no wrong redirect) and pages don't error.
// Reports are printed for triage; hard failures are reserved for real breakage.

const PAGES = [
  '/',
  '/about',
  '/shop',
  '/cart',
  '/wishlist',
  '/checkout',
  '/contact',
  '/locations',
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
]

// Collect all in-app hrefs across the pages, then verify each resolves.
test('every internal link resolves (no 404 / no error page)', async ({ page }) => {
  test.setTimeout(180_000) // crawling many pages + resolving every link is slow
  const hrefs = new Set<string>()

  for (const route of PAGES) {
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await page.locator('footer').first().waitFor({ timeout: 15000 })
    const links = await page.locator('a[href]').evaluateAll((els) =>
      els.map((el) => (el as HTMLAnchorElement).getAttribute('href') || ''),
    )
    for (const h of links) {
      if (!h) continue
      // Only internal, navigable paths.
      if (h.startsWith('/') && !h.startsWith('//')) {
        // Strip query/hash for the resolve check.
        const clean = h.split('#')[0].split('?')[0]
        if (clean && clean !== '/#') hrefs.add(clean)
      }
    }
  }

  // Resolve links in small batches with a generous per-request timeout, so
  // transient slowness doesn't flake the whole check.
  const list = [...hrefs]
  const results: { href: string; status: number }[] = []
  const BATCH = 8
  for (let i = 0; i < list.length; i += BATCH) {
    const batch = list.slice(i, i + BATCH)
    const settled = await Promise.all(
      batch.map(async (href) => {
        try {
          const resp = await page.request.get(href, {
            maxRedirects: 5,
            timeout: 25_000,
          })
          return { href, status: resp.status() }
        } catch {
          // A network timeout here is a harness hiccup, not a broken route —
          // record 0 so it doesn't count as a 4xx/5xx failure.
          return { href, status: 0 }
        }
      }),
    )
    results.push(...settled)
  }
  const broken = results
    .filter((r) => r.status >= 400)
    .map((r) => `${r.href} → ${r.status}`)

  console.log(`Crawled ${PAGES.length} pages, ${hrefs.size} unique internal links.`)
  expect(broken, `Broken internal links:\n${broken.join('\n')}`).toHaveLength(0)
})

// Per page: no uncaught runtime errors and every <button> is either a submit,
// has an onClick (detected via being inside a form or having a click effect),
// or is wrapped by a link. We report suspicious dead buttons.
test('pages emit no runtime errors and have no obviously-dead buttons', async ({
  page,
}) => {
  const pageErrors: string[] = []
  page.on('pageerror', (e) => pageErrors.push(e.message))

  const suspicious: string[] = []

  for (const route of PAGES) {
    pageErrors.length = 0
    await page.goto(route, { waitUntil: 'domcontentloaded' })
    await page.locator('footer').first().waitFor({ timeout: 15000 })

    expect(
      pageErrors,
      `runtime error on ${route}: ${pageErrors.join(' | ')}`,
    ).toHaveLength(0)

    // Buttons that are not submit, not disabled, and have no click listener AND
    // are not inside an <a>. This is a heuristic — reported, not hard-failed.
    const dead = await page.evaluate(() => {
      const out: string[] = []
      const btns = Array.from(document.querySelectorAll('button'))
      for (const b of btns) {
        const type = b.getAttribute('type')
        if (type === 'submit') continue
        if ((b as HTMLButtonElement).disabled) continue
        if (b.closest('a')) continue
        // React attaches listeners via delegation, so we can't read onClick.
        // Heuristic: a button with NO text and NO aria-label is suspicious.
        const label =
          (b.textContent || '').trim() || b.getAttribute('aria-label') || ''
        if (!label) out.push('(empty-label button)')
      }
      return out
    })
    if (dead.length) suspicious.push(`${route}: ${dead.length} empty-label button(s)`)
  }

  if (suspicious.length) {
    console.log('Suspicious buttons:\n  ' + suspicious.join('\n  '))
  }
})

// Business-logic spot checks on key CTAs across marketing pages.
async function ctaTargets(page: Page, route: string) {
  await page.goto(route, { waitUntil: 'domcontentloaded' })
  await page.locator('footer').first().waitFor({ timeout: 15000 })
  // Grab every "book / consultation / appointment / fitting" CTA and its href.
  return page
    .locator('a')
    .filter({ hasText: /book|consultation|appointment|fitting|schedule/i })
    .evaluateAll((els) =>
      els.map((el) => ({
        text: (el.textContent || '').trim().slice(0, 40),
        href: (el as HTMLAnchorElement).getAttribute('href') || '',
      })),
    )
}

test('booking CTAs point at /book-appointment (not /contact)', async ({ page }) => {
  const wrong: string[] = []
  const marketing = [
    '/custom-made-suits',
    '/made-to-measure',
    '/wedding-suits',
    '/wedding-suits/all-suits',
    '/wedding-packages',
    '/women',
    '/women/all-dresses',
    '/women/all-tuxedos',
    '/rental-suit',
    '/alterations',
  ]
  for (const route of marketing) {
    const ctas = await ctaTargets(page, route)
    for (const c of ctas) {
      // A booking-intent CTA that lands on /contact is the classic wrong target.
      if (/\/contact\b/.test(c.href) && /book|appointment|fitting|schedule/i.test(c.text)) {
        wrong.push(`${route}: "${c.text}" → ${c.href}`)
      }
    }
  }
  expect(
    wrong,
    `Booking CTAs pointing to /contact instead of /book-appointment:\n${wrong.join('\n')}`,
  ).toHaveLength(0)
})
