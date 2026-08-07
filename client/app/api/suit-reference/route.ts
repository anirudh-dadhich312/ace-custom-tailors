import { NextResponse } from 'next/server'
import { invalidEmail } from '@/lib/validation'
import { sendContactAdminNotification } from '@/lib/email'

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || ''

function authHeader(): Record<string, string> {
  return STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {}
}

const MAX_BYTES = 8 * 1024 * 1024 // 8 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic']

// "Send your suit as reference" — Made-to-Measure enquiry with a photo upload.
// Creates a lead-inquiry in Strapi, then uploads the reference photo attached to
// it (so the team sees the customer's reference garment alongside the enquiry).
export async function POST(req: Request) {
  let form: FormData
  try {
    form = await req.formData()
  } catch {
    return NextResponse.json(
      { success: false, message: 'Invalid form submission.' },
      { status: 400 },
    )
  }

  const name = String(form.get('name') ?? '').trim()
  const email = String(form.get('email') ?? '').trim()
  const phone = String(form.get('phone') ?? '').trim()
  const message = String(form.get('message') ?? '').trim()
  const file = form.get('referenceImage')

  if (!name || !email) {
    return NextResponse.json(
      { success: false, message: 'Name and email are required.' },
      { status: 400 },
    )
  }
  const emailErr = invalidEmail(email)
  if (emailErr) {
    return NextResponse.json(
      { success: false, message: emailErr },
      { status: 400 },
    )
  }

  // Validate the uploaded photo (optional but, if present, must be a sane image).
  let uploadFile: File | null = null
  if (file && file instanceof File && file.size > 0) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { success: false, message: 'Please upload a JPG, PNG or WebP image.' },
        { status: 400 },
      )
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { success: false, message: 'Image must be 8 MB or smaller.' },
        { status: 400 },
      )
    }
    uploadFile = file
  }

  // 1. Create the lead-inquiry. If this fails the enquiry is lost → error.
  let leadId: number | null = null
  try {
    const res = await fetch(`${STRAPI_URL}/api/lead-inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeader() },
      body: JSON.stringify({
        data: {
          name,
          email,
          phone: phone || undefined,
          serviceInterest: 'Made to Measure — Suit Reference',
          message:
            message ||
            'Customer submitted a reference photo for a made-to-measure suit.',
          source: 'suit-reference',
        },
      }),
    })
    if (!res.ok) throw new Error(`lead create failed (${res.status})`)
    const created = await res.json()
    leadId = created?.data?.id ?? null
  } catch (e) {
    console.error('Suit-reference lead save failed:', e)
    return NextResponse.json(
      {
        success: false,
        message:
          'We could not submit your request right now. Please try again or call us.',
      },
      { status: 502 },
    )
  }

  // 2. Upload the photo attached to the lead (best-effort — the enquiry is
  //    already recorded, so a failed upload doesn't lose the lead).
  if (uploadFile && leadId) {
    try {
      const upload = new FormData()
      upload.append('files', uploadFile, uploadFile.name || 'reference.jpg')
      upload.append('ref', 'api::lead-inquiry.lead-inquiry')
      upload.append('refId', String(leadId))
      upload.append('field', 'referenceImage')
      const res = await fetch(`${STRAPI_URL}/api/upload`, {
        method: 'POST',
        headers: { ...authHeader() }, // let fetch set the multipart boundary
        body: upload,
      })
      if (!res.ok) {
        console.error('Suit-reference image upload failed:', res.status)
      }
    } catch (e) {
      console.error('Suit-reference image upload error:', e)
    }
  }

  // 3. Notify the team (best-effort).
  try {
    await sendContactAdminNotification({
      name,
      email,
      phone: phone || undefined,
      serviceInterest: 'Made to Measure — Suit Reference',
      message:
        (message || 'Reference photo submitted.') +
        (uploadFile ? ' [Reference photo attached in Strapi]' : ''),
    })
  } catch (e) {
    console.error('Suit-reference notification failed:', e)
  }

  return NextResponse.json({
    success: true,
    message:
      "Thank you! We've received your reference and will be in touch within 24 hours.",
  })
}
