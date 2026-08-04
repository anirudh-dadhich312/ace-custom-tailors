import { factories } from '@strapi/strapi'

// Public create endpoint — the client must not set the workflow `status`.
// Strip it and force the default so a rental can't self-"confirm".
export default factories.createCoreController(
  'api::rental-order.rental-order',
  ({ strapi }) => ({
    async create(ctx) {
      const body = (ctx.request.body as any)?.data ?? {}
      const { status, ...safe } = body
      ctx.request.body = { data: { ...safe, status: 'new' } }
      return super.create(ctx)
    },
  }),
)
