// 301 redirect map — legacy acecustomtailors.com URLs → new routes.
//
// These are permanent (301) so SEO authority transfers. Extend this list once
// the full old-site URL export is available (Search Console → Pages, or a crawl
// of the old sitemap). Keep `source` as the OLD path and `destination` as the
// NEW path. Documented in docs/redirect-map.md.
//
// Note: only add redirects for URLs that ACTUALLY changed. A source that also
// exists as a real route would shadow the page — don't redirect a live path.

export const REDIRECTS = [
  // --- Common legacy service pages → new routes ---
  { source: '/custom-suits', destination: '/custom-made-suits', permanent: true },
  { source: '/suits', destination: '/custom-made-suits', permanent: true },
  { source: '/tuxedo-rental', destination: '/rental-suit', permanent: true },
  { source: '/tuxedo-rentals', destination: '/rental-suit', permanent: true },
  { source: '/rentals', destination: '/rental-suit', permanent: true },
  { source: '/wedding', destination: '/wedding-suits', permanent: true },
  { source: '/weddings', destination: '/wedding-suits', permanent: true },
  { source: '/alterations-tailoring', destination: '/alterations', permanent: true },
  { source: '/appointments', destination: '/book-appointment', permanent: true },
  { source: '/book', destination: '/book-appointment', permanent: true },
  { source: '/contact-us', destination: '/contact', permanent: true },
  { source: '/about-us', destination: '/about', permanent: true },
  { source: '/store-locations', destination: '/locations', permanent: true },
  { source: '/location', destination: '/locations', permanent: true },
  { source: '/womens', destination: '/women', permanent: true },
  { source: '/ladies', destination: '/women', permanent: true },
]
