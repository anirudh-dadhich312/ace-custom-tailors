import { notFound } from "next/navigation";
import Image from "next/image";
import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import ProductGallery from "@/components/shop/ProductGallery";
import ProductOptions from "@/components/shop/ProductOptions";
import ProductAccordion from "@/components/shop/ProductAccordion";
import ProductCard from "@/components/shop/ProductCard";
import { products } from "@/data/shop";
import { Product } from "@/types/shop";
import { getProduct, getRelatedProducts } from "./data";
import FaqAccordion from "@/components/common/FaqAccordion";

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | Ace Custom Tailors`,
    description: product.description,
  };
}

const TRUST_BADGES = [
  {
    title: "Free Shipping",
    body: "Free shipping on all US order or order above $200.",
  },
  {
    title: "30 Days Return",
    body: "Simply return it within 30 days for an exchange.",
  },
  {
    title: "100% Payment Secure",
    body: "We ensure secure payment with PEV.",
  },
  {
    title: "24/7 Customer Support",
    body: "Always here to answer your questions.",
  },
] as const;

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  const relatedProducts = await getRelatedProducts(
    product.category,
    product.slug,
  );
  const handleToggleFavorite = (product: Product) => {
    console.log("toggled favorite:", product.id);
  };

  const handleQuickAdd = (product: Product) => {
    console.log("quick added:", product.id);
  };
  return (
    <>
      <PageShell>
        <Section>
          <Container className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery
              images={product.images}
              productName={product.name}
            />
            <ProductOptions product={product} />
          </Container>
        </Section>

        {/* Trust badges — static, page-specific, not worth extracting */}
        <Section className="bg-neutral-900 text-white">
          <Container className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.title} className="text-center">
                <h3 className="text-sm font-semibold uppercase tracking-wide">
                  {badge.title}
                </h3>
                <p className="mt-2 text-xs text-neutral-400">{badge.body}</p>
              </div>
            ))}
          </Container>
        </Section>

        {/* Accordion detail sections */}
        <Section>
          <Container className="py-14">
            <ProductAccordion sections={product.sections} />
          </Container>
        </Section>

        {/* Related products — reuses existing ProductCard, no new component */}
        {relatedProducts.length > 0 && (
          <Section>
            <Container className="py-14">
              <h2 className="mb-6 text-sm font-semibold uppercase tracking-wide text-neutral-500">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                {products.map((product) => (
                  // <ProductCard
                  //   key={related.id}
                  //   title={related.name}
                  //   category="Formal Suit"
                  //   price={related.price}
                  //   imageUrl={related.imageUrl}
                  //   href={`/products/${related.slug}`}
                  // />
                  <ProductCard
                    key={product.id}
                    product={product}
                    // onQuickAdd={handleQuickAdd}
                    // onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            </Container>
          </Section>
        )}
      </PageShell>
      <FaqAccordion />
    </>
  );
}
