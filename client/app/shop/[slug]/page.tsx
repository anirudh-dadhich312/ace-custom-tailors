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
import { PRODUCT_SEO } from "@/data/product-seo";
import FaqAccordion from "@/components/common/FaqAccordion";

interface ProductPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  // Per-product SEO overrides (from the SEO audit) win over CMS-derived values.
  const seo = PRODUCT_SEO[params.slug];
  if (seo) {
    return {
      // `absolute` bypasses the root "%s | Ace Custom Tailors" template so the
      // exact audited title (which already ends in the suffix) isn't doubled.
      title: { absolute: seo.title },
      description: seo.description,
    };
  }

  const product = await getProduct(params.slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
  };
}

const TRUST_BADGES = [
  {
    title: "FREE SHIPPING",
    body: "Free shipping on all US order or order above $200.",
    icon: "/images/custom-made/icons/Shopicon.svg",
  },
  {
    title: "30 DAYS RETURN",
    body: "Simply return it within 30 days for an exchange.",
    icon: "/images/custom-made/icons/Group 1590.svg",
  },
  {
    title: "100% PAYMENT SECURE",
    body: "We ensure secure payment with PEV",
    icon: "/images/custom-made/icons/Group 1596.svg",
  },
  {
    title: "24/7 CUSTOMER SUPPORT",
    body: "Always here to answer your questions.",
    icon: "/images/custom-made/icons/Group.svg",
  },
] as const;

export default async function ProductDetailsPage({ params }: ProductPageProps) {
  const product = await getProduct(params.slug);
  if (!product) notFound();

  // Apply an SEO display-name override when the CMS value is wrong (e.g. the
  // "xyz" placeholder on champagne-wedding-suit) so the on-page H1 is correct.
  const seoName = PRODUCT_SEO[params.slug]?.name;
  if (seoName) product.name = seoName;

  const relatedProducts = await getRelatedProducts(
    product.category,
    product.slug,
  );
  return (
    <>
      <PageShell>
        <Section>
          <Container className="grid gap-10 py-10 lg:grid-cols-2 lg:gap-16">
            <ProductGallery
              images={product.images}
              productName={product.name}
              wishlistProduct={{
                id: product.id,
                slug: product.slug,
                category: product.category,
                name: product.name,
                image: product.images?.[0] ?? "",
                originalPrice: product.compareAtPrice ?? product.price,
                salePrice: product.price,
              }}
            />
            <ProductOptions product={product} />
          </Container>
        </Section>

        {/* Trust badges — static, page-specific, not worth extracting */}
        <Section className="py-10">
          <Container>
            <div className="rounded-[4px] bg-[#24211E] px-4 py-8 lg:px-0">
              <div className="grid grid-cols-2 lg:grid-cols-4">
                {TRUST_BADGES.map((badge, index) => (
                  <div
                    key={badge.title}
                    className={`relative flex flex-col items-center px-6 text-center lg:px-10 ${
                      index !== TRUST_BADGES.length - 1
                        ? "lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:h-[110px] lg:after:-translate-y-1/2 lg:after:border-r lg:after:border-dashed lg:after:border-[#B6A772]"
                        : ""
                    }`}
                  >
                    <Image
                      src={badge.icon}
                      alt={badge.title}
                      width={42}
                      height={42}
                      className="mb-5 h-[42px] w-[42px]"
                    />

                    <h3 className="font-roboto text-[16px] font-semibold uppercase leading-none text-white">
                      {badge.title}
                    </h3>

                    <p className="mt-3 max-w-[180px] font-roboto text-[14px] leading-[22px] text-[#D4D4D4]">
                      {badge.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </Section>

        {/* Accordion detail sections */}
        {product.sections.length > 0 && (

        <Section>
          <Container className="py-14">
            <div className="mx-auto w-full max-w-[939px]">
              <ProductAccordion sections={product.sections} />
            </div>
          </Container>
        </Section>
        )}

        {/* Related products — reuses existing ProductCard, no new component */}
        {relatedProducts.length > 0 && (
          <Section>
            <Container className="py-14">
              <h2 className="mb-6 text-lg font-semibold uppercase tracking-wide text-black">
                You May Also Like
              </h2>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                {relatedProducts.map((related) => (
                  <ProductCard
                    key={related.id}
                    product={{
                      id: related.id,
                      slug: related.slug,
                      name: related.name,
                      category: related.category,
                      image: related.imageUrl,
                      salePrice: related.price,
                      originalPrice: related.price,
                    }}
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
