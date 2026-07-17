import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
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
const allison = Allison({
  subsets: ["latin"],
  weight: "400",
});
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
const measureHero = {
    backgroundImage: "/images/measure/measureHero.png",
  
    title: "Tailored Precision Without the Wait",
  
    subtitle: "Perfectly Measured, Perfectly Priced, and Ready in Two Weeks",
  
    primaryButton: {
      text: "Schedule Your Fitting Today",
      href: "/book-appointment",
    },
  };
export default function MadeToMeasure() {
  return (
    <>
      {/* <Hero {...measureHero} /> */}
      <Hero
        backgroundImage="/images/measure/measureHero.png"
        title={"Tailored Precision\nON Without the Wait"}
        subtitle="Tailored to Perfection, Crafted for Memories" 
        primaryButton={{
          text: "Schedule Your Fitting Today",
          href: "/book-appointment",
        }}
        textColor="text-black"
        subtitleColor="text-black"
      />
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

        {/* <ServiceHighlights serviceHighlights={serviceHighlights} /> */}
        <ServiceHighlights
          heading="Why Made to Measure?"
          serviceHighlights={serviceHighlights}
        />
        <ProcessTimeline />
        <FabricCollection />
        <FitCta fitCta={fitCta} />
        <Section className="bg-white py-12">
          <Container>
            <div className="mx-auto max-w-6xl text-center">
              {/* Heading */}
              <div className="relative mx-auto inline-flex items-center justify-center">
                <h2 className="font-bebas text-3xl uppercase text-gold sm:text-4xl lg:text-4xl">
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
          image="/images/measure/measureGallery.png"
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          priority
          sectionClassName="py-12"
        />
        <Testimonials sectionClassName="py-0" />
        {/* <CTASection /> */}
        <FaqAccordion />
      </PageShell>
    </>
  );
}
