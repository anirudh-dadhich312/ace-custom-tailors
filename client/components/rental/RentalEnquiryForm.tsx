'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { EVENT_TYPES } from '@/lib/constants'
import { todayISO } from '@/lib/utils'
import { cn } from '@/lib/utils'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const TUXEDO_STYLES = [
  'Classic Black Tuxedo',
  'Midnight Blue Tuxedo',
  'Slim Fit Tuxedo',
  'White Dinner Jacket',
  'Notch Lapel Tuxedo',
  'Peak Lapel Tuxedo',
]

const SHIRT_STYLES = [
  'Classic Wing Collar',
  'Spread Collar',
  'Pleated Front',
  'Plain Front',
]

const ACCESSORIES = [
  'Bow Tie',
  'Necktie',
  'Cummerbund',
  'Vest',
  'Pocket Square',
  'Cufflinks',
  'Suspenders',
  'Dress Shoes',
]

const initial = {
  customerName: '',
  customerEmail: '',
  customerPhone: '',
  eventDate: '',
  eventType: '',
  tuxedoStyle: '',
  shirtStyle: '',
  rentalStartDate: '',
  rentalEndDate: '',
}

export default function RentalEnquiryForm() {
  const [form, setForm] = useState(initial)
  const [accessories, setAccessories] = useState<string[]>([])
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const set = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  const toggleAccessory = (item: string) =>
    setAccessories((a) =>
      a.includes(item) ? a.filter((x) => x !== item) : [...a, item]
    )

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setMessage('')
    try {
      const payload = {
        ...form,
        customerPhone: form.customerPhone || undefined,
        accessories,
        measurements: {},
      }
      const res = await fetch('/api/rental', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not submit enquiry.')
      }
      setStatus('success')
      setMessage('Enquiry received! We will contact you to finalize details.')
      setForm(initial)
      setAccessories([])
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-black/10 bg-white p-8 text-center">
        <h3 className="font-display text-xl font-bold text-ink">
          Rental Enquiry Sent
        </h3>
        <p className="mt-2 text-sm text-ink/60">{message}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 rounded-btn border border-ink px-6 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-white"
        >
          Submit Another
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-black/10 bg-white p-6 lg:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="Full Name"
          name="customerName"
          required
          value={form.customerName}
          onChange={(e) => set('customerName', e.target.value)}
        />
        <Input
          label="Email"
          name="customerEmail"
          type="email"
          required
          value={form.customerEmail}
          onChange={(e) => set('customerEmail', e.target.value)}
        />
        <Input
          label="Phone"
          name="customerPhone"
          type="tel"
          value={form.customerPhone}
          onChange={(e) => set('customerPhone', e.target.value)}
        />
        <Input
          label="Event Date"
          name="eventDate"
          type="date"
          required
          min={todayISO()}
          value={form.eventDate}
          onChange={(e) => set('eventDate', e.target.value)}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Select
          label="Event Type"
          name="eventType"
          required
          placeholder="Select event type…"
          value={form.eventType}
          onChange={(e) => set('eventType', e.target.value)}
          options={EVENT_TYPES.map((t) => ({ value: t.id, label: t.label }))}
        />
        <Select
          label="Tuxedo Style"
          name="tuxedoStyle"
          required
          placeholder="Select a tuxedo style…"
          value={form.tuxedoStyle}
          onChange={(e) => set('tuxedoStyle', e.target.value)}
          options={TUXEDO_STYLES.map((s) => ({ value: s, label: s }))}
        />
        <Select
          label="Shirt Style"
          name="shirtStyle"
          required
          placeholder="Select a shirt style…"
          value={form.shirtStyle}
          onChange={(e) => set('shirtStyle', e.target.value)}
          options={SHIRT_STYLES.map((s) => ({ value: s, label: s }))}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Input
          label="Rental Start Date"
          name="rentalStartDate"
          type="date"
          required
          min={todayISO()}
          value={form.rentalStartDate}
          onChange={(e) => set('rentalStartDate', e.target.value)}
        />
        <Input
          label="Rental End Date"
          name="rentalEndDate"
          type="date"
          required
          min={form.rentalStartDate || todayISO()}
          value={form.rentalEndDate}
          onChange={(e) => set('rentalEndDate', e.target.value)}
        />
      </div>

      {/* Accessories */}
      <div className="mt-6">
        <p className="mb-2 text-sm font-medium text-slate-700">
          Accessories (optional)
        </p>
        <div className="flex flex-wrap gap-2">
          {ACCESSORIES.map((item) => {
            const active = accessories.includes(item)
            return (
              <button
                key={item}
                type="button"
                onClick={() => toggleAccessory(item)}
                className={cn(
                  'rounded-full border px-4 py-1.5 text-sm transition-colors',
                  active
                    ? 'border-gold bg-gold/10 text-gold'
                    : 'border-black/15 text-ink/70 hover:border-ink/40'
                )}
                aria-pressed={active}
              >
                {item}
              </button>
            )
          })}
        </div>
      </div>

      {status === 'error' && (
        <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="mt-6 w-full rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark disabled:opacity-60 sm:w-auto"
      >
        {status === 'submitting' ? 'Submitting…' : 'Submit Rental Enquiry'}
      </button>
    </form>
  )
}
