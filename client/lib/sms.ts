import twilio from 'twilio'

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

export async function sendAppointmentReminder(data: {
  phone: string
  customerName: string
  serviceType: string
  date: string
  time: string
}) {
  await client.messages.create({
    body: `Hi ${data.customerName}, reminder: your ${data.serviceType} appointment at Ace Custom Tailors is tomorrow at ${data.time}. Questions? Call us. Reply STOP to unsubscribe.`,
    from: process.env.TWILIO_PHONE_NUMBER,
    to: data.phone,
  })
}
