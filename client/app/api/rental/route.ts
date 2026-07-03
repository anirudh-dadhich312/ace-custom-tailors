import { NextResponse } from 'next/server'
import { strapiPost } from '@/lib/strapi'
import { sendRentalAdminNotification } from '@/lib/email'

const REQUIRED = ['customerName', 'customerEmail'] as const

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

  const missing = REQUIRED.filter((k) => !body[k])
  if (missing.length) {
    return NextResponse.json(
      { success: false, message: `Missing fields: ${missing.join(', ')}` },
      { status: 400 }
    )
  }

  try {
    await strapiPost('rental-orders', body)
  } catch (e) {
    console.error('Strapi rental save failed:', e)
  }

  try {
    await sendRentalAdminNotification({
      customerName: String(body.customerName),
      customerEmail: String(body.customerEmail),
      customerPhone: body.customerPhone ? String(body.customerPhone) : undefined,
      eventDate: String(body.eventDate ?? ''),
      eventType: String(body.eventType ?? ''),
      tuxedoStyle: String(body.tuxedoStyle ?? ''),
      shirtStyle: String(body.shirtStyle ?? ''),
      accessories: Array.isArray(body.accessories)
        ? (body.accessories as string[])
        : [],
      rentalStartDate: String(body.rentalStartDate ?? ''),
      rentalEndDate: String(body.rentalEndDate ?? ''),
    })
  } catch (e) {
    console.error('Rental email failed:', e)
  }

  return NextResponse.json({ success: true })
}
