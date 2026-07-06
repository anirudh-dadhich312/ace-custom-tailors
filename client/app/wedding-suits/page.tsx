import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Gallery from "@/components/common/Gallery/Gallery";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import Hero from "@/components/wedding-suits/Hero";
import AboutSection from "@/components/wedding-suits/AboutSection";
import ConsultationBanner from "@/components/wedding-suits/ConsultationBanner";
import { weddingHero } from "@/data/weddingSuits";
import Image from "next/image";
import { Allison } from "next/font/google";
import ImageSection from "@/components/common/ImageSection";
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

export default function WeddingSuits() {
  return (
    <PageShell>
      <Hero {...weddingHero} />
      <AboutSection />
      <WhyChooseUs />
      <ProcessTimeline />
      <Section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="mx-auto text-center">
            {/* Heading */}
            {/* <div className="flex items-center justify-center gap-4">
              <h2 className="font-bebas text-3xl font-normal uppercase text-gold">
                Our Promise
              </h2>

              <Image
                src="/images/wedding/promise-heart.png"
                alt=""
                width={170}
                height={82}
                className="object-contain"
              />
            </div> */}
            <div className="relative mx-auto flex w-fit items-center justify-center">
              <h2 className="font-bebas text-3xl  font-normal uppercase text-gold">
                OUR PROMISE
              </h2>

              <Image
                src="/images/wedding/promise-heart.png"
                alt=""
                width={187}
                height={72}
                className="absolute pointer-events-none select-none left-56 -top-16"
                // style={{
                //   top: -4,
                //   left: 160,
                //   // transform: "rotate(-26.14deg)",
                //   transformOrigin: "center",
                // }}
              />
            </div>

            {/* Quote */}
            <p
              className={`${allison.className} mx-auto mt-10 max-w-[1008px] text-center text-3xl lg:text-4xl text-black`}
            >
              “At Ace Custom Tailors, we promise to deliver a wedding suit that
              not only fits perfectly but also complements your wedding theme
              and personality, ensuring you look and feel your best on your
              special day.”
            </p>
          </div>
        </Container>
      </Section>
      <ConsultationBanner />
      {/* <Gallery  /> */}
      <ImageSection
        image="/images/gallery/Group 1605.png "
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
