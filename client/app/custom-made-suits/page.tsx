import type { Metadata } from "next";
import { PageShell, Section } from "@/components/layout/page";
import FabricCollection from "@/components/custom-made-suits/FabricCollection";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Gallery from "@/components/common/Gallery/Gallery";
import Testimonials from "@/components/common/Testimonials/GoogleTestimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import { customMadeSuitsFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import ImageSection from "@/components/common/ImageSection";
import Image from "next/image";
import Link from "next/link";
import CTABanner from "@/components/common/CTABanner";
import {
  consultationBanner,
  customMadeWhyChooseUs,
} from "@/data/customMadeSuits";
import ContentWithImage from "@/components/common/ContentWithImage";
import GalleryGrid from "@/components/common/GalleryGrid";
import { getLandingPage } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Custom Made Suits | Bespoke Elegance",
  description:
    "Custom made suits cut from premium wool, linen and seasonal blends, hand finished to your measurements by Ace Custom Tailors in Louisville KY. Book a fitting.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/custom-made-suits",
  },
  openGraph: {
    title: "Custom Made Suits | Bespoke Elegance | Ace Custom Tailors",
    description:
      "Custom made suits cut from premium wool, linen and seasonal blends, hand finished to your measurements by Ace Custom Tailors in Louisville KY. Book a fitting.",
    url: "https://ace-custom-tailors.vercel.app/custom-made-suits",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

const galleryImages = {
  title: "/images/gallery/imagesm.png",
  images: [
    {
      src: "/images/gallery/Rectangle 2905.png",
      alt: "Gallery Image 1",
    },
    {
      src: "/images/gallery/Rectangle 2906.png",
      alt: "Gallery Image 3",
    },
    {
      src: "/images/gallery/Rectangle 2909.png",
      alt: "Gallery Image 2",
    },
    {
      src: "/images/gallery/Rectangle 2907.png",
      alt: "Gallery Image 4",
    },
    {
      src: "/images/gallery/Rectangle 2908.png",
      alt: "Gallery Image 5",
    },
    {
      src: "/images/gallery/Rectangle 2910.png",
      alt: "Gallery Image 6",
    },
  ],
} as const;

export default async function CustomMadeSuitsPage() {
  // CMS-driven content (falls back to the built-in design values if empty).
  const cms = await getLandingPage("custom-suits-page");
  const cmsFaqs = (cms?.faqs ?? []).map((f) => ({ q: f.question, a: f.answer }));

  // WhyChooseUs: override eyebrow/title from the CMS and merge CMS feature
  // text onto the static features (which keep their images the CMS doesn't hold).
  const whyChooseUs = {
    ...customMadeWhyChooseUs,
    eyebrow: cms?.whyChooseEyebrow ?? customMadeWhyChooseUs.eyebrow,
    title: cms?.whyChooseTitle ?? customMadeWhyChooseUs.title,
    features:
      cms?.features && cms.features.length > 0
        ? customMadeWhyChooseUs.features.map((f, i) => ({
            ...f,
            title: cms.features?.[i]?.title ?? f.title,
            description: cms.features?.[i]?.description ?? f.description,
          }))
        : customMadeWhyChooseUs.features,
  };

  return (
    <>
      <Section
        className="relative w-full overflow-hidden"
        aria-label="Custom Made Suits Hero"
      >
        {/* ── Full-bleed background image ───────────────────────────────────── */}
        <div
          className="relative h-[360px] sm:h-[360px] lg:h-[70vh] w-full inset-0 bg-cover bg-top"
          style={{
            backgroundImage: `url("${cms?.hero?.backgroundImage ?? "/images/custom-made/hero/hero-banner.png"}")`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/25 to-transparent" />

          {/* ── Centered overlay content ────────────────────────────────────── */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center text-center px-4 pt-5">
              {/* Eyebrow – "EXPERIENCE" — gold variant #88793A */}
              <p
                className="
                font-bebas font-normal text-center text-gold-hero
               text-2xl sm:text-5xl lg:text-6xl tracking-normal"
              >
                {cms?.hero?.eyebrow ?? "EXPERIENCE"}
              </p>

              {/* Primary heading – "BESPOKE ELEGANCE" — #191612 */}
              <h1
                className="
                font-bebas font-normal text-center text-brand-secondary
                 tracking-normal text-4xl sm:text-5xl lg:text-6xl"
              >
                {cms?.hero?.heading
                  ? `${cms.hero.heading}${cms.hero.highlight ? " " + cms.hero.highlight : ""}`
                  : "BESPOKE ELEGANCE"}
              </h1>

              {/* ── Decorative divider — 190 px rule with centre diamond ─────── */}
              <div
                aria-hidden="true"
                className="mt-1 flex items-center justify-center gap-0"
                style={{ width: 190 }}
              >
                {/* Left arm */}
                <div
                  style={{
                    flex: 1,
                    height: 0,
                    borderTop: "3px solid #87783A",
                  }}
                />
                {/* Centre diamond */}
                <div
                  style={{
                    width: 8,
                    height: 8,
                    border: "2px solid #87783A",
                    transform: "rotate(45deg)",
                    flexShrink: 0,
                    margin: "0 4px",
                  }}
                />
                {/* Right arm */}
                <div
                  style={{
                    flex: 1,
                    height: 0,
                    borderTop: "3px solid #87783A",
                  }}
                />
              </div>

              {/* Sub-heading / descriptor */}
              <p className="mt-3 md:mt-4 font-roboto text-sm lg:text-[20px] w-3/4">
                {cms?.hero?.subheading ??
                  "Tailor-Made Suits Crafted from the World’s Finest Materials"}
              </p>

              {/* CTAs */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 md:mt-8 md:gap-4 pb-4">
                <Link
                  id="cta-book-consultation"
                  href="/book-appointment"
                  className="
                  rounded-btn bg-gold px-2 py-1
                  font-sans text-xs font-semibold text-white
                  transition-colors hover:bg-gold-dark
                  sm:px-6 sm:py-3 sm:text-sm
                "
                >
                  Book Consultation
                </Link>

                <Link
                  id="cta-explore-collections"
                  href="/shop"
                  className="
                  rounded-btn border border-ink bg-white/60 px-2 py-1 backdrop-blur-sm
                  font-sans text-xs font-semibold text-ink
                  transition-colors hover:bg-ink hover:text-white
                  sm:px-6 sm:py-3 sm:text-sm
                "
                >
                  Explore Collections
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <PageShell>
        {/* <AboutSection /> */}
        <ContentWithImage
          image={cms?.intro?.image ?? "/images/custom-made/discover-suit.png"}
          imageAlt="Custom Suit"
          eyebrow={cms?.intro?.eyebrow ?? "CUSTOM MADE SUITS"}
          title={
            cms?.intro?.title ??
            "DISCOVER YOUR PERFECT FIT WITH OUR CUSTOM SUITS"
          }
          description={
            cms?.intro?.paragraphs && cms.intro.paragraphs.length > 0
              ? cms.intro.paragraphs
              : [
                  "As one of the best online custom tailors, we source our fabrics from the world's most renowned textile mills, ensuring that every piece is crafted using only the finest wool, cashmere, linen, cotton, silk, and premium blended fabrics. Each material is carefully selected for its superior texture, durability, breathability, and refined appearance, allowing you to enjoy unmatched comfort while maintaining a sophisticated look.",
                  "Our tailoring process is centered around personalization. Every client has unique preferences, body measurements, and style requirements, which is why we never believe in one-size-fits-all clothing. Whether you prefer a classic fit, modern slim fit, or a completely bespoke design, every garment is custom-made to your exact specifications. From lapel styles and button selections to lining colors, stitching details, and personalized monograms, every element can be customized to create a truly one-of-a-kind masterpiece.Quality is at the heart of everything we do. Our skilled artisans pay close attention to every stitch, seam, and finishing detail to ensure each garment meets the highest standards of tailoring excellence.",
                ]
          }
          stats={
            cms?.intro?.stats && cms.intro.stats.length > 0
              ? cms.intro.stats
              : [
                  { number: "10K+", label: "Happy Customers" },
                  { number: "23K+", label: "Product Delivered" },
                ]
          }
        />
        <FabricCollection
          fabrics={cms?.fabrics
            ?.filter((f) => f.image)
            .map((f) => ({
              title: f.name ?? "",
              subtitle: f.subtitle ?? "",
              image: f.image as string,
            }))}
        />
        {/* <WhyChooseUs /> */}
        <WhyChooseUs {...whyChooseUs} />
        <ProcessTimeline
          steps={cms?.processSteps
            ?.filter((s) => s.image)
            .map((s) => ({
              title: s.title ?? "",
              description: s.description ?? "",
              icon: s.image as string,
            }))}
        />
        {/* <ConsultationBanner /> */}
        <CTABanner
          title={cms?.consultationBanner?.title ?? consultationBanner.title}
          subtitle={
            cms?.consultationBanner?.subtitle ?? consultationBanner.subtitle
          }
          description={
            cms?.consultationBanner?.description ??
            consultationBanner.description
          }
          buttonText={
            cms?.consultationBanner?.buttonText ??
            consultationBanner.buttonText
          }
          image={cms?.consultationBanner?.image ?? consultationBanner.image}
          imageposition="right-[92px]"
        />
        {/* <Gallery title={galleryImages.title} images={galleryImages.images} /> */}
        <ImageSection
          image={cms?.galleryImage ?? "/images/gallery/Group 1607.png"}
          alt="Ace Custom Tailors Gallery"
          width={1096}
          // height={520}
          priority
        />
        
        <Testimonials 
         sectionClassName = "py-16"
        />
        <CTASection />
        <FaqAccordion faqs={customMadeSuitsFaqs} />
        <SchemaMarkup type="faq" faqs={customMadeSuitsFaqs} />
      </PageShell>
    </>
  );
}
