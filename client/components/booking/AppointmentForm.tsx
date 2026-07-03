'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import { SERVICE_TYPES, TIME_SLOTS } from '@/lib/constants'
import { todayISO } from '@/lib/utils'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const initial = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  serviceType: '',
  preferredDate: '',
  preferredTime: '',
  notes: '',
}

export default function AppointmentForm() {
  const [form, setForm] = useState(initial)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const set = (key: keyof typeof form, value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus('submitting')
    setMessage('')
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Could not book appointment.')
      }
      setStatus('success')
      setMessage(
        data.message || 'Appointment booked! Check your email for confirmation.'
      )
      setForm(initial)
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-black/10 bg-white p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
          <svg
            className="h-7 w-7 text-gold"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4.5 12.75l6 6 9-13.5"
            />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold text-ink">
          Appointment Requested
        </h3>
        <p className="mt-2 text-sm text-ink/60">{message}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-6 rounded-btn border border-ink px-6 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-white"
        >
          Book Another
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
          label="First Name"
          name="firstName"
          required
          value={form.firstName}
          onChange={(e) => set('firstName', e.target.value)}
        />
        <Input
          label="Last Name"
          name="lastName"
          required
          value={form.lastName}
          onChange={(e) => set('lastName', e.target.value)}
        />
        <Input
          label="Email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => set('email', e.target.value)}
        />
        <Input
          label="Phone"
          name="phone"
          type="tel"
          required
          value={form.phone}
          onChange={(e) => set('phone', e.target.value)}
        />
      </div>

      <div className="mt-4">
        <Select
          label="Service Type"
          name="serviceType"
          required
          placeholder="Select a service…"
          value={form.serviceType}
          onChange={(e) => set('serviceType', e.target.value)}
          options={SERVICE_TYPES.map((s) => ({ value: s.id, label: s.label }))}
        />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Input
          label="Preferred Date"
          name="preferredDate"
          type="date"
          required
          min={todayISO()}
          value={form.preferredDate}
          onChange={(e) => set('preferredDate', e.target.value)}
        />
        <Select
          label="Preferred Time"
          name="preferredTime"
          required
          placeholder="Select a time…"
          value={form.preferredTime}
          onChange={(e) => set('preferredTime', e.target.value)}
          options={TIME_SLOTS.map((t) => ({ value: t, label: t }))}
        />
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <label htmlFor="notes" className="text-sm font-medium text-slate-700">
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={4}
          value={form.notes}
          onChange={(e) => set('notes', e.target.value)}
          placeholder="Tell us anything that will help us prepare…"
          className="w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm text-ink placeholder:text-slate-400 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        />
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
        {status === 'submitting' ? 'Booking…' : 'Book Appointment'}
      </button>
    </form>
  )
}
