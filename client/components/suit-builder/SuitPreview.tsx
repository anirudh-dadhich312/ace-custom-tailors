import {
  SUIT_FABRICS,
  SUIT_STYLES,
  SUIT_LAPELS,
  SUIT_BUTTONS,
  SUIT_LININGS,
  SUIT_FITS,
} from '@/lib/constants'
import { calculatePrice, type BuilderState } from '@/lib/suit-builder'
import { formatPrice } from '@/lib/utils'

interface SuitPreviewProps {
  state: BuilderState
}

function labelOf(
  list: readonly { id: string; label: string }[],
  id: string | null
) {
  return id ? list.find((o) => o.id === id)?.label ?? null : null
}

export default function SuitPreview({ state }: SuitPreviewProps) {
  const rows = [
    { label: 'Fabric', value: labelOf(SUIT_FABRICS, state.fabric) },
    { label: 'Style', value: labelOf(SUIT_STYLES, state.style) },
    { label: 'Lapel', value: labelOf(SUIT_LAPELS, state.lapel) },
    { label: 'Buttons', value: labelOf(SUIT_BUTTONS, state.buttons) },
    { label: 'Lining', value: labelOf(SUIT_LININGS, state.lining) },
    { label: 'Fit', value: labelOf(SUIT_FITS, state.fit) },
  ]

  return (
    <div className="sticky top-24 rounded-lg border border-black/10 bg-white p-6">
      <h3 className="font-display text-lg font-bold text-ink">Your Suit</h3>

      {/* Visual placeholder */}
      <div className="mt-4 flex aspect-[3/4] items-center justify-center rounded-lg bg-gradient-to-b from-cream to-sand">
        <svg
          className="h-24 w-24 text-gold/40"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M16 3l-4 3-4-3-5 3v15h18V6l-5-3zm-4 5.5L15 6l3 1.8V19H6V7.8L9 6l3 2.5z" />
        </svg>
      </div>

      <dl className="mt-5 space-y-2.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between text-sm">
            <dt className="text-ink/50">{r.label}</dt>
            <dd
              className={
                r.value ? 'font-medium text-ink' : 'text-ink/30'
              }
            >
              {r.value ?? 'Not selected'}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4">
        <span className="text-sm text-ink/60">Est. Total</span>
        <span className="font-display text-xl font-bold text-ink">
          {formatPrice(calculatePrice(state))}
        </span>
      </div>
    </div>
  )
}
