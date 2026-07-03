import { SUIT_STYLES } from '@/lib/constants'
import OptionGrid from './OptionGrid'
import type { StepProps } from './stepProps'
import type { SuitStyle } from '@/lib/types'

export default function StepStyle({ state, update }: StepProps) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">
        Jacket Style
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        Single-breasted is versatile and classic; double-breasted makes a bolder
        statement.
      </p>
      <div className="mt-6">
        <OptionGrid
          options={SUIT_STYLES}
          value={state.style}
          onChange={(id) => update({ style: id as SuitStyle })}
          columns={2}
        />
      </div>
    </div>
  )
}
