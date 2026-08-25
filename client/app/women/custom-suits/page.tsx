import type { Metadata } from "next";

import {PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/GoogleTestimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import { womenCustomSuitsFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Hero from "@/components/common/Hero";
import ImageSection from "@/components/common/ImageSection";
import { measureWhyChooseUs } from "@/data/womenCustom";
import ContentWithImage from "@/components/common/ContentWithImage";
import ShopByCategory from "@/components/common/ShopByCateg";
import SplitBanner from "@/components/common/SplitBanner";
import { getLandingPage, getCategoryTiles } from "@/lib/strapi";

export const metadata: Metadata = {
  title: { absolute: "Women's Custom Suits Louisville KY | Ace Custom Tailors" },
  description:
    "Women's custom suits and dresses cut to your measurements in Louisville KY, with fabric, lapel and lining choices guided by a tailor at every fitting stage.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/women/custom-suits",
  },
  openGraph: {
    title: "Women's Custom Suits Louisville KY | Ace Custom Tailors",
    description:
      "Women's custom suits and dresses cut to your measurements in Louisville KY, with fabric, lapel and lining choices guided by a tailor at every fitting stage.",
    url: "https://ace-custom-tailors.vercel.app/women/custom-suits",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};
const categories = [
  { src: "/images/categories/measure (1).png", label: "Tuxedos", href: "/women/all-tuxedos" },
  {
    src: "/images/categories/measure (2).png",
    label: "Dresses",
    href: "/women/all-dresses",
  },
  { src: "/images/categories/measure (3).png", label: "Shirts", href: "/women/all-shirts" },
  {
    src: "/images/categories/measure (4).png",
    label: "Pants",
    href: "/women/all-pants",
  },
  { src: "/images/categories/measure (1).png", label: "Tuxedos", href: "/women/all-tuxedos" },
];
export default async function CustomSuits() {
  // CMS content (Strapi single-type custom-dresses-page), falling back to static.
  const cms = await getLandingPage("custom-dresses-page");
  const cmsCategories = await getCategoryTiles();
  const shopCategories = cmsCategories.length > 0 ? cmsCategories : categories;
  const cmsFaqs =
    cms?.faqs && cms.faqs.length > 0
      ? cms.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : womenCustomSuitsFaqs;
  const heroTitle = cms?.hero?.heading
    ? `${cms.hero.heading}${cms.hero.highlight ? " " + cms.hero.highlight : ""}`
    : "Custom Dresses\nTO DEFINE YOUR STYLE";

  // WhyChooseUs: CMS eyebrow/title + merged CMS feature text (static images kept).
  const whyChooseUs = {
    ...measureWhyChooseUs,
    eyebrow: cms?.whyChooseEyebrow ?? measureWhyChooseUs.eyebrow,
    title: cms?.whyChooseTitle ?? measureWhyChooseUs.title,
    features:
      cms?.features && cms.features.length > 0
        ? measureWhyChooseUs.features.map((f, i) => ({
            ...f,
            title: cms.features?.[i]?.title ?? f.title,
            description: cms.features?.[i]?.description ?? f.description,
          }))
        : measureWhyChooseUs.features,
  };

  return (
    <>
      {/* <Hero {...measureHero} /> */}
      <Hero
        backgroundImage={cms?.hero?.backgroundImage ?? "/images/womencustom/measureHero.png"}
        title={heroTitle}
        subtitle={cms?.hero?.subheading ?? "Step into timeless elegance with suits tailored to express your confidence, grace, and individuality."}
        primaryButton={{
          text: cms?.hero?.primaryCtaLabel ?? "Schedule Your Fitting Today",
          href: cms?.hero?.primaryCtaHref ?? "/book-appointment",
        }}
        subtitleColor="text-white"
      />
      <PageShell>
        <ContentWithImage
          image={cms?.intro?.image ?? "/images/womencustom/measureabout.png"}
          imageAlt="measureAbout"
          eyebrow={cms?.intro?.eyebrow ?? "CUSTOM SUITS"}
          title={cms?.intro?.title ?? "Perfect fit, powerful style, made just for you."}
          description={cms?.intro?.paragraphs && cms.intro.paragraphs.length > 0 ? cms.intro.paragraphs : [
            "Using premium fabrics sourced globally, our custom dresses are made to highlight your unique shape and style. Ace Custom Tailors combines expert craftsmanship with modern design — from custom suits to uniform alterations — so you can conquer every room with comfort, confidence and elegance.",
            "With every stitch, we ensure that your suit not only fits perfectly but also enhances the significance of your special day. Because at Ace, we believe that every groom deserves to feel as exceptional as he looks — from your perfectly tailored suit to your custom made shoes, every detail of your wedding look is crafted just for you.",
          ]}
          stats={cms?.intro?.stats && cms.intro.stats.length > 0 ? cms.intro.stats : [
            { number: "10K+", label: "Happy Customers" },
            { number: "23K+", label: "Product Delivered" },
          ]}
        />
        <ShopByCategory title="Shop by Category" categories={shopCategories} />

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
      </PageShell>

      {/* CTA banner */}
      <Section className="">
        <SplitBanner
          backgroundImage="/images/womencustom/measureBanner.png"
          contentPosition="right"
          title={
            <h2 className="font-bebas uppercase leading-none">
              <span className="text-[34px] lg:text-[52px]  text-black">
                Bring Your{" "}
              </span>

              <span className="text-[34px] lg:text-[52px]  text-gold">
                Vision To Life!
              </span>
            </h2>
          }
          paragraphs={[
            "Have a specific dress design in mind but don't have a pattern? No Problem.",
            "Simply send us a picture of your dream custom made dresses and suits. Our expert tailors will review it and let you know if it can be custom-made for you.",
          ]}
          buttonLabel="Send Your Reference"
          buttonHref="/made-to-measure"
        />
      </Section>
      <PageShell>
        <ImageSection
          image={cms?.galleryImage ?? "/images/gallery/altGallery.png"}
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          // priority
          sectionClassName="py-16 lg:py-20"
        />
        <Testimonials sectionClassName="pb-16" />
        <CTASection />
        <FaqAccordion faqs={cmsFaqs} />
        <SchemaMarkup type="faq" faqs={cmsFaqs} />
      </PageShell>
    </>
  );
}
