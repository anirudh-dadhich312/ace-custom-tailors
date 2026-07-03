import { SUIT_LAPELS, SUIT_BUTTONS, SUIT_LININGS } from '@/lib/constants'
import OptionGrid from './OptionGrid'
import type { StepProps } from './stepProps'
import type { SuitLapel, SuitButtons, SuitLining } from '@/lib/types'

export default function StepDetails({ state, update }: StepProps) {
  return (
    <div className="space-y-10">
      <div>
        <h2 className="font-display text-2xl font-bold text-ink">Lapel</h2>
        <p className="mt-1 text-sm text-ink/60">Choose your lapel style.</p>
        <div className="mt-6">
          <OptionGrid
            options={SUIT_LAPELS}
            value={state.lapel}
            onChange={(id) => update({ lapel: id as SuitLapel })}
          />
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-ink">Buttons</h2>
        <p className="mt-1 text-sm text-ink/60">
          Select the number of front buttons.
        </p>
        <div className="mt-6">
          <OptionGrid
            options={SUIT_BUTTONS}
            value={state.buttons}
            onChange={(id) => update({ buttons: id as SuitButtons })}
          />
        </div>
      </div>

      <div>
        <h2 className="font-display text-2xl font-bold text-ink">Lining</h2>
        <p className="mt-1 text-sm text-ink/60">
          Full lining is structured and warm; unlined is light and breathable.
        </p>
        <div className="mt-6">
          <OptionGrid
            options={SUIT_LININGS}
            value={state.lining}
            onChange={(id) => update({ lining: id as SuitLining })}
          />
        </div>
      </div>
    </div>
  )
}
