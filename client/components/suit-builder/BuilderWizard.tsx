'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  INITIAL_BUILDER_STATE,
  BUILDER_STEPS,
  isStepComplete,
  calculatePrice,
  type BuilderState,
} from '@/lib/suit-builder'
import { cn } from '@/lib/utils'
import StepFabric from './StepFabric'
import StepStyle from './StepStyle'
import StepDetails from './StepDetails'
import StepFit from './StepFit'
import StepMeasurements from './StepMeasurements'
import StepCustomerInfo from './StepCustomerInfo'
import StepReview from './StepReview'
import SuitPreview from './SuitPreview'

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

export default function BuilderWizard() {
  const [step, setStep] = useState(0)
  const [state, setState] = useState<BuilderState>(INITIAL_BUILDER_STATE)
  const [submit, setSubmit] = useState<SubmitState>('idle')
  const [orderId, setOrderId] = useState<string | number | null>(null)
  const [error, setError] = useState<string | null>(null)

  const update = (patch: Partial<BuilderState>) =>
    setState((s) => ({ ...s, ...patch }))

  const current = BUILDER_STEPS[step]
  const isLast = step === BUILDER_STEPS.length - 1
  const canAdvance = isStepComplete(current.id, state)

  // Advance to the next step. When leaving the customer-info step, record a
  // "draft" so the abandoned-suit follow-up can re-engage if they don't submit.
  const advance = () => {
    if (!canAdvance) return
    if (current.id === 'info' && state.customerEmail) {
      // Best-effort beacon — never blocks the UI.
      fetch('/api/suit-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerEmail: state.customerEmail,
          customerName: state.customerName,
        }),
        keepalive: true,
      }).catch(() => {})
    }
    setStep((s) => s + 1)
  }

  const stepProps = { state, update }

  const renderStep = () => {
    switch (current.id) {
      case 'fabric':
        return <StepFabric {...stepProps} />
      case 'style':
        return <StepStyle {...stepProps} />
      case 'details':
        return <StepDetails {...stepProps} />
      case 'fit':
        return <StepFit {...stepProps} />
      case 'measurements':
        return <StepMeasurements {...stepProps} />
      case 'info':
        return <StepCustomerInfo {...stepProps} />
      case 'review':
        return <StepReview {...stepProps} />
    }
  }

  async function handleSubmit() {
    setSubmit('submitting')
    setError(null)
    try {
      const payload = {
        customerName: state.customerName,
        customerEmail: state.customerEmail,
        customerPhone: state.customerPhone || undefined,
        fabricColor: state.fabricColor,
        fabric: state.fabric,
        style: state.style,
        lapel: state.lapel,
        buttons: state.buttons,
        lining: state.lining,
        fit: state.fit,
        measurements: state.measurements,
        additionalNotes: state.additionalNotes || undefined,
        totalPrice: calculatePrice(state),
      }
      const res = await fetch('/api/suit-builder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Something went wrong.')
      }
      setOrderId(data.orderId ?? null)
      setSubmit('success')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Submission failed.')
      setSubmit('error')
    }
  }

  if (submit === 'success') {
    return (
      <div className="mx-auto max-w-xl rounded-lg border border-black/10 bg-white p-10 text-center">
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
        <h2 className="font-display text-2xl font-bold text-ink">
          Order Received!
        </h2>
        <p className="mt-2 text-ink/60">
          Thank you, {state.customerName.split(' ')[0] || 'there'}. We&rsquo;ve
          received your custom suit configuration
          {orderId ? ` (Order #${orderId})` : ''} and will reach out within 24
          hours.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="/shop"
            className="rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="rounded-btn border border-ink px-6 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-white"
          >
            Back Home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div>
        {/* Progress bar */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink/50">
            <span>
              Step {step + 1} of {BUILDER_STEPS.length}
            </span>
            <span>{current.label}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-black/5">
            <div
              className="h-full bg-gold transition-all duration-300"
              style={{
                width: `${((step + 1) / BUILDER_STEPS.length) * 100}%`,
              }}
            />
          </div>
          {/* Step pills */}
          <div className="mt-4 hidden flex-wrap gap-2 md:flex">
            {BUILDER_STEPS.map((s, i) => (
              <button
                key={s.id}
                onClick={() => i < step && setStep(i)}
                disabled={i > step}
                className={cn(
                  'rounded-full px-3 py-1 text-xs transition-colors',
                  i === step
                    ? 'bg-gold text-white'
                    : i < step
                      ? 'bg-gold/10 text-gold hover:bg-gold/20'
                      : 'bg-black/5 text-ink/40'
                )}
              >
                {i + 1}. {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="rounded-lg border border-black/10 bg-white p-6 lg:p-8">
          {renderStep()}
        </div>

        {error && (
          <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {/* Nav */}
        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="rounded-btn border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream disabled:opacity-40 disabled:hover:bg-transparent"
          >
            Back
          </button>

          {isLast ? (
            <button
              onClick={handleSubmit}
              disabled={submit === 'submitting'}
              className="rounded-btn bg-gold px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark disabled:opacity-60"
            >
              {submit === 'submitting' ? 'Submitting…' : 'Submit Order'}
            </button>
          ) : (
            <button
              onClick={advance}
              disabled={!canAdvance}
              className="rounded-btn bg-gold px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
            </button>
          )}
        </div>
      </div>

      {/* Live preview */}
      <div className="order-first lg:order-last">
        <SuitPreview state={state} />
      </div>
    </div>
  )
}
