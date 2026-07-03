import Input from '@/components/ui/Input'
import type { StepProps } from './stepProps'
import type { Measurements } from '@/lib/types'

const FIELDS: { key: keyof Measurements; label: string; unit: string }[] = [
  { key: 'chest', label: 'Chest', unit: 'in' },
  { key: 'waist', label: 'Waist', unit: 'in' },
  { key: 'hips', label: 'Hips', unit: 'in' },
  { key: 'shoulders', label: 'Shoulders', unit: 'in' },
  { key: 'sleeveLength', label: 'Sleeve Length', unit: 'in' },
  { key: 'trouserWaist', label: 'Trouser Waist', unit: 'in' },
  { key: 'inseam', label: 'Inseam', unit: 'in' },
  { key: 'height', label: 'Height', unit: 'in' },
  { key: 'weight', label: 'Weight', unit: 'lbs' },
]

export default function StepMeasurements({ state, update }: StepProps) {
  const set = (key: keyof Measurements, value: string) =>
    update({ measurements: { ...state.measurements, [key]: value } })

  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink">
        Your Measurements
      </h2>
      <p className="mt-1 text-sm text-ink/60">
        Optional — provide what you know. Our tailors will confirm everything at
        your fitting, or you can submit these later.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {FIELDS.map((f) => (
          <Input
            key={f.key}
            label={`${f.label} (${f.unit})`}
            name={f.key}
            type="text"
            inputMode="decimal"
            placeholder="—"
            value={state.measurements[f.key] ?? ''}
            onChange={(e) => set(f.key, e.target.value)}
          />
        ))}
      </div>
    </div>
  )
}
