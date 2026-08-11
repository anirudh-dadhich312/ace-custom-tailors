import { NextResponse } from 'next/server'
import { strapiGet, strapiPut } from '@/lib/strapi'
import { sendAppointmentReminder } from '@/lib/sms'

// Returns tomorrow's LOCAL date as yyyy-mm-dd. Uses local date parts (not
// toISOString/UTC) so it matches how appointment dates are stored and doesn't
// drift by a day across the UTC boundary.
function tomorrowISO(): string {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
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
  let failed = 0
  for (const appt of appointments) {
    // Handle both the v4 nested (`attributes`) and flattened entity shapes.
    const a = appt.attributes ?? appt
    try {
      const ok = await sendAppointmentReminder({
        phone: a.phone,
        customerName: a.firstName,
        serviceType: a.serviceType,
        date: a.preferredDate,
        time: a.preferredTime,
      })
      if (ok) {
        // Mark as sent ONLY after a genuine send, so a transient Twilio failure
        // (sendAppointmentReminder returns false without throwing) leaves the
        // flag false and the next run retries — rather than permanently
        // suppressing the reminder. Worst case here is a rare duplicate if this
        // flag write fails after a successful send, which is preferable to a
        // silently-dropped reminder.
        await strapiPut(`appointments/${appt.id}`, { smsReminderSent: true })
        sent++
      } else {
        failed++
      }
    } catch (e) {
      failed++
      console.error(`SMS reminder failed for appointment ${appt.id}:`, e)
    }
  }

  return NextResponse.json({ success: true, sent, failed })
}
