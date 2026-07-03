'use client'

import { useEffect } from 'react'

// Loads the Tawk.to live chat widget after hydration so it never blocks the
// main thread / Lighthouse. No-op if env vars are not configured.
export default function TawkChat() {
  useEffect(() => {
    const propertyId = process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID
    const widgetId = process.env.NEXT_PUBLIC_TAWK_WIDGET_ID
    if (!propertyId || !widgetId) return

    // Avoid double-injection on client navigations.
    if (document.getElementById('tawk-script')) return

    const w = window as unknown as {
      Tawk_API?: Record<string, unknown>
      Tawk_LoadStart?: Date
    }
    w.Tawk_API = w.Tawk_API || {}
    w.Tawk_LoadStart = new Date()

    const script = document.createElement('script')
    script.id = 'tawk-script'
    script.async = true
    script.src = `https://embed.tawk.to/${propertyId}/${widgetId}`
    script.charset = 'UTF-8'
    script.setAttribute('crossorigin', '*')
    document.body.appendChild(script)
  }, [])

  return null
}
