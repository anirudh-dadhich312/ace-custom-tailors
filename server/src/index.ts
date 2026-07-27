import { seed } from './seed'

// Permissions granted to the public (unauthenticated) role on boot.
// Read-only for catalog content; create for form submissions; update for the
// SMS-reminder flow that marks appointments as reminded.
const PUBLIC_PERMISSIONS: Record<string, string[]> = {
  // Catalog — read only
  product: ['find', 'findOne'],
  category: ['find', 'findOne'],
  testimonial: ['find', 'findOne'],
  'wedding-package': ['find', 'findOne'],
  // Landing / page content — read only (single types)
  'custom-suits-page': ['find'],
  'wedding-suits-page': ['find'],
  'custom-dresses-page': ['find'],
  'made-to-measure-page': ['find'],
  'alterations-page': ['find'],
  'about-page': ['find'],
  'contact-info': ['find'],
  faq: ['find'],
  // Submissions — create (+ appointment update for SMS reminder)
  appointment: ['create', 'find', 'findOne', 'update'],
  'suit-build-order': ['create'],
  'rental-order': ['create'],
  'lead-inquiry': ['create'],
  order: ['create', 'find', 'findOne'],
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

  for (const action of AUTHENTICATED_PLUGIN_ACTIONS) {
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
      strapi.log.error(`[bootstrap] failed to set public permissions: ${e}`)
    }
    try {
      await grantAuthenticatedPermissions(strapi)
    } catch (e) {
      strapi.log.error(
        `[bootstrap] failed to set authenticated permissions: ${e}`,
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
  },
}
