import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM = 'Ace Custom Tailors <no-reply@acecustomtailors.com>'

export async function sendAppointmentConfirmation(data: {
  customerEmail: string
  customerName: string
  serviceType: string
  date: string
  time: string
}) {
  await resend.emails.send({
    from: FROM,
    to: data.customerEmail,
    subject: 'Appointment Confirmed — Ace Custom Tailors',
    html: `
      <h2>Your appointment is confirmed!</h2>
      <p>Hi ${data.customerName},</p>
      <p>We have received your appointment request.</p>
      <ul>
        <li><strong>Service:</strong> ${data.serviceType}</li>
        <li><strong>Date:</strong> ${data.date}</li>
        <li><strong>Time:</strong> ${data.time}</li>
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
  await resend.emails.send({
    from: FROM,
    to: process.env.ADMIN_EMAIL!,
    subject: `New Appointment — ${data.serviceType} — ${data.preferredDate}`,
    html: `
      <h2>New Appointment Booking</h2>
      <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Service:</strong> ${data.serviceType}</p>
      <p><strong>Date:</strong> ${data.preferredDate}</p>
      <p><strong>Time:</strong> ${data.preferredTime}</p>
      <p><strong>Notes:</strong> ${data.notes || 'None'}</p>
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
  await resend.emails.send({
    from: FROM,
    to: data.customerEmail,
    subject: 'Your Custom Suit Order — Ace Custom Tailors',
    html: `
      <h2>Thank you for your custom suit order!</h2>
      <p>Hi ${data.customerName},</p>
      <p>We have received your suit configuration and will be in touch
         within 24 hours to confirm details and next steps.</p>
      <h3>Your Order Summary:</h3>
      <ul>
        <li><strong>Fabric:</strong> ${data.fabric}</li>
        <li><strong>Style:</strong> ${data.style}</li>
        <li><strong>Lapel:</strong> ${data.lapel}</li>
        <li><strong>Buttons:</strong> ${data.buttons}</li>
        <li><strong>Lining:</strong> ${data.lining}</li>
        <li><strong>Fit:</strong> ${data.fit}</li>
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
  await resend.emails.send({
    from: FROM,
    to: process.env.ADMIN_EMAIL!,
    subject: `New Custom Suit Order — ${data.customerName}`,
    html: `
      <h2>New Custom Suit Order</h2>
      <p><strong>Name:</strong> ${data.customerName}</p>
      <p><strong>Email:</strong> ${data.customerEmail}</p>
      <p><strong>Phone:</strong> ${data.customerPhone || 'Not provided'}</p>
      <h3>Configuration</h3>
      <ul>
        <li><strong>Fabric:</strong> ${data.fabric}</li>
        <li><strong>Style:</strong> ${data.style}</li>
        <li><strong>Lapel:</strong> ${data.lapel}</li>
        <li><strong>Buttons:</strong> ${data.buttons}</li>
        <li><strong>Lining:</strong> ${data.lining}</li>
        <li><strong>Fit:</strong> ${data.fit}</li>
      </ul>
      <p><strong>Estimated Total:</strong> $${data.totalPrice}</p>
      <p><strong>Notes:</strong> ${data.additionalNotes || 'None'}</p>
    `,
  })
}

export async function sendAbandonedSuitFollowUp(data: {
  customerEmail: string
  customerName: string
}) {
  await resend.emails.send({
    from: FROM,
    to: data.customerEmail,
    subject: 'You left something behind — your custom suit',
    html: `
      <h2>Your custom suit is waiting</h2>
      <p>Hi ${data.customerName},</p>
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
  await resend.emails.send({
    from: FROM,
    to: process.env.ADMIN_EMAIL!,
    subject: `New Rental Enquiry — ${data.eventType} — ${data.eventDate}`,
    html: `
      <h2>New Tuxedo Rental Enquiry</h2>
      <p><strong>Name:</strong> ${data.customerName}</p>
      <p><strong>Email:</strong> ${data.customerEmail}</p>
      <p><strong>Phone:</strong> ${data.customerPhone || 'Not provided'}</p>
      <p><strong>Event:</strong> ${data.eventType} on ${data.eventDate}</p>
      <p><strong>Tuxedo Style:</strong> ${data.tuxedoStyle}</p>
      <p><strong>Shirt Style:</strong> ${data.shirtStyle}</p>
      <p><strong>Accessories:</strong> ${
        data.accessories.length ? data.accessories.join(', ') : 'None'
      }</p>
      <p><strong>Rental Period:</strong> ${data.rentalStartDate} → ${
        data.rentalEndDate
      }</p>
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
  await resend.emails.send({
    from: FROM,
    to: process.env.ADMIN_EMAIL!,
    replyTo: data.email,
    subject: `New Contact Message — ${data.name}`,
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p>
      <p><strong>Service Interest:</strong> ${
        data.serviceInterest || 'Not specified'
      }</p>
      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `,
  })
}

export async function sendContactAutoReply(data: {
  name: string
  email: string
}) {
  await resend.emails.send({
    from: FROM,
    to: data.email,
    subject: 'We received your message — Ace Custom Tailors',
    html: `
      <h2>Thank you for reaching out!</h2>
      <p>Hi ${data.name},</p>
      <p>We have received your message and will respond within 24 hours.</p>
      <p>— Ace Custom Tailors, Louisville KY</p>
    `,
  })
}
