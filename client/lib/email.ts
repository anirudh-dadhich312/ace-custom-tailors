import { Resend } from 'resend'

// Lazy singleton: instantiating Resend at module load throws if the key is
// missing, which breaks `next build` (page-data collection imports this file).
// Create it only when an email is actually sent.
let _resend: Resend | null = null
function getResend(): Resend {
  if (!_resend) {
    _resend = new Resend(process.env.RESEND_API_KEY as string)
  }
  return _resend
}

// True only when the email provider AND a recipient inbox are configured. When
// false, senders no-op (logged) instead of calling the provider with a bogus
// key and throwing — so form submissions still succeed without email set up.
function emailReady(): boolean {
  return Boolean(process.env.RESEND_API_KEY)
}

// Wrap every provider call so a missing key or a provider error never crashes
// the calling request handler.
async function safeSend(
  label: string,
  payload: Parameters<Resend['emails']['send']>[0],
): Promise<void> {
  if (!emailReady()) {
    console.warn(`[email] skipped (${label}) — RESEND_API_KEY not set`)
    return
  }
  try {
    await getResend().emails.send(payload)
  } catch (e) {
    console.error(`[email] send failed (${label}):`, e)
  }
}

const FROM = 'Ace Custom Tailors <no-reply@acecustomtailors.com>'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'acecustomtailors@yahoo.com'

// Escape user-supplied values before interpolating them into email HTML. Every
// field below originates from a public form POST; without escaping, a submitter
// could inject markup (phishing links, tracking pixels, spoofed content) into
// the admin inbox and customer confirmations, all sent from the trusted sender.
function esc(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function sendAppointmentConfirmation(data: {
  customerEmail: string
  customerName: string
  serviceType: string
  date: string
  time: string
}) {
  await safeSend('email', {
    from: FROM,
    to: data.customerEmail,
    subject: 'Appointment Confirmed — Ace Custom Tailors',
    html: `
      <h2>Your appointment is confirmed!</h2>
      <p>Hi ${esc(data.customerName)},</p>
      <p>We have received your appointment request.</p>
      <ul>
        <li><strong>Service:</strong> ${esc(data.serviceType)}</li>
        <li><strong>Date:</strong> ${esc(data.date)}</li>
        <li><strong>Time:</strong> ${esc(data.time)}</li>
      </ul>
      <p>We will confirm your slot within 24 hours.</p>
      <p>— Ace Custom Tailors, Louisville KY</p>
    `,
  })
}

export async function sendAppointmentAdminNotification(data: {
  firstName: string
  lastName: string
  email: string
  phone: string
  serviceType: string
  preferredDate: string
  preferredTime: string
  notes?: string
}) {
  await safeSend('email', {
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `New Appointment — ${data.serviceType} — ${data.preferredDate}`,
    html: `
      <h2>New Appointment Booking</h2>
      <p><strong>Name:</strong> ${esc(data.firstName)} ${esc(data.lastName)}</p>
      <p><strong>Email:</strong> ${esc(data.email)}</p>
      <p><strong>Phone:</strong> ${esc(data.phone)}</p>
      <p><strong>Service:</strong> ${esc(data.serviceType)}</p>
      <p><strong>Date:</strong> ${esc(data.preferredDate)}</p>
      <p><strong>Time:</strong> ${esc(data.preferredTime)}</p>
      <p><strong>Notes:</strong> ${esc(data.notes || 'None')}</p>
    `,
  })
}

export async function sendSuitOrderConfirmation(data: {
  customerEmail: string
  customerName: string
  fabric: string
  style: string
  lapel: string
  buttons: string
  lining: string
  fit: string
}) {
  await safeSend('email', {
    from: FROM,
    to: data.customerEmail,
    subject: 'Your Custom Suit Order — Ace Custom Tailors',
    html: `
      <h2>Thank you for your custom suit order!</h2>
      <p>Hi ${esc(data.customerName)},</p>
      <p>We have received your suit configuration and will be in touch
         within 24 hours to confirm details and next steps.</p>
      <h3>Your Order Summary:</h3>
      <ul>
        <li><strong>Fabric:</strong> ${esc(data.fabric)}</li>
        <li><strong>Style:</strong> ${esc(data.style)}</li>
        <li><strong>Lapel:</strong> ${esc(data.lapel)}</li>
        <li><strong>Buttons:</strong> ${esc(data.buttons)}</li>
        <li><strong>Lining:</strong> ${esc(data.lining)}</li>
        <li><strong>Fit:</strong> ${esc(data.fit)}</li>
      </ul>
      <p>— Ace Custom Tailors, Louisville KY</p>
    `,
  })
}

export async function sendSuitOrderAdminNotification(data: {
  customerName: string
  customerEmail: string
  customerPhone?: string
  fabric: string
  style: string
  lapel: string
  buttons: string
  lining: string
  fit: string
  totalPrice: number
  additionalNotes?: string
}) {
  await safeSend('email', {
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `New Custom Suit Order — ${data.customerName}`,
    html: `
      <h2>New Custom Suit Order</h2>
      <p><strong>Name:</strong> ${esc(data.customerName)}</p>
      <p><strong>Email:</strong> ${esc(data.customerEmail)}</p>
      <p><strong>Phone:</strong> ${esc(data.customerPhone || 'Not provided')}</p>
      <h3>Configuration</h3>
      <ul>
        <li><strong>Fabric:</strong> ${esc(data.fabric)}</li>
        <li><strong>Style:</strong> ${esc(data.style)}</li>
        <li><strong>Lapel:</strong> ${esc(data.lapel)}</li>
        <li><strong>Buttons:</strong> ${esc(data.buttons)}</li>
        <li><strong>Lining:</strong> ${esc(data.lining)}</li>
        <li><strong>Fit:</strong> ${esc(data.fit)}</li>
      </ul>
      <p><strong>Estimated Total:</strong> $${esc(data.totalPrice)}</p>
      <p><strong>Notes:</strong> ${esc(data.additionalNotes || 'None')}</p>
    `,
  })
}

export async function sendAbandonedSuitFollowUp(data: {
  customerEmail: string
  customerName: string
}) {
  await safeSend('email', {
    from: FROM,
    to: data.customerEmail,
    subject: 'You left something behind — your custom suit',
    html: `
      <h2>Your custom suit is waiting</h2>
      <p>Hi ${esc(data.customerName)},</p>
      <p>We noticed you started designing your custom suit but did not
         complete your order. Your design has been saved.</p>
      <p>
        <a href="${process.env.NEXT_PUBLIC_SITE_URL}/build-your-suit">
          Complete Your Order
        </a>
      </p>
      <p>Questions? Call us or reply to this email.</p>
      <p>— Ace Custom Tailors, Louisville KY</p>
    `,
  })
}

export async function sendRentalAdminNotification(data: {
  customerName: string
  customerEmail: string
  customerPhone?: string
  eventDate: string
  eventType: string
  tuxedoStyle: string
  shirtStyle: string
  accessories: string[]
  rentalStartDate: string
  rentalEndDate: string
}) {
  await safeSend('email', {
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `New Rental Enquiry — ${data.eventType} — ${data.eventDate}`,
    html: `
      <h2>New Tuxedo Rental Enquiry</h2>
      <p><strong>Name:</strong> ${esc(data.customerName)}</p>
      <p><strong>Email:</strong> ${esc(data.customerEmail)}</p>
      <p><strong>Phone:</strong> ${esc(data.customerPhone || 'Not provided')}</p>
      <p><strong>Event:</strong> ${esc(data.eventType)} on ${esc(data.eventDate)}</p>
      <p><strong>Tuxedo Style:</strong> ${esc(data.tuxedoStyle)}</p>
      <p><strong>Shirt Style:</strong> ${esc(data.shirtStyle)}</p>
      <p><strong>Accessories:</strong> ${
        data.accessories.length
          ? esc(data.accessories.join(', '))
          : 'None'
      }</p>
      <p><strong>Rental Period:</strong> ${esc(data.rentalStartDate)} → ${esc(
        data.rentalEndDate,
      )}</p>
    `,
  })
}

export async function sendContactAdminNotification(data: {
  name: string
  email: string
  phone?: string
  serviceInterest?: string
  message: string
}) {
  await safeSend('email', {
    from: FROM,
    to: ADMIN_EMAIL,
    replyTo: data.email,
    subject: `New Contact Message — ${data.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${esc(data.name)}</p>
      <p><strong>Email:</strong> ${esc(data.email)}</p>
      <p><strong>Phone:</strong> ${esc(data.phone || 'Not provided')}</p>
      <p><strong>Service Interest:</strong> ${esc(
        data.serviceInterest || 'Not specified',
      )}</p>
      <p><strong>Message:</strong></p>
      <p>${esc(data.message)}</p>
    `,
  })
}

export async function sendContactAutoReply(data: {
  name: string
  email: string
}) {
  await safeSend('email', {
    from: FROM,
    to: data.email,
    subject: 'We received your message — Ace Custom Tailors',
    html: `
      <h2>Thank you for reaching out!</h2>
      <p>Hi ${esc(data.name)},</p>
      <p>We have received your message and will respond within 24 hours.</p>
      <p>— Ace Custom Tailors, Louisville KY</p>
    `,
  })
}
