import { NextResponse } from 'next/server'
import { sendAbandonedSuitFollowUp } from '@/lib/email'

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || ''

function authHeader(): Record<string, string> {
  return STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}
}

// Daily Vercel Cron. Finds custom-suit designs started >48h ago that were never
// completed, and sends the customer a follow-up email. Marks each lead
// "contacted" so it only fires once. Protected by CRON_SECRET (fails closed).
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret) {
    return NextResponse.json(
      { success: false, message: 'CRON_SECRET is not configured.' },
      { status: 503 },
    )
  }
  if (req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json(
      { success: false, message: 'Unauthorized' },
      { status: 401 },
    )
  }

  // Cutoff: created before 48h ago (and, to avoid re-emailing very old leads,
  // within the last 30 days).
  const now = Date.now()
  const cutoff48 = new Date(now - 48 * 60 * 60 * 1000).toISOString()
  const floor30 = new Date(now - 30 * 24 * 60 * 60 * 1000).toISOString()

  let drafts: any[] = []
  try {
    const res = await fetch(
      `${STRAPI_URL}/api/lead-inquiries?` +
        `filters[source][$eq]=suit-builder-draft` +
        `&filters[status][$eq]=new` +
        `&filters[createdAt][$lte]=${encodeURIComponent(cutoff48)}` +
        `&filters[createdAt][$gte]=${encodeURIComponent(floor30)}` +
        `&pagination[pageSize]=100&sort=createdAt:asc`,
      { headers: { ...authHeader() }, cache: 'no-store' },
    )
    if (!res.ok) throw new Error(`fetch drafts failed (${res.status})`)
    const json = await res.json()
    drafts = Array.isArray(json?.data) ? json.data : []
  } catch (e) {
    console.error('Abandoned-suit: fetch drafts failed:', e)
    return NextResponse.json(
      { success: false, message: 'Could not fetch drafts.' },
      { status: 500 },
    )
  }

  let sent = 0
  for (const draft of drafts) {
    const a = draft.attributes ?? draft
    const email: string = a.email
    const name: string = a.name || 'there'
    const draftCreatedAt: string | undefined = a.createdAt
    if (!email) continue

    try {
      // Converted = they completed a suit order AT OR AFTER this draft was
      // started (an order from before the draft is a different, older purchase
      // and must not suppress this follow-up).
      let converted = false
      const orderRes = await fetch(
        `${STRAPI_URL}/api/suit-build-orders?` +
          `filters[customerEmail][$eq]=${encodeURIComponent(email)}` +
          (draftCreatedAt
            ? `&filters[createdAt][$gte]=${encodeURIComponent(draftCreatedAt)}`
            : '') +
          `&pagination[pageSize]=1`,
        { headers: { ...authHeader() }, cache: 'no-store' },
      )
      if (orderRes.ok) {
        const j = await orderRes.json()
        converted = Array.isArray(j?.data) && j.data.length > 0
      }

      // Claim the lead FIRST. If the claim fails, DO NOT send — otherwise the
      // lead stays "new" and the next daily run would re-send the same email.
      const claim = await fetch(
        `${STRAPI_URL}/api/lead-inquiries/${draft.id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...authHeader() },
          body: JSON.stringify({ data: { status: 'contacted' } }),
        },
      )
      if (!claim.ok) {
        console.error(
          `Abandoned-suit: could not claim lead ${draft.id} (${claim.status}); skipping to avoid a duplicate send.`,
        )
        continue
      }

      if (!converted) {
        await sendAbandonedSuitFollowUp({
          customerEmail: email,
          customerName: name,
        })
        sent++
      }
    } catch (e) {
      console.error(`Abandoned-suit: failed for lead ${draft.id}:`, e)
    }
  }

  return NextResponse.json({ success: true, processed: drafts.length, sent })
}
