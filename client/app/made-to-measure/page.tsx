import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import Hero from "@/components/wedding-suits/Hero";
// import AboutSection from "@/components/wedding-suits/AboutSection";
import Image from "next/image";
import { Allison } from "next/font/google";
import ImageSection from "@/components/common/ImageSection";
import CTABanner from "@/components/common/CTABanner";
import {
  consultationBanner,
  measureHero,
  measureWhyChooseUs,
} from "@/data/madeToMeasure";
import ContentWithImage from "@/components/common/ContentWithImage";
import { weddingWhyChooseUs } from "@/data/weddingSuits";
import WeddingBanner from "@/components/common/WeddingBanner";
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

export default function MadeToMeasure() {
  return (
    <PageShell className=" w-full">
      <Hero {...measureHero} />
      {/* <AboutSection /> */}
      <ContentWithImage
        image="/images/measure/measureabout.png"
        imageAlt="measureabout"
        eyebrow="CUSTOM SUITS"
        title="Perfect fit, powerful style, made just for you."
        description={[
          "Using premium fabrics sourced globally, our custom dresses are made to highlight your unique shape and style. Ace Custom Tailors combines expert craftsmanship with modern design — from custom suits to uniform alterations — so you can conquer every room with comfort, confidence and elegance.",
          "With every stitch, we ensure that your suit not only fits perfectly but also enhances the significance of your special day. Because at Ace, we believe that every groom deserves to feel as exceptional as he looks — from your perfectly tailored suit to your custom made shoes, every detail of your wedding look is crafted just for you.",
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
      <WhyChooseUs {...measureWhyChooseUs} />
      <ProcessTimeline />

      {/* <WeddingBanner/> */}
      <Section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="overflow-hidden rounded-[2px] bg-[#F9F7F3]">
            <div className="grid items-center lg:grid-cols-[46%_54%]">
              {/* Left Image */}
              <div className="relative h-[320px] lg:h-[482px]">
                <Image
                  src="/images/measure/measureBanner.png"
                  alt="Custom tailored women's suit"
                  fill
                  priority
                  className="object-cover object-center"
                />
              </div>

              {/* Right Content */}
              <div className="px-8 py-10 lg:px-20 lg:py-16">
                <h2 className="font-bebas text-[36px] font-normal uppercase leading-none lg:text-[52px]">
                  <span className="text-black font-bebas text-4xl tracking-tighter font-medium">
                    Bring Your{" "}
                  </span>
                  <span className="text-gold font-bebas text-4xl tracking-tighter font-medium">
                    Vision To Life !
                  </span>
                </h2>

                <div className="mt-12 space-y-10">
                  <p className="max-w-[620px] font-roboto text-xl font-medium text-black lg:text-[20px] tracking-normal">
                    Have a specific dress design in mind but don't have a
                    pattern? No Problem
                  </p>

                  <p className="max-w-[640px] font-roboto  text-xl font-medium text-black lg:text-[20px] tracking-normal">
                    Simply send us a picture of your dream custom made dresses
                    and suits. Our expert tailors will review it and let you
                    know if it can be custom-made for you.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </Section>
      {/* <Gallery  /> */}
      <ImageSection
        image="/images/gallery/measureGallery.png "
        alt="Ace Custom Tailors Gallery"
        width={1120}
        // height={520}
        priority
      />
      <Testimonials />
      <CTASection />
      <FaqAccordion />
    </PageShell>
  );
}
