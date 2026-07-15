import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
// import AboutSection from "@/components/wedding-suits/AboutSection";
import ImageSection from "@/components/common/ImageSection";
import ContentWithImage from "@/components/common/ContentWithImage";
import {
  consultationBanner,
  measureHero,
  measureWhyChooseUs,
  serviceHighlights,
} from "@/data/madeToMeasure";
import FabricCollection from "@/components/custom-made-suits/FabricCollection";
import Hero from "@/components/madeMeasure/Hero";
import ServiceHighlights from "@/components/madeMeasure/ServiceHighlights";
import CTABanner from "@/components/common/CTABanner";

export const metadata: Metadata = {
  title: "Custom Made Suits | Bespoke Elegance",
  description:
    "Experience bespoke elegance with our tailor-made suits crafted from the world's finest materials. Book a consultation with Ace Custom Tailors in Louisville, KY.",
  alternates: {
    canonical: "https://www.acecustomtailors.com/custom-made-suits",
  },
  openGraph: {
    title: "Custom Made Suits | Bespoke Elegance | Ace Custom Tailors",
    description:
      "Experience bespoke elegance with our tailor-made suits crafted from the world's finest materials. Book a consultation with Ace Custom Tailors in Louisville, KY.",
    url: "https://www.acecustomtailors.com/custom-made-suits",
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
export default function MadeToMeasure() {
  return (
    <>
      <Hero {...measureHero} />
      <PageShell>
        {/* <AboutSection /> */}
        <ContentWithImage
          image="/images/measure/measurAbout.png"
          imageAlt="measureabout"
          eyebrow="MADE TO MEASURE"
          title="Superior Fit, Delivered Fast"
          description={[
            "If you’re seeking a suit that’s made just for you without the complexity of a fully custom garment, our Made to Measure suits offer the ideal solution. With just your measurements and a choice from seven luxurious fabrics — including breathable linen suits — your suit is crafted and delivered in as little as two weeks.",
            "Whether you're dressing for business, weddings, formal events, or everyday confidence, your Made to Measure suit is expertly crafted and delivered in as little as two weeks—without compromising on elegance or fit.",
          ]}
          stats={[
            {
              number: "10K+",
              label: "Happy Customers",
            },
            {
              number: "23K+",
              label: "Product Delivered",
            },
          ]}
        />

        <ServiceHighlights serviceHighlights={serviceHighlights} />
        <ProcessTimeline />
        <FabricCollection />
        <CTABanner
          title={consultationBanner.title}
          subtitle={consultationBanner.subtitle}
          description={consultationBanner.description}
          buttonText={consultationBanner.buttonText}
          image={consultationBanner.image}
        />
      </PageShell>

      {/* banner */}

      <PageShell>
        <ImageSection
          image="/images/measure/measureGallery.png"
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          priority
        />
        <Testimonials />
        {/* <CTASection /> */}
        <FaqAccordion />
      </PageShell>
    </>
  );
}
