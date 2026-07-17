import type { Metadata } from "next";

import { Container, PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/Testimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import Hero from "@/components/common/Hero";
import ImageSection from "@/components/common/ImageSection";
import { measureHero, measureWhyChooseUs } from "@/data/womenCustom";
import ContentWithImage from "@/components/common/ContentWithImage";
import ShopByCategory from "@/components/common/ShopByCateg";
import SplitBanner from "@/components/common/SplitBanner";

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
export default function CustomSuits() {
  return (
    <>
      {/* <Hero {...measureHero} /> */}
      <Hero
        backgroundImage="/images/womencustom/measureHero.png"
        title="Custom Dresses TO DEFINE YOUR STYLE"
        subtitle="Step into timeless elegance with suits tailored to express your confidence, grace, and individuality."
        primaryButton={{
          text: "Schedule Your Fitting Today",
          href: "/book-appointment",
        }}
        subtitleColor="text-white"
      />
      <PageShell>
        <ContentWithImage
          image="/images/womencustom/measureabout.png"
          imageAlt="measureAbout"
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

      {/* CTA banner */}
      <Section className="">
        <SplitBanner
          backgroundImage="/images/womencustom/measureBanner.png"
          contentPosition="right"
          title={
            <h2 className="font-bebas uppercase leading-none">
              <span className="text-[34px] lg:text-[52px] font-medium text-black">
                Bring Your{" "}
              </span>

              <span className="text-[34px] lg:text-[52px] font-medium text-gold">
                Vision To Life!
              </span>
            </h2>
          }
          paragraphs={[
            "Have a specific dress design in mind but don't have a pattern? No Problem.",
            "Simply send us a picture of your dream custom made dresses and suits. Our expert tailors will review it and let you know if it can be custom-made for you.",
          ]}
          // buttonLabel="Get Started"
          // buttonHref="/contact"
        />
      </Section>
      <PageShell>
        <ImageSection
          image="/images/gallery/altGallery.png"
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          // priority
          sectionClassName="py-16 lg:py-20"
        />
        <Testimonials sectionClassName="pb-16" />
        <CTASection />
        <FaqAccordion />
      </PageShell>
    </>
  );
}
