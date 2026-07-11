import Link from 'next/link'
import Image from 'next/image'
import type { Product } from '@/lib/types'
import { strapiMediaUrl } from '@/lib/strapi'
import { formatPrice } from '@/lib/utils'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const a = product.attributes
  const img = a.images?.data?.[0]?.attributes
  const imgUrl = strapiMediaUrl(img?.url)
  const title =  product.attributes.name
  const onSale =
    typeof a.salePrice === 'number' && a.salePrice > 0 && a.salePrice < a.price

  return (
    <Link
      href={`/shop/${a.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-black/5 bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-sand">
        {imgUrl ? (
          <Image
            src={imgUrl}
            alt={img?.alternativeText || a.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink/30">
            <span className="font-display text-sm">Ace Custom Tailors</span>
          </div>
        )}
        {onSale && (
          <span className="absolute left-3 top-3 rounded bg-gold px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            Sale
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {a.category?.data && (
          <p className="mb-1 text-[11px] uppercase tracking-wide text-gold-bright">
            {a.category.data.attributes.name}
          </p>
        )}
        <h3 className="font-display text-base font-semibold text-ink group-hover:text-gold">
          {a.name}
        </h3>
        {a.shortDescription && (
          <p className="mt-1 line-clamp-2 text-xs text-ink/60">
            {a.shortDescription}
          </p>
        )}
        <div className="mt-3 flex items-baseline gap-2">
          {onSale ? (
            <>
              <span className="font-semibold text-ink">
                {formatPrice(a.salePrice!)}
              </span>
              <span className="text-sm text-ink/40 line-through">
                {formatPrice(a.price)}
              </span>
            </>
          ) : (
            <span className="font-semibold text-ink">
              {formatPrice(a.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
