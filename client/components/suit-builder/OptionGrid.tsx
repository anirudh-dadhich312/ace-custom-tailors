import { cn } from '@/lib/utils'

interface Option {
  id: string
  label: string
  description?: string
}

interface OptionGridProps {
  options: readonly Option[]
  value: string | null
  onChange: (id: string) => void
  columns?: 2 | 3
}

export default function OptionGrid({
  options,
  value,
  onChange,
  columns = 3,
}: OptionGridProps) {
  return (
    <div
      className={cn(
        'grid gap-4',
        columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'
      )}
    >
      {options.map((opt) => {
        const selected = value === opt.id
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            className={cn(
              'rounded-lg border p-5 text-left transition-all',
              selected
                ? 'border-gold bg-gold/5 ring-1 ring-gold'
                : 'border-black/10 hover:border-ink/30'
            )}
            aria-pressed={selected}
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-base font-semibold text-ink">
                {opt.label}
              </span>
              <span
                className={cn(
                  'flex h-5 w-5 items-center justify-center rounded-full border',
                  selected
                    ? 'border-gold bg-gold text-white'
                    : 'border-black/20'
                )}
              >
                {selected && (
                  <svg
                    className="h-3 w-3"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                )}
              </span>
            </div>
            {opt.description && (
              <p className="mt-1.5 text-sm text-ink/60">{opt.description}</p>
            )}
          </button>
        )
      })}
    </div>
  )
}
