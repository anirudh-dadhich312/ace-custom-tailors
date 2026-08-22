import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/GoogleTestimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import { madeToMeasureFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import ImageSection from "@/components/common/ImageSection";
import ContentWithImage from "@/components/common/ContentWithImage";
import {
  consultationBanner,
  fitCta,
  // measureHero,
  serviceHighlights,
} from "@/data/madeToMeasure";
import FabricCollection from "@/components/custom-made-suits/FabricCollection";
// import Hero from "@/components/madeMeasure/Hero";
// import ServiceHighlights from "@/components/madeMeasure/ServiceHighlights";
import Image from "next/image";
import Hero from "@/components/common/Hero";
import { Allison } from "next/font/google";
import { FitCta } from "@/components/alterations";
import ServiceHighlights from "@/components/common/ServiceHighlights";
import SuitReferenceForm from "@/components/made-to-measure/SuitReferenceForm";
import { getLandingPage } from "@/lib/strapi";
const allison = Allison({
  subsets: ["latin"],
  weight: "400",
});
export const metadata: Metadata = {
  title: { absolute: "Made to Measure Suits Louisville KY | Ace Custom Tailors" },
  description:
    "Made to measure suits shaped to your posture and proportions, cut from cloth you choose and ready in weeks at Ace Custom Tailors in Louisville KY. Book now.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/made-to-measure",
  },
  openGraph: {
    title: "Made to Measure Suits Louisville KY | Ace Custom Tailors",
    description:
      "Made to measure suits shaped to your posture and proportions, cut from cloth you choose and ready in weeks at Ace Custom Tailors in Louisville KY. Book now.",
    url: "https://ace-custom-tailors.vercel.app/made-to-measure",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};
const categories = [
  { src: "/images/categories/measure (1).png", label: "Suits" },
  {
    src: "/images/categories/measure (2).png",
    label: "Dresses",
  },
  { src: "/images/categories/measure (3).png", label: "Shirts" },
  {
    src: "/images/categories/measure (4).png",
    label: "Pants",
  },
  { src: "/images/categories/measure (1).png", label: "Suits" },
];
const measureHero = {
    backgroundImage: "/images/measure/measureHero.png",
  
    title: "Tailored Precision Without the Wait",
  
    subtitle: "Perfectly Measured, Perfectly Priced, and Ready in Two Weeks",
  
    primaryButton: {
      text: "Schedule Your Fitting Today",
      href: "/book-appointment",
    },
  };
export default async function MadeToMeasure() {
  // CMS content (Strapi single-type). Every field falls back to the existing
  // static value below, so the page renders fully even if the CMS is empty or
  // the backend is unreachable.
  const cms = await getLandingPage("made-to-measure-page");

  // Merge CMS features into the static serviceHighlights (keep static images,
  // which the CMS does not yet provide; override title/description if present).
  const highlights =
    cms?.features && cms.features.length > 0
      ? serviceHighlights.map((s, i) => ({
          ...s,
          title: cms.features?.[i]?.title ?? s.title,
          description: cms.features?.[i]?.description ?? s.description,
        }))
      : serviceHighlights;

  const cmsFaqs =
    cms?.faqs && cms.faqs.length > 0
      ? cms.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : madeToMeasureFaqs;

  const heroTitle = cms?.hero?.heading
    ? `${cms.hero.heading}${cms.hero.highlight ? " " + cms.hero.highlight : ""}`
    : "Tailored Precision\nWithout the Wait";

  return (
    <>
      {/* <Hero {...measureHero} /> */}
      <Hero
        backgroundImage={cms?.hero?.backgroundImage ?? "/images/measure/measureHero.png"}
        title={heroTitle}
        subtitle={cms?.hero?.subheading ?? "Tailored to Perfection, Crafted for Memories"}
        primaryButton={{
          text: cms?.hero?.primaryCtaLabel ?? "Schedule Your Fitting Today",
          href: cms?.hero?.primaryCtaHref ?? "/book-appointment",
        }}
        textColor="text-black"
        subtitleColor="text-black"
      />
      <PageShell>
        {/* <AboutSection /> */}
        <ContentWithImage
          image={cms?.intro?.image ?? "/images/measure/measurAbout.png"}
          imageAlt="measureabout"
          eyebrow={cms?.intro?.eyebrow ?? "MADE TO MEASURE"}
          title={cms?.intro?.title ?? "Superior Fit, Delivered Fast"}
          description={cms?.intro?.paragraphs && cms.intro.paragraphs.length > 0 ? cms.intro.paragraphs : [
            "If you’re seeking a suit that’s made just for you without the complexity of a fully custom garment, our Made to Measure suits offer the ideal solution. With just your measurements and a choice from seven luxurious fabrics — including breathable linen suits — your suit is crafted and delivered in as little as two weeks.",
            "Whether you're dressing for business, weddings, formal events, or everyday confidence, your Made to Measure suit is expertly crafted and delivered in as little as two weeks—without compromising on elegance or fit.",
          ]}
          stats={cms?.intro?.stats && cms.intro.stats.length > 0 ? cms.intro.stats : [
            { number: "10K+", label: "Happy Customers" },
            { number: "23K+", label: "Product Delivered" },
          ]}
        />

        {/* <ServiceHighlights serviceHighlights={serviceHighlights} /> */}
        <ServiceHighlights
          heading={cms?.whyChooseTitle ?? "Why Made to Measure?"}
          serviceHighlights={highlights}
        />
        <ProcessTimeline
          steps={cms?.processSteps
            ?.filter((s) => s.image)
            .map((s) => ({
              title: s.title ?? "",
              description: s.description ?? "",
              icon: s.image as string,
            }))}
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
        <FitCta fitCta={fitCta} />
        <SuitReferenceForm />
        <Section className="bg-white py-12">
          <Container>
            <div className="mx-auto max-w-6xl text-center">
              {/* Heading */}
              <div className="relative mx-auto inline-flex items-center justify-center">
                <h2 className="font-bebas text-2xl sm:text-3xl md:text-4xl uppercase text-gold">
                  The Ace Advantage
                </h2>

                <Image
                  src="/images/measure/image 338.png"
                  alt="Promise Heart"
                  width={150}
                  height={72}
                  className="
            absolute
            -top-6
            right-[-45px]
            w-12
            sm:-top-8
            sm:right-[-60px]
            sm:w-16
            lg:-top-12
            lg:right-[-90px]
            lg:w-20
            pointer-events-none
            select-none
          "
                />
              </div>

              {/* Quote */}
              <p
                className={`${allison.className} mx-auto mt-8 max-w-5xl text-center text-xl leading-relaxed text-[#6F6F6F] sm:text-3xl lg:mt-10 lg:text-5xl`}
              >
                Unlike other online made-to-measure options, we offer free
                alterations once your suit is delivered, ensuring the perfect
                fit. Our suits are designed to last, with durable fabrics that
                maintain their sharpness over time.
              </p>
            </div>
          </Container>
        </Section>

        {/* banner */}

        <ImageSection
          image={cms?.galleryImage ?? "/images/measure/measureGallery.png"}
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          priority
          sectionClassName="py-12"
        />
        <Testimonials sectionClassName="py-0" />
        {/* <CTASection /> */}
        <FaqAccordion faqs={cmsFaqs} />
        <SchemaMarkup type="faq" faqs={cmsFaqs} />
      </PageShell>
    </>
  );
}
