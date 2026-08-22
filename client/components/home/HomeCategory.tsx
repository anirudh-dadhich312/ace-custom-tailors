import Image from 'next/image'
import Link from 'next/link'

interface QuickCategory {
  label: string
  image: string
  href: string
}

interface Collection {
  title: string
  description: string
  cta: string
  image: string
  href: string
}

// Each tile deep-links to a real, filtered destination. Garment categories go
// to their dedicated hub pages; catalog categories (Shirts / Pants / Shoes /
// Watches) deep-link into /shop pre-filtered via ?category= (the shop reads and
// applies it against the live catalog).
const QUICK_CATEGORIES: QuickCategory[] = [
  { label: "Men's Suits", image: '/images/home/categories/mens-suits.png', href: '/custom-made-suits' },
  { label: "Women's Suits", image: '/images/home/categories/womens-suits.png', href: '/women/custom-suits' },
  { label: 'Shirts', image: '/images/home/categories/shirts.png', href: '/women/all-shirts' },
  { label: 'Skirts', image: '/images/home/categories/skirts.png', href: '/women/all-skirts' },
  { label: 'Pants', image: '/images/home/categories/jeans.png', href: '/women/all-pants' },
  { label: 'Shoes', image: '/images/home/categories/shoes.png', href: '/shop?category=Shoes' },
  { label: 'Watches', image: '/images/home/categories/watches.png', href: '/shop?category=Watches' },
  { label: 'Tuxedos', image: '/images/home/categories/tuxedos.png', href: '/women/all-tuxedos' },
]

const COLLECTIONS: Collection[] = [
  {
    title: "Men's Collection",
    description:
      'Custom suits, shirts, trousers, tuxedos, and formal essentials tailored for every occasion.',
    cta: 'Shop Men',
    image: '/images/home/collections/mens-collection.png',
    href: '/shop',
  },
  {
    title: "Women's Collection",
    description:
      'Elegant dresses, tuxedos, shirts, skirts, and tailored separates designed for confidence and style.',
    cta: 'Shop Women',
    image: '/images/home/collections/womens-collection.png',
    href: '/women',
  },
  {
    title: 'Accessories',
    description:
      'Complete your look with premium shoes, watches, and finishing touches.',
    cta: 'Shop Accessories',
    image: '/images/home/collections/accessories-collection.png',
    href: '/shop?category=Shoes',
  },
]

export default function HomeCategory() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container-site">
        {/* Heading */}
        <div className="mb-8 text-center md:mb-10">
          <h2 className="font-bebas text-3xl uppercase tracking-tight text-ink sm:text-4xl lg:text-[46px]">
            Shop by Category
          </h2>
          <div className="mx-auto mt-3 h-[2px] w-[90px] bg-gold" />
        </div>

        {/* Quick category strip */}
        <div className="flex gap-6 overflow-x-auto pb-2 sm:justify-center sm:gap-8 sm:overflow-visible md:gap-10">
          {QUICK_CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              href={cat.href}
              className="group flex shrink-0 flex-col items-center gap-3 text-center"
            >
              <span className="relative block h-[120px] w-[120px] overflow-hidden rounded-md  ">
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110 object-top"
                />
              </span>
              <span className="text-sm font-medium text-ink">{cat.label}</span>
            </Link>
          ))}
        </div>

        {/* Collection banners */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3 md:mt-14">
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.title}
              href={collection.href}
              className="group relative h-[300px] overflow-hidden "
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-bebas text-2xl text-white">{collection.title}</h3>
                <p className="mt-2 max-w-[240px] text-sm text-white/80">
                  {collection.description}
                </p>
                <span className="mt-4 inline-block rounded-btn bg-white px-5 py-2.5 text-sm font-semibold text-ink transition-colors group-hover:bg-cream">
                  {collection.cta}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
