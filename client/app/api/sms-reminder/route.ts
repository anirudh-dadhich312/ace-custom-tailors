import { NextResponse } from 'next/server'
import { strapiGet, strapiPut } from '@/lib/strapi'
import { sendAppointmentReminder } from '@/lib/sms'

// Returns tomorrow's date as yyyy-mm-dd (server timezone).
function tomorrowISO(): string {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return d.toISOString().split('T')[0]
}

interface StrapiAppointment {
  id: number
  attributes: {
    firstName: string
    lastName: string
    phone: string
    serviceType: string
    preferredDate: string
    preferredTime: string
    smsReminderSent: boolean
  }
}

// Called daily by Vercel Cron. Protected by CRON_SECRET. Fails CLOSED: if the
// secret isn't configured the endpoint refuses to run rather than exposing an
// unauthenticated SMS-trigger (spam / cost / reminder-suppression) to the world.
export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET
  if (!secret) {
    return NextResponse.json(
      { success: false, message: 'CRON_SECRET is not configured.' },
      { status: 503 }
    )
  }
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${secret}`) {
    return NextResponse.json(
      { success: false, message: 'Unauthorized' },
      { status: 401 }
    )
  }

  const date = tomorrowISO()
  let appointments: StrapiAppointment[] = []
  try {
    const res = await strapiGet(
      `appointments?filters[preferredDate][$eq]=${date}&filters[smsReminderSent][$eq]=false&pagination[pageSize]=100`,
      { revalidate: 0 }
    )
    appointments = res?.data ?? []
  } catch (e) {
    console.error('SMS reminder: Strapi fetch failed:', e)
    return NextResponse.json(
      { success: false, message: 'Could not fetch appointments.' },
      { status: 500 }
    )
  }

  let sent = 0
  for (const appt of appointments) {
    const a = appt.attributes
    try {
      await sendAppointmentReminder({
        phone: a.phone,
        customerName: a.firstName,
        serviceType: a.serviceType,
        date: a.preferredDate,
        time: a.preferredTime,
      })
      await strapiPut(`appointments/${appt.id}`, { smsReminderSent: true })
      sent++
    } catch (e) {
      console.error(`SMS reminder failed for appointment ${appt.id}:`, e)
    }
  }

  return NextResponse.json({ success: true, sent })
}
