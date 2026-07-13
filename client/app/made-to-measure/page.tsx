import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import Hero from "@/components/wedding-suits/Hero";
// import AboutSection from "@/components/wedding-suits/AboutSection";
import ImageSection from "@/components/common/ImageSection";
import { measureHero, measureWhyChooseUs } from "@/data/madeToMeasure";
import ContentWithImage from "@/components/common/ContentWithImage";
import ShopByCategory from "@/components/common/ShopByCateg";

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
  { src: "/images/categories/measure (1).png ", label: "Suits" },
  {
    src: "/images/categories/measure (2).png",
    label: "Dresses",
  },
  { src: "/images/categories/measure (3).png", label: "Wedding Suits" },
  {
    src: "/images/categories/measure (4).png",
    label: "Shirts",
  },
  {
    src: "/images/categories/measure (4).png",
    label: "Pants",
  },

];
export default function MadeToMeasure() {
  return (
    <>
      <Hero {...measureHero} />
      <PageShell>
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
        <ShopByCategory title="Shop by Category" categories={categories} />

        <WhyChooseUs {...measureWhyChooseUs} />
        <ProcessTimeline />
      </PageShell>

      {/* banner */}
      <Section className="bg-white py-20 lg:py-24">
        {/* Mobile */}
        <div className="overflow-hidden rounded-[2px] lg:hidden">
          <div
            className="h-[260px] bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/measure/measureBanner.png')",
            }}
          />

          <div className="bg-white px-6 py-8">
            <h2 className="font-bebas uppercase leading-none">
              <span className="text-[34px] text-black">Bring Your </span>
              <span className="text-[34px] text-gold">Vision To Life!</span>
            </h2>

            <div className="mt-6 space-y-6">
              <p className="font-roboto text-lg font-medium leading-8 text-black">
                Have a specific dress design in mind but don't have a pattern?
                No Problem.
              </p>

              <p className="font-roboto text-lg font-medium leading-8 text-black">
                Simply send us a picture of your dream custom made dresses and
                suits. Our expert tailors will review it and let you know if it
                can be custom-made for you.
              </p>
            </div>
          </div>
        </div>

        {/* Desktop */}
        <div
          className="relative hidden h-[500px]  overflow-hidden rounded-[2px] bg-cover bg-top bg-no-repeat lg:block"
          style={{
            backgroundImage: "url('/images/measure/measureBanner.png')",
          }}
        >
          {/* Right aligned content */}
          <div className="ml-auto flex h-full w-[52%] items-center px-20">
            <div>
              <h2 className="font-bebas uppercase leading-none">
                <span className="text-[52px] font-medium tracking-tight text-black">
                  Bring Your{" "}
                </span>
                <span className="text-[52px] font-medium tracking-tight text-gold">
                  Vision To Life!
                </span>
              </h2>

              <div className="mt-12 space-y-10">
                <p className="max-w-[620px] font-roboto text-[20px] font-medium leading-[40px] text-black">
                  Have a specific dress design in mind but don't have a pattern?
                  No Problem.
                </p>

                <p className="max-w-[640px] font-roboto text-[20px] font-medium leading-[40px] text-black">
                  Simply send us a picture of your dream custom made dresses and
                  suits. Our expert tailors will review it and let you know if
                  it can be custom-made for you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <PageShell>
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
    </>
  );
}
