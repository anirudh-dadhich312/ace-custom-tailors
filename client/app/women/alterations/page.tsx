import type { Metadata } from "next";

import { PageShell, Section } from "@/components/layout/page";
import Testimonials from "@/components/common/Testimonials/GoogleTestimonials";
import FaqAccordion from "@/components/common/FaqAccordion";
import { womenAlterationsFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import ImageSection from "@/components/common/ImageSection";
import ContentWithImage from "@/components/common/ContentWithImage";
import {
  alterationHighlights,
  womensAlterationServices,
} from "@/data/womenAlterations";
import Hero from "@/components/common/Hero";
import ServiceHighlights from "@/components/common/ServiceHighlights";
import SplitBanner from "@/components/common/SplitBanner";
import WomensAlterationServices from "@/components/womenAlterations/WomensAlterationServices";
import AlterationServiceCard from "@/components/womenAlterations/AlterationServiceCard";
import { getLandingPage } from "@/lib/strapi";
export const metadata: Metadata = {
  title: { absolute: "Women's Alterations in Louisville KY | Ace Custom Tailors" },
  description:
    "Women's alterations in Louisville KY, from dress hems and waist adjustments to resizing jackets and skirts, handled by tailors who fit garments every day.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/women/alterations",
  },
  openGraph: {
    title: "Women's Alterations in Louisville KY | Ace Custom Tailors",
    description:
      "Women's alterations in Louisville KY, from dress hems and waist adjustments to resizing jackets and skirts, handled by tailors who fit garments every day.",
    url: "https://ace-custom-tailors.vercel.app/women/alterations",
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
export default async function WomentAlterations() {
  // Women's alterations page has its OWN CMS single-type so its content can be
  // managed separately from the men's /alterations page (falls back to the
  // built-in defaults below).
  const cms = await getLandingPage("women-alterations-page");
  const cmsFaqs =
    cms?.faqs && cms.faqs.length > 0
      ? cms.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : womenAlterationsFaqs;
  return (
    <main className="bg-[#F9F9F9]">
      {/* <Hero {...AlterationsHero} /> */}

      <Hero
        backgroundImage={cms?.hero?.backgroundImage ?? "/images/womenAlterations/AlterationsHero.png"}
        title="Love Your Clothes Again with Our Tailored Women's Alterations"
        subtitle="Masterful tailoring to enhance your style and ensure the perfect fit for every garment."
        primaryButton={{
          text: "Schedule Your Fitting Today",
          href: "/book-appointment",
        }}
        textColor="text-[#FEEAD8]"
        subtitleColor="text-black"
      />
      <PageShell>
        <ContentWithImage
          image={cms?.whyChooseUs?.image ?? "/images/womenAlterations/AlterationsAbout.png"}
          imageAlt="altertaionsabout"
          eyebrow={cms?.whyChooseUs?.eyebrow ?? "ALTERATIONS"}
          title={cms?.whyChooseUs?.title ?? "Why Choose Us for Your Women's Alterations?"}
          description={cms?.whyChooseUs?.paragraphs && cms.whyChooseUs.paragraphs.length > 0 ? cms.whyChooseUs.paragraphs : [
            "Our skilled tailors provide expert bridesmaid and prom dress alterations for a wide variety of women's garments, ensuring a perfect fit and flawless look for every occasion. We understand the unique construction and fabrics of different clothing types and offer meticulous adjustments to help you look and feel your best.",
            "Every garment deserves a perfect fit. Our experienced tailors specialize in refining women's clothing with expert craftsmanship, delivering elegant alterations that enhance silhouette, comfort, and confidence for weddings, formal events, and everyday wear with exceptional attention to detail.",
          ]}
          stats={cms?.whyChooseUs?.stats && cms.whyChooseUs.stats.length > 0 ? cms.whyChooseUs.stats : [
            { number: "10K+", label: "Happy Customers" },
            { number: "23K+", label: "Product Delivered" },
          ]}
        />

        {/* <ServiceHighlights serviceHighlights={serviceHighlights} /> */}
        <ServiceHighlights
          heading="Our Women's Alteration Services"
          serviceHighlights={alterationHighlights}
        />
        <Section className="py-16 lg:py-24">
        <div className="mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-bebas scale-y-110 text-2xl uppercase leading-none tracking-normal text-[#151311] sm:text-3xl lg:text-4xl">
            OUR MOST REQUESTED SERVICES FOR WOMEN
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-black font-medium">
              Masterful tailoring to enhance your style and ensure the perfect
              fit for every garment.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 w-full">
            {womensAlterationServices.map((service) => (
              <AlterationServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </Section>
      </PageShell>

      {/* Our Women's Alteration Services */}
      
      {/* CTA banner */}
      <Section className="">
        <SplitBanner
          backgroundImage="/images/womencustom/measureBanner.png"
          contentPosition="right"
          title={
            <h2 className="font-bebas uppercase leading-none">
              <span className="text-4xl lg:text-7xl font-medium text-black">
                Redefine the Way
              </span>
            </h2>
          }
          subtitle={
            <h3 className="mt-3 font-roboto text-2xl font-semibold text-[#C4AD4A] ">
              You Wear!
            </h3>
          }
          paragraphs={[
            "Transform your favorite garments. contact us for a flawless fit today.",
          ]}
          buttonLabel="Book a Fitting"
          buttonHref="/book-appointment?service=Alterations"
        />
      </Section>
      <PageShell>
        <ImageSection
          image={cms?.galleryImage ?? "/images/gallery/Group 1904.png"}
          alt="Ace Custom Tailors Gallery"
          width={1120}
          height={520}
          sectionClassName="py-16 lg:py-24"
        />
        <Testimonials />
        {/* <CTASection /> */}
        <FaqAccordion faqs={cmsFaqs} />
        <SchemaMarkup type="faq" faqs={cmsFaqs} />
      </PageShell>
    </main>
  );
}
