import twilio from 'twilio'

// Lazy singleton so a missing credential doesn't crash `next build`.
let _client: ReturnType<typeof twilio> | null = null
function getClient() {
  if (!_client) {
    _client = twilio(
      process.env.TWILIO_ACCOUNT_SID || 'AC_placeholder',
      process.env.TWILIO_AUTH_TOKEN || 'placeholder'
    )
  }
  return _client
}

export async function sendAppointmentReminder(data: {
  phone: string
  customerName: string
  serviceType: string
  date: string
  time: string
}) {
  await getClient().messages.create({
    body: `Hi ${data.customerName}, reminder: your ${data.serviceType} appointment at Ace Custom Tailors is tomorrow at ${data.time}. Questions? Call us. Reply STOP to unsubscribe.`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: data.phone,
  })
}
