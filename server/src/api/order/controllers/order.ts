import { factories } from '@strapi/strapi'

// Scope reads to the authenticated caller's OWN orders. Orders have no user
// relation (only customerEmail), so we force a filter on the logged-in user's
// email. Without this, the stock `find` returns every customer's order (PII).
export default factories.createCoreController('api::order.order', ({ strapi }) => ({
  async find(ctx) {
    const user = ctx.state.user
    if (!user?.email) {
      return ctx.unauthorized('You must be logged in to view orders.')
    }
    // Overwrite any client-supplied email filter with the caller's own.
    ctx.query = {
      ...ctx.query,
      filters: {
        ...(ctx.query?.filters as object),
        customerEmail: { $eq: user.email },
      },
    }
    return super.find(ctx)
  },

  async findOne(ctx) {
    const user = ctx.state.user
    if (!user?.email) {
      return ctx.unauthorized('You must be logged in to view this order.')
    }
    const response = await super.findOne(ctx)
    // Only return the order if it belongs to the caller.
    const email = (response as any)?.data?.attributes?.customerEmail
    if (email && email !== user.email) {
      return ctx.forbidden('This order does not belong to you.')
    }
    return response
  },
}))
