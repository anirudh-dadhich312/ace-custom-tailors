'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/lib/types'
import { strapiMediaUrl } from '@/lib/strapi'
import { formatPrice, cn } from '@/lib/utils'

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const a = product.attributes
  const images = a.images?.data ?? []
  const [activeImg, setActiveImg] = useState(0)
  const [fabric, setFabric] = useState<string | null>(
    a.fabricOptions?.[0] ?? null
  )
  const [size, setSize] = useState<string | null>(a.sizes?.[0] ?? null)

  const onSale =
    typeof a.salePrice === 'number' && a.salePrice > 0 && a.salePrice < a.price
  const activeUrl = strapiMediaUrl(images[activeImg]?.attributes?.url)

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Gallery */}
      <div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-sand">
          {activeUrl ? (
            <Image
              src={activeUrl}
              alt={
                images[activeImg]?.attributes?.alternativeText || a.name
              }
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full items-center justify-center text-ink/30">
              <span className="font-display">Ace Custom Tailors</span>
            </div>
          )}
        </div>
        {images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {images.map((img, i) => {
              const url = strapiMediaUrl(img.attributes?.url)
              return (
                <button
                  key={img.id}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    'relative h-20 w-16 overflow-hidden rounded border-2',
                    i === activeImg ? 'border-gold' : 'border-transparent'
                  )}
                  aria-label={`View image ${i + 1}`}
                >
                  {url && (
                    <Image
                      src={url}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  )}
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        {a.category?.data && (
          <p className="text-sm uppercase tracking-[0.2em] text-gold-bright">
            {a.category.data.attributes.name}
          </p>
        )}
        <h1 className="mt-2 font-display text-3xl font-bold text-ink lg:text-4xl">
          {a.name}
        </h1>

        <div className="mt-4 flex items-baseline gap-3">
          {onSale ? (
            <>
              <span className="text-2xl font-bold text-ink">
                {formatPrice(a.salePrice!)}
              </span>
              <span className="text-lg text-ink/40 line-through">
                {formatPrice(a.price)}
              </span>
            </>
          ) : (
            <span className="text-2xl font-bold text-ink">
              {formatPrice(a.price)}
            </span>
          )}
        </div>

        {a.shortDescription && (
          <p className="mt-4 text-ink/70">{a.shortDescription}</p>
        )}

        {/* Fabric options */}
        {a.fabricOptions?.length > 0 && (
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-ink">Fabric</p>
            <div className="flex flex-wrap gap-2">
              {a.fabricOptions.map((f) => (
                <button
                  key={f}
                  onClick={() => setFabric(f)}
                  className={cn(
                    'rounded-btn border px-4 py-2 text-sm capitalize transition-colors',
                    fabric === f
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-black/15 text-ink/70 hover:border-ink/40'
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Sizes */}
        {a.sizes?.length > 0 && (
          <div className="mt-6">
            <p className="mb-2 text-sm font-semibold text-ink">Size</p>
            <div className="flex flex-wrap gap-2">
              {a.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    'h-10 min-w-[2.5rem] rounded-btn border px-3 text-sm uppercase transition-colors',
                    size === s
                      ? 'border-gold bg-gold/10 text-gold'
                      : 'border-black/15 text-ink/70 hover:border-ink/40'
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap gap-4">
          {a.isCustomizable && (
            <Link
              href="/build-your-suit"
              className="rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
            >
              Customize This Suit
            </Link>
          )}
          <Link
            href="/book-appointment"
            className="rounded-btn border border-ink px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            Book a Fitting
          </Link>
        </div>

        {/* Long description */}
        {a.description && (
          <div className="mt-10 border-t border-black/10 pt-6">
            <h2 className="mb-3 font-display text-lg font-bold text-ink">
              Description
            </h2>
            <div className="prose prose-sm max-w-none whitespace-pre-line text-ink/70">
              {a.description}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
