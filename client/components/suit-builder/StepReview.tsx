import {
  SUIT_FABRICS,
  SUIT_COLORS,
  SUIT_STYLES,
  SUIT_LAPELS,
  SUIT_BUTTONS,
  SUIT_LININGS,
  SUIT_FITS,
} from '@/lib/constants'
import { calculatePrice } from '@/lib/suit-builder'
import { formatPrice } from '@/lib/utils'
import type { StepProps } from './stepProps'

function labelOf(
  list: readonly { id: string; label: string }[],
  id: string | null
) {
  return list.find((o) => o.id === id)?.label ?? '—'
}

export default function StepReview({ state }: StepProps) {
  const rows = [
    { label: 'Colour', value: labelOf(SUIT_COLORS, state.fabricColor) },
    { label: 'Fabric', value: labelOf(SUIT_FABRICS, state.fabric) },
    { label: 'Style', value: labelOf(SUIT_STYLES, state.style) },
    { label: 'Lapel', value: labelOf(SUIT_LAPELS, state.lapel) },
    { label: 'Buttons', value: labelOf(SUIT_BUTTONS, state.buttons) },
    { label: 'Lining', value: labelOf(SUIT_LININGS, state.lining) },
    { label: 'Fit', value: labelOf(SUIT_FITS, state.fit) },
  ]

  const measurements = Object.entries(state.measurements).filter(
    ([, v]) => v && String(v).trim()
  )

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">
        Review Your Suit
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        Confirm your configuration below, then submit your order. We&rsquo;ll be
        in touch within 24 hours.
      </p>

      <dl className="mt-6 divide-y divide-black/5 rounded-lg border border-black/10">
        {rows.map((r) => (
          <div
            key={r.label}
            className="flex items-center justify-between px-4 py-3"
          >
            <dt className="text-sm text-ink/60">{r.label}</dt>
            <dd className="text-sm font-semibold text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>

      {measurements.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-2 font-display text-base font-bold text-ink">
            Measurements
          </h3>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {measurements.map(([k, v]) => (
              <div
                key={k}
                className="rounded border border-black/10 px-3 py-2 text-sm"
              >
                <span className="capitalize text-ink/60">
                  {k.replace(/([A-Z])/g, ' $1')}:
                </span>{' '}
                <span className="font-medium text-ink">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {state.additionalNotes && (
        <div className="mt-6">
          <h3 className="mb-1 font-display text-base font-bold text-ink">
            Notes
          </h3>
          <p className="text-sm text-ink/70">{state.additionalNotes}</p>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between rounded-lg bg-cream px-5 py-4">
        <span className="text-sm font-medium text-ink/70">
          Estimated Total
        </span>
        <span className="font-display text-2xl font-bold text-ink">
          {formatPrice(calculatePrice(state))}
        </span>
      </div>
      <p className="mt-2 text-xs text-ink/50">
        Final pricing confirmed after consultation. Estimate based on selected
        options.
      </p>
    </div>
  )
}
