import type { Metadata } from "next";

import { weddingFaqs } from "@/data/page-faqs";
import { Container, PageShell, Section } from "@/components/layout/page";
import WhyChooseUs from "@/components/common/WhyChooseUs/WhyChooseUs";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import Testimonials from "@/components/common/Testimonials/GoogleTestimonials";
import CTASection from "@/components/common/CTASection";
import FaqAccordion from "@/components/common/FaqAccordion";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Hero from "@/components/common/Hero";
import {
  consultationBanner,
  weddingWhyChooseUs,
} from "@/data/weddingSuits";
import Image from "next/image";
import { Allison } from "next/font/google";
import ImageSection from "@/components/common/ImageSection";
import CTABanner from "@/components/common/CTABanner";
import ContentWithImage from "@/components/common/ContentWithImage";
import ShopByCategory from "@/components/common/ShopByCateg";
import { getLandingPage } from "@/lib/strapi";
const allison = Allison({
  subsets: ["latin"],
  weight: "400",
});
export const metadata: Metadata = {
  title: { absolute: "Wedding Suits and Tuxedos Louisville | Ace Custom Tailors" },
  description:
    "Wedding suits and tuxedos tailored for grooms and groomsmen in Louisville KY, with matched fabrics, scheduled fittings and a fit that photographs cleanly.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/wedding-suits",
  },
  openGraph: {
    title: "Wedding Suits and Tuxedos Louisville | Ace Custom Tailors",
    description:
      "Wedding suits and tuxedos tailored for grooms and groomsmen in Louisville KY, with matched fabrics, scheduled fittings and a fit that photographs cleanly.",
    url: "https://ace-custom-tailors.vercel.app/wedding-suits",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};
// Wedding-specific browse tiles. Each deep-links to the wedding browse view
// pre-filtered by that wedding type (Formal / Destination / Informal /
// Traditional), so the "Shop by Category" strip is a real, working flow.
const categories = [
  {
    src: "/images/categories/wedding (3).png",
    label: "Formal Weddings",
    href: "/wedding-suits/all-suits?type=Formal",
  },
  {
    src: "/images/categories/wedding (2).png",
    label: "Destination Wedding",
    href: "/wedding-suits/all-suits?type=Destination",
  },
  {
    src: "/images/categories/wedding (1).png",
    label: "Informal Wedding",
    href: "/wedding-suits/all-suits?type=Informal",
  },
  {
    src: "/images/categories/wedding (4).png",
    label: "Traditional Wedding",
    href: "/wedding-suits/all-suits?type=Traditional",
  },
];
export default async function WeddingSuits() {
  // CMS content (Strapi single-type), every field falling back to static.
  const cms = await getLandingPage("wedding-suits-page");
  // Use the wedding-specific browse tiles (not the generic site categories).
  const shopCategories = categories;
  const cmsFaqs =
    cms?.faqs && cms.faqs.length > 0
      ? cms.faqs.map((f) => ({ q: f.question, a: f.answer }))
      : undefined;
  const faqs = cmsFaqs ?? weddingFaqs;
  const heroTitle = cms?.hero?.heading
    ? `${cms.hero.heading}${cms.hero.highlight ? " " + cms.hero.highlight : ""}`
    : "MAKE A STATEMENT\nON YOUR WEDDING DAY";

  // WhyChooseUs: CMS eyebrow/title + merged CMS feature text (static images kept).
  const whyChooseUs = {
    ...weddingWhyChooseUs,
    eyebrow: cms?.whyChooseEyebrow ?? weddingWhyChooseUs.eyebrow,
    title: cms?.whyChooseTitle ?? weddingWhyChooseUs.title,
    features:
      cms?.features && cms.features.length > 0
        ? weddingWhyChooseUs.features.map((f, i) => ({
            ...f,
            title: cms.features?.[i]?.title ?? f.title,
            description: cms.features?.[i]?.description ?? f.description,
          }))
        : weddingWhyChooseUs.features,
  };

  return (
    <>
      {/* <Hero {...weddingHero} /> */}
      <Hero
        backgroundImage={
          cms?.hero?.backgroundImage ?? "/images/wedding/wedingSuitHero.png"
        }
        title={heroTitle}
        subtitle={
          cms?.hero?.subheading ??
          "Tailored to Perfection, Crafted for Memories"
        }
        primaryButton={{
          text: cms?.hero?.primaryCtaLabel ?? "Schedule Your Fitting Today",
          href: cms?.hero?.primaryCtaHref ?? "/book-appointment",
        }}
        textColor="text-white"
        subtitleColor="text-white"
      />
      <PageShell>
        <ContentWithImage
          image={cms?.intro?.image ?? "/images/wedding/Rectangle 2747.png"}
          imageAlt="Wedding Suit"
          eyebrow={cms?.intro?.eyebrow ?? "WEDDING SUITS"}
          title={
            cms?.intro?.title ??
            "Elevate Your Wedding Day with a Suit Tailored Just for You"
          }
          description={
            cms?.intro?.paragraphs && cms.intro.paragraphs.length > 0
              ? cms.intro.paragraphs
              : [
                  "At Ace Custom Tailors, your wedding suit isn’t just clothing—it’s a statement of who you are. Our custom wedding suits are meticulously handcrafted from the world's most luxurious fabrics, ensuring you walk down the aisle with confidence and style. Recognized among the finest tailors in Lexington and Louisville, Ace Custom Tailors brings unmatched craftsmanship to every wedding. Whether you envision a classic black tuxedo, a modern velvet jacket, or a suit that matches the theme of your wedding, we are dedicated to bringing your vision to life.",

                  "With every stitch, we ensure that your suit not only fits perfectly but also enhances the significance of your special day. Because at Ace, we believe that every groom deserves to feel as exceptional as he looks — from your perfectly tailored suit to your custom made shoes, every detail of your wedding look is crafted just for you.",
                ]
          }
          stats={
            cms?.intro?.stats && cms.intro.stats.length > 0
              ? cms.intro.stats
              : [
                  { number: "10K+", label: "Happy Customers" },
                  { number: "23K+", label: "Product Delivered" },
                ]
          }
        />
        <ShopByCategory title="Browse Weddings by Type" categories={shopCategories} />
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
        {/* promise */}
        <Section className="bg-white py-16 ">
          <Container>
            <div className="mx-auto text-center">
              {/* Heading */}

              <div className="relative mx-auto flex w-fit items-center justify-center ">
                <h2 className="font-bebas text-2xl sm:text-3xl md:text-4xl font-normal uppercase text-gold">
                  OUR PROMISE
                </h2>

                <Image
                  src="/images/wedding/promise-heart.png"
                  alt="promise heart"
                  width={187}
                  height={72}
                  className="absolute pointer-events-none select-none left-32 -top-20"
                />
              </div>

              {/* Quote */}
              <p
                className={`${allison.className} mx-auto mt-10 max-w-[1008px] text-center text-3xl lg:text-5xl text-black`}
              >
                “At Ace Custom Tailors, we promise to deliver a wedding suit
                that not only fits perfectly but also complements your wedding
                theme and personality, ensuring you look and feel your best on
                your special day.”
              </p>
            </div>
          </Container>
        </Section>
        {/* <ConsultationBanner /> */}
        <CTABanner
          title={cms?.consultationBanner?.title ?? consultationBanner.title}
          subtitle={
            cms?.consultationBanner?.subtitle ?? consultationBanner.subtitle
          }
          description={
            cms?.consultationBanner?.description ??
            consultationBanner.description
          }
          buttonText={
            cms?.consultationBanner?.buttonText ??
            consultationBanner.buttonText
          }
          image={cms?.consultationBanner?.image ?? consultationBanner.image}
          imageposition="right-[0px]"
        />
        {/* <Gallery  /> */}
        <ImageSection
          image={cms?.galleryImage ?? "/images/gallery/Group 1605.png"}
          alt="Ace Custom Tailors Gallery"
          width={1120}
          // height={520}
          // priority
        />
        <Testimonials sectionClassName="py-16" />
        <CTASection />
        <FaqAccordion faqs={cmsFaqs ?? weddingFaqs} />
        <SchemaMarkup type="faq" faqs={cmsFaqs ?? weddingFaqs} />
      </PageShell>
    </>
  );
}
