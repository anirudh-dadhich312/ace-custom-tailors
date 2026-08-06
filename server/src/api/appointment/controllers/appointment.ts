import { factories } from '@strapi/strapi'

// Public create endpoint — a client must not be able to set the workflow
// fields (status / smsReminderSent). Strip them and force safe defaults.
export default factories.createCoreController(
  'api::appointment.appointment',
  ({ strapi }) => ({
    async create(ctx) {
      const body = (ctx.request.body as any)?.data ?? {}
      const { status, smsReminderSent, ...safe } = body
      ctx.request.body = {
        data: { ...safe, status: 'pending', smsReminderSent: false },
      }
      return super.create(ctx)
    },
  }),
)
