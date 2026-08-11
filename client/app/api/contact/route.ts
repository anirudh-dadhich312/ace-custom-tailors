import { NextResponse } from 'next/server'
import { strapiPost } from '@/lib/strapi'
import {
  sendContactAdminNotification,
  sendContactAutoReply,
} from '@/lib/email'
import { missingRequired, invalidEmail } from '@/lib/validation'

const REQUIRED = ['name', 'email', 'message'] as const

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

  // 1. Save as a lead inquiry in Strapi. If this fails the submission is lost,
  // so return an error instead of a false success.
  try {
    await strapiPost('lead-inquiries', {
      name: body.name,
      email: body.email,
      phone: body.phone,
      serviceInterest: body.serviceInterest,
      message: body.message,
      // `source` is NOT accepted from the client — otherwise a submitter could
      // set it to an internal value (e.g. "suit-builder-draft") and hijack the
      // abandoned-suit cron into emailing arbitrary addresses. Hard-code it.
      source: 'contact-form',
    })
  } catch (e) {
    console.error('Strapi lead save failed:', e)
    return NextResponse.json(
      {
        success: false,
        message:
          'We could not submit your message right now. Please try again or call us.',
      },
      { status: 502 },
    )
  }

  // 2. Notify admin + auto-reply.
  try {
    await Promise.allSettled([
      sendContactAdminNotification({
        name: String(body.name),
        email: String(body.email),
        phone: body.phone ? String(body.phone) : undefined,
        serviceInterest: body.serviceInterest
          ? String(body.serviceInterest)
          : undefined,
        message: String(body.message),
      }),
      sendContactAutoReply({
        name: String(body.name),
        email: String(body.email),
      }),
    ])
  } catch (e) {
    console.error('Contact email failed:', e)
  }

  return NextResponse.json({
    success: true,
    message: 'Message sent! We will respond within 24 hours.',
  })
}
