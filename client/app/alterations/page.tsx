import {
  AlterationsHero,
  ProcessSteps,
  RequestedServices,
  FitCta,
} from "@/components/alterations";
import FAQ from "@/components/alterations/FAQ";
import ContentWithImage from "@/components/common/ContentWithImage";
import Hero from "@/components/common/Hero";
import ImageSection from "@/components/common/ImageSection";
import ServiceHighlights from "@/components/common/ServiceHighlights";
import Testimonials from "@/components/common/Testimonials/GoogleTestimonials";
import { PageShell } from "@/components/layout/page";
import { alterationFaqs, fitCta, serviceHighlights } from "@/lib/alterations-data";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { getLandingPage } from "@/lib/strapi";

export const metadata = {
  title: { absolute: "Clothing Alterations Louisville KY | Ace Custom Tailors" },
  description:
    "Clothing alterations in Louisville KY for men and women, covering hems, taper work, sleeve length, waist adjustments and repairs on suits, shirts and dresses.",
  alternates: { canonical: "https://ace-custom-tailors.vercel.app/alterations" },
  openGraph: {
    title: "Clothing Alterations Louisville KY | Ace Custom Tailors",
    description:
      "Clothing alterations in Louisville KY for men and women, covering hems, taper work, sleeve length, waist adjustments and repairs on suits, shirts and dresses.",
    url: "https://ace-custom-tailors.vercel.app/alterations",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

const heroContent = {
  eyebrowLine: "FROM ORDINARY",
  headline: "TO EXTRAORDINARY",
  subtitle: "Masterful Alterations for a Flawless Fit",
  ctaLabel: "Schedule Your Fitting Today",
  images: {
    background: "/images/alterations/alt-hero.jpg",
    tools: "/images/alterations/alt-tools.png",
    suit: "/images/alterations/alt-suit.png",
  },
};

export default async function AlterationsPage() {
  // CMS content (Strapi single-type), every field falling back to static.
  const cms = await getLandingPage("alterations-page");
  const cmsFaqs =
    cms?.faqs && cms.faqs.length > 0
      ? cms.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : undefined;

  // Merge CMS serviceHighlights into static (keep static images).
  const highlights =
    cms?.serviceHighlights && cms.serviceHighlights.length > 0
      ? serviceHighlights.map((s, i) => ({
          ...s,
          title: cms.serviceHighlights?.[i]?.title ?? s.title,
          description: cms.serviceHighlights?.[i]?.description ?? s.description,
        }))
      : serviceHighlights;

  // Map CMS fitCta (title/subtitle/description/buttonText + image) → component
  // shape. Prefer the CMS image so each section can have its own distinct image.
  const mergedFitCta = cms?.fitCta
    ? {
        heading1: cms.fitCta.title ?? fitCta.heading1,
        heading2: cms.fitCta.subtitle ?? fitCta.heading2,
        paragraph: cms.fitCta.description ?? fitCta.paragraph,
        ctaLabel: cms.fitCta.buttonText ?? fitCta.ctaLabel,
        image: cms.fitCta.image ?? fitCta.image,
      }
    : fitCta;

  return (
    <main>
      <AlterationsHero
        backgroundImage={cms?.hero?.backgroundImage ?? cms?.hero?.image}
      />
      <PageShell>
        <ContentWithImage
          image={cms?.whyChooseUs?.image ?? "/images/alterations/Rectangle 2747.png"}
          imageAlt="measureabout"
          eyebrow={cms?.whyChooseUs?.eyebrow ?? "ALTERATIONS"}
          title={cms?.whyChooseUs?.title ?? "Why Choose Ace for Your Alterations?"}
          description={
            cms?.whyChooseUs?.paragraphs && cms.whyChooseUs.paragraphs.length > 0
              ? cms.whyChooseUs.paragraphs
              : [
                  `At Ace Custom Tailors, we specialize in men and women alterations that others shy away from. Whether it’s resizing, reshaping, or repairing, our experienced tailors ensure every stitch is perfect." Visual: Icons or images representing different types of alterations (e.g., resizing a jacket, tapering pants, relining a coat).`,
                ]
          }
          stats={
            cms?.whyChooseUs?.stats && cms.whyChooseUs.stats.length > 0
              ? cms.whyChooseUs.stats
              : [
                  { number: "10K+", label: "Happy Customers" },
                  { number: "23K+", label: "Product Delivered" },
                ]
          }
        />
        {/* <ServiceHighlights /> */}
        <ServiceHighlights
          heading={cms?.whyChooseTitle ?? "TAILORED SERVICES WITH SWIFT TURNAROUND"}
          serviceHighlights={highlights}
        />
        <ProcessSteps
          heading={cms?.processIntroHeading}
          text={cms?.processIntroText}
        />
        <RequestedServices services={cms?.requestedServices} />
        <FitCta fitCta={mergedFitCta} />
        {/* <SmileyShelf /> */}
        <ImageSection
          image={cms?.galleryImage ?? "/images/alterations/Group 1799.png"}
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          // priority
          // sectionClassName="py-16"
        />
            <Testimonials sectionClassName="py-16" />
        <FAQ />
        <SchemaMarkup type="faq" faqs={alterationFaqs} />
      </PageShell>
    </main>
  );
}
