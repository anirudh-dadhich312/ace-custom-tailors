import twilio from 'twilio'

// Lazy singleton so a missing credential doesn't crash `next build`.
let _client: ReturnType<typeof twilio> | null = null
function getClient() {
  if (!_client) {
    _client = twilio(
      process.env.TWILIO_ACCOUNT_SID as string,
      process.env.TWILIO_AUTH_TOKEN as string,
    )
  }
  return _client
}

// True only when all three Twilio settings are present. When false, SMS senders
// no-op (logged) instead of calling Twilio with placeholder creds and throwing.
function smsReady(): boolean {
  return Boolean(
    process.env.TWILIO_ACCOUNT_SID &&
      process.env.TWILIO_AUTH_TOKEN &&
      process.env.TWILIO_PHONE_NUMBER,
  )
}

export async function sendAppointmentReminder(data: {
  phone: string
  customerName: string
  serviceType: string
  date: string
  time: string
}) {
  if (!smsReady()) {
    console.warn('[sms] skipped — Twilio env vars not set')
    return
  }
  if (!data.phone) {
    console.warn('[sms] skipped — no recipient phone')
    return
  }
  try {
    await getClient().messages.create({
      body: `Hi ${data.customerName}, reminder: your ${data.serviceType} appointment at Ace Custom Tailors is tomorrow at ${data.time}. Questions? Call us. Reply STOP to unsubscribe.`,
      from: process.env.TWILIO_PHONE_NUMBER as string,
      to: data.phone,
    })
  } catch (e) {
    console.error('[sms] send failed:', e)
  }
}
