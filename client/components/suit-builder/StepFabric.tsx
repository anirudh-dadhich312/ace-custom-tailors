import { SUIT_FABRICS, SUIT_COLORS } from '@/lib/constants'
import OptionGrid from './OptionGrid'
import type { StepProps } from './stepProps'

export default function StepFabric({ state, update }: StepProps) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">
        Choose Your Fabric
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        Start with the colour shade you have in mind, then pick the material.
      </p>

      {/* Step A — colour shade first */}
      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/50">
          1. Colour Shade
        </h3>
        <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-5">
          {SUIT_COLORS.map((c) => {
            const selected = state.fabricColor === c.id
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => update({ fabricColor: c.id })}
                aria-pressed={selected}
                className={`flex flex-col items-center gap-2 rounded-lg border p-3 transition-all ${
                  selected
                    ? 'border-gold ring-1 ring-gold'
                    : 'border-black/10 hover:border-ink/30'
                }`}
              >
                <span
                  className="h-9 w-9 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-ink">{c.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Step B — fabric type, revealed after a colour is chosen */}
      {state.fabricColor && (
        <div className="mt-8">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-ink/50">
            2. Fabric Type
          </h3>
          <div className="mt-3">
            <OptionGrid
              options={SUIT_FABRICS}
              value={state.fabric}
              onChange={(id) => update({ fabric: id })}
            />
          </div>
        </div>
      )}
    </div>
  )
}
