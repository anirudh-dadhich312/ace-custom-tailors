import Link from "next/link";
import { getFeaturedShopProducts } from "@/lib/strapi";
import ProductCard from "@/components/shop/ProductCard";
import type { Product } from "@/types/shop";

// Server component: fetches featured products from Strapi and renders them with
// the same card used on the shop page (consistent look). Renders nothing if the
// CMS is unreachable or there are no featured products.
export default async function FeaturedProducts() {
  const products = await getFeaturedShopProducts();
  if (!products.length) return null;

  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container-site">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
              Handpicked for you
            </p>
            <h2 className="mt-1 font-babes text-3xl font-bold text-ink sm:text-4xl">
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

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {products.slice(0, 8).map((p) => (
            <ProductCard key={p.id} product={p as Product} />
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
  );
}
