import { SUIT_FABRICS } from '@/lib/constants'
import OptionGrid from './OptionGrid'
import type { StepProps } from './stepProps'

export default function StepFabric({ state, update }: StepProps) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">
        Choose Your Fabric
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        Select the material that suits your style and the season.
      </p>
      <div className="mt-6">
        <OptionGrid
          options={SUIT_FABRICS}
          value={state.fabric}
          onChange={(id) => update({ fabric: id })}
        />
      </div>
    </div>
  )
}
