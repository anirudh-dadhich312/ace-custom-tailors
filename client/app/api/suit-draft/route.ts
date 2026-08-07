import { NextResponse } from 'next/server'
import { invalidEmail } from '@/lib/validation'

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || ''

function authHeader(): Record<string, string> {
  return STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}
}

// Records an in-progress ("draft") custom-suit design as a lead so the abandoned
// -suit follow-up cron can re-engage the customer if they never complete the
// order. Called from the wizard once the customer enters their email. Best-
// effort: a failure here must never block the builder UX.
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  const email = String(body.customerEmail ?? '').trim()
  const name = String(body.customerName ?? '').trim() || 'Customer'
  if (invalidEmail(email)) {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  try {
    // De-dupe: skip if we already have an open draft for this email.
    const existing = await fetch(
      `${STRAPI_URL}/api/lead-inquiries?` +
        `filters[email][$eq]=${encodeURIComponent(email)}` +
        `&filters[source][$eq]=suit-builder-draft` +
        `&filters[status][$eq]=new&pagination[pageSize]=1`,
      { headers: { ...authHeader() }, cache: 'no-store' },
    )
    if (existing.ok) {
      const json = await existing.json()
      if (Array.isArray(json?.data) && json.data.length > 0) {
        return NextResponse.json({ success: true, deduped: true })
      }
    }

    await fetch(`${STRAPI_URL}/api/lead-inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeader() },
      body: JSON.stringify({
        data: {
          name,
          email,
          serviceInterest: 'Build Your Suit — in progress',
          message: 'Customer started designing a custom suit.',
          source: 'suit-builder-draft',
        },
      }),
    })
  } catch (e) {
    console.error('Suit-draft save failed:', e)
    // Non-fatal — return success so the client never surfaces an error.
  }

  return NextResponse.json({ success: true })
}
