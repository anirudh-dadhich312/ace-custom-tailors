import { NextResponse } from 'next/server'
import { strapiPost } from '@/lib/strapi'
import {
  sendSuitOrderConfirmation,
  sendSuitOrderAdminNotification,
} from '@/lib/email'
import { missingRequired, invalidEmail } from '@/lib/validation'

const REQUIRED = [
  'customerName',
  'customerEmail',
  'fabric',
  'style',
  'lapel',
  'buttons',
  'lining',
  'fit',
] as const

// Client-settable fields only — never `status`/`totalPrice` (server-controlled).
const ALLOWED = [
  'customerName',
  'customerEmail',
  'customerPhone',
  'fabricColor',
  'fabric',
  'style',
  'lapel',
  'buttons',
  'lining',
  'fit',
  'measurements',
  'additionalNotes',
] as const

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid request body.' },
      { status: 400 }
    )
  }

  const missing = missingRequired(body, REQUIRED)
  if (missing.length) {
    return NextResponse.json(
      { success: false, message: `Missing fields: ${missing.join(', ')}` },
      { status: 400 }
    )
  }
  const emailErr = invalidEmail(body.customerEmail)
  if (emailErr) {
    return NextResponse.json(
      { success: false, message: emailErr },
      { status: 400 }
    )
  }

  // 1. Persist to Strapi with an explicit allow-list. This must succeed — a
  // lost order can never report success (mirrors contact/appointments/rental).
  let orderId: string | number | null = null
  try {
    const safe: Record<string, unknown> = {}
    for (const k of ALLOWED) if (k in body) safe[k] = body[k]
    const res = await strapiPost('suit-build-orders', safe)
    orderId = res?.data?.id ?? null
  } catch (e) {
    console.error('Strapi suit order save failed:', e)
    return NextResponse.json(
      {
        success: false,
        message:
          'We could not save your suit order. Please try again or contact us.',
      },
      { status: 502 }
    )
  }

  // 2. Emails.
  // Combine the chosen colour shade with the fabric type for the emails.
  const fabricLabel = body.fabricColor
    ? `${String(body.fabricColor)} — ${String(body.fabric)}`
    : String(body.fabric)

  try {
    await Promise.allSettled([
      sendSuitOrderConfirmation({
        customerEmail: String(body.customerEmail),
        customerName: String(body.customerName),
        fabric: fabricLabel,
        style: String(body.style),
        lapel: String(body.lapel),
        buttons: String(body.buttons),
        lining: String(body.lining),
        fit: String(body.fit),
      }),
      sendSuitOrderAdminNotification({
        customerName: String(body.customerName),
        customerEmail: String(body.customerEmail),
        customerPhone: body.customerPhone
          ? String(body.customerPhone)
          : undefined,
        fabric: fabricLabel,
        style: String(body.style),
        lapel: String(body.lapel),
        buttons: String(body.buttons),
        lining: String(body.lining),
        fit: String(body.fit),
        totalPrice: Number(body.totalPrice) || 0,
        additionalNotes: body.additionalNotes
          ? String(body.additionalNotes)
          : undefined,
      }),
    ])
  } catch (e) {
    console.error('Suit order email failed:', e)
  }

  return NextResponse.json({ success: true, orderId })
}
