import { factories } from '@strapi/strapi'

const TAX_RATE = 0.08

// Server-authoritative coupon rules (must mirror the client's checkout list).
// The client can only send a CODE; the discount is computed here so the stored
// total always matches what the customer is charged.
const COUPONS: Record<string, { type: 'percent' | 'fixed'; value: number }> = {
  ACE10: { type: 'percent', value: 10 },
  ACE20: { type: 'percent', value: 20 },
  WELCOME50: { type: 'fixed', value: 50 },
}

function computeDiscount(code: string | null, subtotal: number): number {
  if (!code) return 0
  const rule = COUPONS[code.trim().toUpperCase()]
  if (!rule) return 0
  const raw =
    rule.type === 'percent'
      ? Math.round(subtotal * (rule.value / 100) * 100) / 100
      : rule.value
  return Math.min(raw, subtotal) // never discount below zero
}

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
    if (items.length > 100) {
      return ctx.badRequest('Too many line items.')
    }

    // Rebuild each line item from the AUTHORITATIVE server-side product price
    // (looked up by slug). The client's `price` is never trusted — that was the
    // hole that let a $0.01 order through. Only slug/qty/size/fabric/fit are
    // taken from the client.
    const safeItems: any[] = []
    let subtotal = 0
    for (const item of items) {
      const slug = typeof item?.slug === 'string' ? item.slug : null
      const qty = Math.floor(Number(item?.qty ?? item?.quantity ?? 1))
      if (!Number.isFinite(qty) || qty < 1 || qty > 100) {
        return ctx.badRequest('Invalid item quantity.')
      }

      let product: any = null
      if (slug) {
        const found = await strapi.entityService.findMany(
          'api::product.product',
          {
            filters: { slug },
            publicationState: 'live',
            limit: 1,
          } as any,
        )
        product = Array.isArray(found) ? found[0] : null
      }
      if (!product) {
        return ctx.badRequest(
          `Product not found for one of the items (slug: ${slug ?? 'missing'}).`,
        )
      }

      // Prefer a genuine sale price only when it's lower than the list price.
      const list = Number(product.price ?? 0)
      const sale = Number(product.salePrice ?? 0)
      const unit = sale > 0 && sale < list ? sale : list
      if (!Number.isFinite(unit) || unit < 0) {
        return ctx.badRequest('Invalid product price.')
      }

      subtotal += unit * qty
      safeItems.push({
        slug: product.slug,
        name: product.name,
        price: unit,
        qty,
        size: typeof item?.size === 'string' ? item.size : undefined,
        fabric: typeof item?.fabric === 'string' ? item.fabric : undefined,
        fit: typeof item?.fit === 'string' ? item.fit : undefined,
      })
    }

    subtotal = Math.round(subtotal * 100) / 100
    // Apply the coupon server-side (client sends only the code). Tax is charged
    // on the discounted amount, matching the checkout summary.
    const rawCode =
      typeof body.couponCode === 'string' ? body.couponCode : null
    const discount = computeDiscount(rawCode, subtotal)
    const appliedCode = discount > 0 ? rawCode!.trim().toUpperCase() : null
    const taxable = Math.max(subtotal - discount, 0)
    const tax = Math.round(taxable * TAX_RATE * 100) / 100
    const shippingFee = 0
    const total = Math.round((taxable + tax + shippingFee) * 100) / 100

    // Ownership key: orders are scoped by customerEmail. For a logged-in caller,
    // FORCE it to their authenticated email (never the client-supplied value) so
    // one user can't file an order under another's address, and reads always
    // match. Normalize to lowercase so the case-sensitive $eq/=== read filters
    // (users-permissions lowercases emails at registration) can't miss the
    // caller's own order. Guests keep their submitted email (also lowercased).
    const authEmail = ctx.state.user?.email
      ? String(ctx.state.user.email).trim().toLowerCase()
      : null
    const submittedEmail =
      typeof body.customerEmail === 'string'
        ? body.customerEmail.trim().toLowerCase()
        : body.customerEmail
    const customerEmail = authEmail ?? submittedEmail

    // Rebuild the payload from scratch — only these fields are client-settable.
    const baseData = {
      customerName: body.customerName,
      customerEmail,
      customerPhone: body.customerPhone,
      shippingAddress: body.shippingAddress,
      billingAddress: body.billingAddress,
      items: safeItems,
      subtotal,
      couponCode: appliedCode,
      discount,
      tax,
      shippingFee,
      total,
      paymentMethod: body.paymentMethod,
      // Server-controlled: never trust the client for these.
      paymentStatus: 'pending',
      orderStatus: 'placed',
      notes: body.notes,
    }

    // Retry once with a fresh order number on the (astronomically rare) unique
    // collision, so a duplicate orderNumber never 500s the customer's checkout.
    for (let attempt = 0; attempt < 2; attempt++) {
      ctx.request.body = {
        data: { ...baseData, orderNumber: makeOrderNumber() },
      }
      try {
        return await super.create(ctx)
      } catch (err: any) {
        const msg = String(err?.message ?? '').toLowerCase()
        const isDup =
          attempt === 0 &&
          (msg.includes('unique') || msg.includes('duplicate'))
        if (!isDup) throw err
        // else loop once more with a new order number
      }
    }
    // Unreachable in practice (the loop always returns or throws), but guard the
    // control flow so create() can never resolve to undefined.
    throw new Error('Could not create the order. Please try again.')
  },

  async find(ctx) {
    const user = ctx.state.user
    if (!user?.email) {
      return ctx.unauthorized('You must be logged in to view orders.')
    }
    // Overwrite any client-supplied email filter with the caller's own. Use the
    // case-insensitive operator ($eqi) so an order stored with different casing
    // (e.g. from autofill) still matches the caller.
    ctx.query = {
      ...ctx.query,
      filters: {
        ...(ctx.query?.filters as object),
        customerEmail: { $eqi: user.email },
      },
    }
    return super.find(ctx)
  },

  async findOne(ctx) {
    const user = ctx.state.user
    if (!user?.email) {
      return ctx.unauthorized('You must be logged in to view this order.')
    }
    // Verify ownership from a DEDICATED lookup by id — NOT from super.findOne,
    // whose response shape honors the client-controlled `fields`/`populate`
    // query (a caller narrowing `fields` to exclude customerEmail would strip
    // the very field we check and get wrongly 403'd). Fetch the owner email
    // directly, compare case-insensitively, then return the normal response.
    const id = ctx.params?.id
    const record: any = id
      ? await strapi.entityService.findOne('api::order.order', id, {
          fields: ['customerEmail'],
        })
      : null
    const email = record?.customerEmail
      ? String(record.customerEmail).trim().toLowerCase()
      : null
    const caller = String(user.email).trim().toLowerCase()
    if (!email || email !== caller) {
      return ctx.forbidden('This order does not belong to you.')
    }
    return super.findOne(ctx)
  },
}))
