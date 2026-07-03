'use client'

import type { Category } from '@/lib/types'
import { cn } from '@/lib/utils'

interface FilterSidebarProps {
  categories: Category[]
  selected: string | null
  onSelect: (slug: string | null) => void
  className?: string
}

export default function FilterSidebar({
  categories,
  selected,
  onSelect,
  className,
}: FilterSidebarProps) {
  return (
    <aside className={cn('w-full', className)}>
      <h3 className="mb-4 font-display text-lg font-bold text-ink">
        Categories
      </h3>
      <ul className="space-y-1">
        <li>
          <button
            onClick={() => onSelect(null)}
            className={cn(
              'w-full rounded px-3 py-2 text-left text-sm transition-colors',
              selected === null
                ? 'bg-gold/10 font-semibold text-gold'
                : 'text-ink/70 hover:bg-cream'
            )}
          >
            All Products
          </button>
        </li>
        {categories.map((c) => {
          const slug = c.attributes.slug
          return (
            <li key={c.id}>
              <button
                onClick={() => onSelect(slug)}
                className={cn(
                  'w-full rounded px-3 py-2 text-left text-sm transition-colors',
                  selected === slug
                    ? 'bg-gold/10 font-semibold text-gold'
                    : 'text-ink/70 hover:bg-cream'
                )}
              >
                {c.attributes.name}
              </button>
            </li>
          )
        })}
      </ul>
    </aside>
  )
}
