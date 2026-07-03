'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { searchProducts, type ProductSearchHit } from '@/lib/meilisearch'
import { SearchIcon } from '@/components/ui/icons'
import { formatPrice } from '@/lib/utils'

interface SearchBarProps {
  placeholder?: string
  autoFocus?: boolean
}

export default function SearchBar({
  placeholder = 'Search suits, shirts, fabrics…',
  autoFocus,
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [hits, setHits] = useState<ProductSearchHit[]>([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const containerRef = useRef<HTMLDivElement>(null)

  // Debounced search.
  useEffect(() => {
    if (!query.trim()) {
      setHits([])
      return
    }
    setLoading(true)
    const t = setTimeout(async () => {
      try {
        const results = await searchProducts(query, 6)
        setHits(results)
        setOpen(true)
      } catch {
        setHits([])
      } finally {
        setLoading(false)
      }
    }, 250)
    return () => clearTimeout(t)
  }, [query])

  // Close on outside click.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`)
      setOpen(false)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={submit} className="relative">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40">
          <SearchIcon className="h-5 w-5" />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => hits.length && setOpen(true)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          className="w-full rounded-btn border border-black/15 bg-white py-2.5 pl-10 pr-4 text-sm text-ink placeholder:text-ink/40 focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          aria-label="Search products"
        />
      </form>

      {open && (query.trim().length > 0) && (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-lg border border-black/10 bg-white shadow-lg">
          {loading && (
            <p className="px-4 py-3 text-sm text-ink/50">Searching…</p>
          )}
          {!loading && hits.length === 0 && (
            <p className="px-4 py-3 text-sm text-ink/50">
              No results for &ldquo;{query}&rdquo;
            </p>
          )}
          {!loading &&
            hits.map((hit) => (
              <Link
                key={hit.id}
                href={`/shop/${hit.slug}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm hover:bg-cream"
              >
                <span className="truncate text-ink">{hit.name}</span>
                {typeof hit.price === 'number' && (
                  <span className="shrink-0 text-ink/50">
                    {formatPrice(hit.salePrice ?? hit.price)}
                  </span>
                )}
              </Link>
            ))}
        </div>
      )}
    </div>
  )
}
