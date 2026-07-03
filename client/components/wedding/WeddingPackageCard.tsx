import Link from 'next/link'
import Image from 'next/image'
import type { WeddingPackage } from '@/lib/types'
import { strapiMediaUrl } from '@/lib/strapi'
import { formatPrice } from '@/lib/utils'

interface WeddingPackageCardProps {
  pkg: WeddingPackage
  featured?: boolean
}

export default function WeddingPackageCard({
  pkg,
  featured,
}: WeddingPackageCardProps) {
  const a = pkg.attributes
  const imgUrl = strapiMediaUrl(a.image?.data?.attributes?.url)

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border bg-white ${
        featured ? 'border-gold ring-1 ring-gold' : 'border-black/10'
      }`}
    >
      <div className="relative aspect-[16/10] bg-sand">
        {imgUrl ? (
          <Image
            src={imgUrl}
            alt={a.image?.data?.attributes?.alternativeText || a.name}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-ink/30">
            <span className="font-display">Ace Custom Tailors</span>
          </div>
        )}
        {featured && (
          <span className="absolute left-4 top-4 rounded bg-gold px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
            Most Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-ink">{a.name}</h3>
        {a.description && (
          <p className="mt-2 text-sm text-ink/60">{a.description}</p>
        )}

        <div className="mt-4 flex items-baseline gap-1">
          <span className="font-display text-3xl font-bold text-ink">
            {formatPrice(a.pricePerPerson)}
          </span>
          <span className="text-sm text-ink/50">/ person</span>
        </div>
        {a.minGroupSize > 0 && (
          <p className="mt-1 text-xs text-ink/50">
            Minimum group of {a.minGroupSize}
          </p>
        )}

        {a.includes?.length > 0 && (
          <ul className="mt-5 space-y-2">
            {a.includes.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-ink/70"
              >
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 12.75l6 6 9-13.5"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        )}

        <Link
          href="/book-appointment"
          className="mt-6 rounded-btn bg-gold px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-gold-dark"
        >
          Enquire Now
        </Link>
      </div>
    </article>
  )
}
