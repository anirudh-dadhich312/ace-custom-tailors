import { factories } from '@strapi/strapi'

const TAX_RATE = 0.08

// Generate a collision-resistant order number server-side (not from the client
// clock). Avoids the race where two client-generated numbers collide.
function makeOrderNumber(): string {
  const rand = Math.floor(Math.random() * 1e6)
    .toString()
    .padStart(6, '0')
  return `ACE-${Date.now().toString(36).toUpperCase()}-${rand}`
}

// Scope reads to the authenticated caller's OWN orders. Orders have no user
// relation (only customerEmail), so we force a filter on the logged-in user's
// email. Without this, the stock `find` returns every customer's order (PII).
export default factories.createCoreController('api::order.order', ({ strapi }) => ({
  // Harden order creation: the client MUST NOT be trusted for money or payment
  // state. We recompute the totals from the submitted line items, force the
  // payment/order status to safe defaults, and mint the order number ourselves.
  // (A real payment gateway must set paymentStatus to "paid" via a verified
  // server-side webhook — never the browser.)
  async create(ctx) {
    const body = (ctx.request.body as any)?.data ?? {}

    const items = Array.isArray(body.items) ? body.items : []
    if (items.length === 0) {
      return ctx.badRequest('An order must contain at least one item.')
    }

    // Recompute subtotal from line items; reject non-numeric/negative prices.
    let subtotal = 0
    for (const item of items) {
      const price = Number(item?.price)
      const qty = Number(item?.qty ?? item?.quantity ?? 1)
      if (!Number.isFinite(price) || price < 0 || !Number.isFinite(qty) || qty < 0) {
        return ctx.badRequest('Invalid item price or quantity.')
      }
      subtotal += price * qty
    }
    subtotal = Math.round(subtotal * 100) / 100
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100
    const shippingFee = 0
    const total = Math.round((subtotal + tax + shippingFee) * 100) / 100

    // Rebuild the payload from scratch — only these fields are client-settable.
    ctx.request.body = {
      data: {
        orderNumber: makeOrderNumber(),
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,
        shippingAddress: body.shippingAddress,
        billingAddress: body.billingAddress,
        items,
        subtotal,
        tax,
        shippingFee,
        total,
        paymentMethod: body.paymentMethod,
        // Server-controlled: never trust the client for these.
        paymentStatus: 'pending',
        orderStatus: 'placed',
        notes: body.notes,
      },
    }

    return super.create(ctx)
  },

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
    // Only return the order if it provably belongs to the caller. Deny on a
    // missing/blank email too — a record with no matching owner must not leak.
    const email = (response as any)?.data?.attributes?.customerEmail
    if (!email || email !== user.email) {
      return ctx.forbidden('This order does not belong to you.')
    }
    return response
  },
}))
