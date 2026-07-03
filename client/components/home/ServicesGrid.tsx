import Link from 'next/link'

interface ServiceCard {
  title: string
  href: string
  image: string
  description: string
}

// Figma "Shop By Category" — image cards with bottom label overlay.
// Includes the 6 services from the spec.
const SERVICES: ServiceCard[] = [
  {
    title: 'Made to Measure',
    href: '/made-to-measure',
    image: '/images/home/mosaic-men.png',
    description: 'Precision fit from your measurements',
  },
  {
    title: 'Custom Made Suits',
    href: '/custom-made-suits',
    image: '/images/home/mosaic-customize.png',
    description: 'Fully bespoke, built around you',
  },
  {
    title: 'Wedding Suits',
    href: '/wedding-suits',
    image: '/images/home/wedding-banner.png',
    description: 'Look flawless on the big day',
  },
  {
    title: 'Alterations',
    href: '/alterations',
    image: '/images/home/mosaic-men.png',
    description: 'Expert tailoring & adjustments',
  },
  {
    title: 'Custom Shirts',
    href: '/custom-made-shirt',
    image: '/images/home/mosaic-accessories.png',
    description: 'Shirts cut to your exact size',
  },
  {
    title: 'Tuxedo Rentals',
    href: '/rental-suits',
    image: '/images/home/mosaic-women.png',
    description: 'Premium tuxedos for any event',
  },
]

export default function ServicesGrid() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-site">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
            Shop By Category
          </h2>
          <p className="mt-2 text-sm uppercase tracking-[0.2em] text-gold-bright">
            Explore our tailoring services
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((s) => (
            <Link
              key={s.title}
              href={s.href}
              className="group relative block aspect-[4/5] overflow-hidden rounded-lg"
            >
              <div
                className="absolute inset-0 bg-sand bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${s.image})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                <h3 className="font-display text-lg font-bold text-white lg:text-xl">
                  {s.title}
                </h3>
                <p className="mt-0.5 text-xs text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {s.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
