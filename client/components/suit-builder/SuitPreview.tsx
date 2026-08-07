import {
  SUIT_FABRICS,
  SUIT_COLORS,
  SUIT_STYLES,
  SUIT_LAPELS,
  SUIT_BUTTONS,
  SUIT_LININGS,
  SUIT_FITS,
} from '@/lib/constants'
import { calculatePrice, type BuilderState } from '@/lib/suit-builder'
import { formatPrice } from '@/lib/utils'
import SuitFigure from './SuitFigure'

interface SuitPreviewProps {
  state: BuilderState
}

// Representative colour per fabric (mirrors SuitFigure's palette).
const FABRIC_SWATCH: Record<string, string> = {
  wool: '#3B4A5A',
  linen: '#C8B58B',
  cotton: '#6E7F8D',
  'cashmere-blend': '#5C4A55',
  tweed: '#6B6046',
  velvet: '#4A2C4D',
  seersucker: '#8FA9C4',
}

function labelOf(
  list: readonly { id: string; label: string }[],
  id: string | null
) {
  return id ? list.find((o) => o.id === id)?.label ?? null : null
}

export default function SuitPreview({ state }: SuitPreviewProps) {
  const colorOpt = state.fabricColor
    ? SUIT_COLORS.find((c) => c.id === state.fabricColor)
    : undefined
  const rows = [
    {
      label: 'Colour',
      value: colorOpt?.label ?? null,
      swatch: colorOpt?.hex,
    },
    {
      label: 'Fabric',
      value: labelOf(SUIT_FABRICS, state.fabric),
      swatch: state.fabric ? FABRIC_SWATCH[state.fabric] : undefined,
    },
    { label: 'Style', value: labelOf(SUIT_STYLES, state.style) },
    { label: 'Lapel', value: labelOf(SUIT_LAPELS, state.lapel) },
    { label: 'Buttons', value: labelOf(SUIT_BUTTONS, state.buttons) },
    { label: 'Lining', value: labelOf(SUIT_LININGS, state.lining) },
    { label: 'Fit', value: labelOf(SUIT_FITS, state.fit) },
  ]

  return (
    <div className="sticky top-24 rounded-lg border border-black/10 bg-white p-6">
      <h3 className="font-display text-lg font-bold text-ink">Your Suit</h3>

      {/* Live suit visual — reflects the current selections. */}
      <div className="mt-4 flex aspect-[3/4] items-center justify-center rounded-lg bg-gradient-to-b from-cream to-sand p-4">
        {state.fabricColor || state.fabric ? (
          <SuitFigure state={state} />
        ) : (
          <div className="flex flex-col items-center gap-2 text-center">
            <svg
              className="h-20 w-20 text-gold/40"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M16 3l-4 3-4-3-5 3v15h18V6l-5-3zm-4 5.5L15 6l3 1.8V19H6V7.8L9 6l3 2.5z" />
            </svg>
            <span className="text-xs text-ink/40">
              Pick a colour to preview your suit
            </span>
          </div>
        )}
      </div>

      <dl className="mt-5 space-y-2.5">
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between text-sm">
            <dt className="text-ink/50">{r.label}</dt>
            <dd
              className={
                r.value
                  ? 'flex items-center gap-2 font-medium text-ink'
                  : 'text-ink/30'
              }
            >
              {'swatch' in r && r.swatch && (
                <span
                  className="inline-block h-3 w-3 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: r.swatch }}
                  aria-hidden="true"
                />
              )}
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
