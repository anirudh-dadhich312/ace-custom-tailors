import Link from 'next/link'
import { getFeaturedProducts } from '@/lib/strapi'
import type { Product } from '@/lib/types'
import ProductCard from '@/components/products/ProductCard'

export default async function FeaturedProducts() {
  let products: Product[] = []
  try {
    const res = await getFeaturedProducts()
    products = res?.data ?? []
  } catch {
    // Strapi unavailable at build/request time — render nothing rather than fail.
    return null
  }

  if (!products.length) return null

  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="container-site">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-gold-bright">
              Handpicked for you
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-ink sm:text-4xl">
              Featured Products
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden text-sm font-semibold text-gold hover:text-gold-dark sm:inline-flex"
          >
            View All &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {products.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/shop"
            className="text-sm font-semibold text-gold hover:text-gold-dark"
          >
            View All Products &rarr;
          </Link>
        </div>
      </div>
    </section>
  )
}
