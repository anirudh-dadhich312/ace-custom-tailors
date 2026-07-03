import Link from 'next/link'
import { cn } from '@/lib/utils'

interface Tile {
  eyebrow: string
  title: string
  cta: string
  href: string
  image: string
  className: string
}

// Figma "E-Commerce Categories" mosaic.
const TILES: Tile[] = [
  {
    eyebrow: "Men's Fashion",
    title: 'Customize Your Suit With Us',
    cta: 'Customize',
    href: '/build-your-suit',
    image: '/images/home/mosaic-men.png',
    className: 'sm:col-span-2 sm:row-span-2',
  },
  {
    eyebrow: 'Discover Your',
    title: 'Customize Your Suit',
    cta: 'Shop Now',
    href: '/custom-made-suits',
    image: '/images/home/mosaic-customize.png',
    className: '',
  },
  {
    eyebrow: 'Complete Your Look',
    title: 'Stunning Accessories',
    cta: 'Shop Now',
    href: '/shop',
    image: '/images/home/mosaic-accessories.png',
    className: '',
  },
  {
    eyebrow: 'Find Your',
    title: 'Perfect Custom Suit',
    cta: 'Shop Now',
    href: '/women/custom-suits',
    image: '/images/home/mosaic-women.png',
    className: 'sm:col-span-2',
  },
  {
    eyebrow: 'Find Your',
    title: 'Perfect Custom Suit',
    cta: 'Shop Now',
    href: '/made-to-measure',
    image: '/images/home/mosaic-customize.png',
    className: 'sm:col-span-2',
  },
]

export default function CategoryMosaic() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-site">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            Explore Our Collections
          </h2>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gold-bright">
            E-Commerce Categories
          </p>
        </div>

        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 sm:grid-cols-4 lg:auto-rows-[200px]">
          {TILES.map((tile, i) => (
            <Link
              key={i}
              href={tile.href}
              className={cn(
                'group relative overflow-hidden rounded-lg',
                tile.className
              )}
            >
              <div
                className="absolute inset-0 bg-sand bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${tile.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                <p className="text-xs uppercase tracking-wide text-gold-bright">
                  {tile.eyebrow}
                </p>
                <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                  {tile.title}
                </h3>
                <span className="mt-2 inline-flex rounded bg-gold px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-white">
                  {tile.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
