import { factories } from '@strapi/strapi'

// Public create endpoint — the client must not set the workflow `status` or the
// price the staff act on. Strip them; totalPrice should be set at fulfillment.
export default factories.createCoreController(
  'api::suit-build-order.suit-build-order',
  ({ strapi }) => ({
    async create(ctx) {
      const body = (ctx.request.body as any)?.data ?? {}
      const { status, totalPrice, ...safe } = body
      ctx.request.body = { data: { ...safe, status: 'new' } }
      return super.create(ctx)
    },
  }),
)
