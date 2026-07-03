import { SUIT_FITS } from '@/lib/constants'
import OptionGrid from './OptionGrid'
import type { StepProps } from './stepProps'
import type { SuitFit } from '@/lib/types'

export default function StepFit({ state, update }: StepProps) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">Choose Your Fit</h2>
      <p className="mt-1 text-sm text-ink/60">
        How would you like your suit to sit on the body?
      </p>
      <div className="mt-6">
        <OptionGrid
          options={SUIT_FITS}
          value={state.fit}
          onChange={(id) => update({ fit: id as SuitFit })}
        />
      </div>
    </div>
  )
}
