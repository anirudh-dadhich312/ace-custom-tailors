import { seed } from './seed'

// Permissions granted to the public (unauthenticated) role on boot.
// Read-only for catalog/page content; create-only for form submissions.
const PUBLIC_PERMISSIONS: Record<string, string[]> = {
  // Catalog — read only
  product: ['find', 'findOne'],
  category: ['find', 'findOne'],
  'wedding-package': ['find', 'findOne'],
  'rental-category': ['find', 'findOne'],
  'rental-item': ['find', 'findOne'],
  'rental-package': ['find', 'findOne'],
  // Landing / page content — read only (single types)
  'home-page': ['find'],
  'custom-suits-page': ['find'],
  'wedding-suits-page': ['find'],
  'custom-dresses-page': ['find'],
  'made-to-measure-page': ['find'],
  'alterations-page': ['find'],
  'women-alterations-page': ['find'],
  'about-page': ['find'],
  'contact-info': ['find'],
  faq: ['find'],
  // Submissions — create only for the public. find/findOne are NOT public on
  // order/appointment (customer PII). Order reads are granted to the
  // authenticated role and the order controller scopes them to the caller's own
  // email (api/order/controllers). Appointments are read only server-side with
  // the admin API token.
  appointment: ['create'],
  'suit-build-order': ['create'],
  'rental-order': ['create'],
  'lead-inquiry': ['create'],
  order: ['create'],
}

async function grantPublicPermissions(strapi: any) {
  const publicRole = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'public' } })

  if (!publicRole) {
    strapi.log.warn('[bootstrap] public role not found — skipping permissions')
    return
  }

  for (const [ct, actions] of Object.entries(PUBLIC_PERMISSIONS)) {
    for (const action of actions) {
      const permAction = `api::${ct}.${ct}.${action}`
      const existing = await strapi
        .query('plugin::users-permissions.permission')
        .findOne({ where: { action: permAction, role: publicRole.id } })

      if (!existing) {
        await strapi.query('plugin::users-permissions.permission').create({
          data: { action: permAction, role: publicRole.id },
        })
        strapi.log.info(`[bootstrap] granted public: ${permAction}`)
      }
    }
  }
}

// Grant the AUTHENTICATED role the ability to read and update its OWN profile.
// `user.me` → GET /api/users/me; `user.updateMe` → our custom safe self-update.
// We never grant `user.update` (which would allow updating any user by id).
const AUTHENTICATED_PLUGIN_ACTIONS = [
  'plugin::users-permissions.user.me',
  'plugin::users-permissions.user.updateMe',
]

// Authenticated users may read ONLY their own orders (the order controller
// scopes find/findOne to the caller's email — see api/order/controllers).
// Appointments are NOT granted to the authenticated role: they hold PII and are
// only read server-side (admin API token), so no user needs list access.
const AUTHENTICATED_API_PERMISSIONS: Record<string, string[]> = {
  order: ['find', 'findOne'],
}

async function grantAuthenticatedPermissions(strapi: any) {
  const role = await strapi
    .query('plugin::users-permissions.role')
    .findOne({ where: { type: 'authenticated' } })

  if (!role) {
    strapi.log.warn(
      '[bootstrap] authenticated role not found — skipping profile permissions',
    )
    return
  }

  const actions = [
    ...AUTHENTICATED_PLUGIN_ACTIONS,
    ...Object.entries(AUTHENTICATED_API_PERMISSIONS).flatMap(([ct, acts]) =>
      acts.map((a) => `api::${ct}.${ct}.${a}`),
    ),
  ]

  for (const action of actions) {
    const existing = await strapi
      .query('plugin::users-permissions.permission')
      .findOne({ where: { action, role: role.id } })

    if (!existing) {
      await strapi.query('plugin::users-permissions.permission').create({
        data: { action, role: role.id },
      })
      strapi.log.info(`[bootstrap] granted authenticated: ${action}`)
    }
  }
}

export default {
  register(/* { strapi } */) {},

  async bootstrap({ strapi }: { strapi: any }) {
    try {
      await grantPublicPermissions(strapi)
    } catch (e) {
      // Non-fatal (a crash would take the whole site down on Render's free
      // tier) but this is CRITICAL — without public read grants the public API
      // 403s everything. Log loudly so a broken deploy is obvious.
      strapi.log.error(
        `[bootstrap] CRITICAL: public permissions grant FAILED — public API reads will 403. ${e}`,
      )
    }
    try {
      await grantAuthenticatedPermissions(strapi)
    } catch (e) {
      strapi.log.error(
        `[bootstrap] CRITICAL: authenticated permissions grant FAILED — order history will 403. ${e}`,
      )
    }
    try {
      await seed(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] seed failed: ${e}`)
    }
    try {
      const { reuploadImages } = await import('./seed/reupload')
      await reuploadImages(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] reupload failed: ${e}`)
    }
    try {
      const { seedPageImages } = await import('./seed/pageImages')
      await seedPageImages(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] page image seed failed: ${e}`)
    }
    try {
      const { seedWomen } = await import('./seed/womenSeed')
      await seedWomen(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] women seed failed: ${e}`)
    }
    try {
      const { seedRental } = await import('./seed/rentalSeed')
      await seedRental(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] rental seed failed: ${e}`)
    }
    try {
      const { seedHome } = await import('./seed/homeSeed')
      await seedHome(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] home seed failed: ${e}`)
    }
    try {
      const { enrichFilters } = await import('./seed/enrichFilters')
      await enrichFilters(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] filter enrich failed: ${e}`)
    }
    try {
      const { seedAboutStats } = await import('./seed/aboutStats')
      await seedAboutStats(strapi)
    } catch (e) {
      strapi.log.error(`[bootstrap] about stats seed failed: ${e}`)
    }
  },
}
