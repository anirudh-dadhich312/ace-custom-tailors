import { NextResponse } from 'next/server'
import { strapiPost } from '@/lib/strapi'
import {
  sendAppointmentConfirmation,
  sendAppointmentAdminNotification,
} from '@/lib/email'
import { missingRequired, invalidEmail } from '@/lib/validation'

const REQUIRED = [
  'firstName',
  'lastName',
  'email',
  'phone',
  'serviceType',
  'preferredDate',
  'preferredTime',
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
  const emailErr = invalidEmail(body.email)
  if (emailErr) {
    return NextResponse.json(
      { success: false, message: emailErr },
      { status: 400 }
    )
  }

  // 1. Persist to Strapi with an explicit allow-list (no client-set workflow
  // fields like status/smsReminderSent). If this fails the booking is lost, so
  // return an error rather than a false success.
  try {
    await strapiPost('appointments', {
      firstName: body.firstName,
      lastName: body.lastName,
      email: body.email,
      phone: body.phone,
      serviceType: body.serviceType,
      preferredDate: body.preferredDate,
      preferredTime: body.preferredTime,
      notes: body.notes,
    })
  } catch (e) {
    console.error('Strapi appointment save failed:', e)
    return NextResponse.json(
      {
        success: false,
        message:
          'We could not book your appointment right now. Please try again or call us.',
      },
      { status: 502 },
    )
  }

  // 2. Emails (non-fatal if Resend not configured).
  try {
    await Promise.allSettled([
      sendAppointmentConfirmation({
        customerEmail: String(body.email),
        customerName: `${body.firstName} ${body.lastName}`,
        serviceType: String(body.serviceType),
        date: String(body.preferredDate),
        time: String(body.preferredTime),
      }),
      sendAppointmentAdminNotification({
        firstName: String(body.firstName),
        lastName: String(body.lastName),
        email: String(body.email),
        phone: String(body.phone),
        serviceType: String(body.serviceType),
        preferredDate: String(body.preferredDate),
        preferredTime: String(body.preferredTime),
        notes: body.notes ? String(body.notes) : undefined,
      }),
    ])
  } catch (e) {
    console.error('Appointment email failed:', e)
  }

  return NextResponse.json({
    success: true,
    message: 'Appointment booked! Check your email for confirmation.',
  })
}
