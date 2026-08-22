import type { Metadata } from "next";
import MissionSection from "@/components/about/Mission";
import OurStory from "@/components/about/OurStory";
import WhatWeDo from "@/components/about/WhatWeDo";
import Container from "@/components/layout/page/Container";
import Section from "@/components/layout/page/Section";
import { Allison } from "next/font/google";
import Image from "next/image";
import { getAboutPage } from "@/lib/strapi";
import FaqAccordion from "@/components/common/FaqAccordion";
import { aboutFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

export const metadata: Metadata = {
  title: { absolute: "About Our Louisville KY Tailoring Shop | Ace Custom Tailors" },
  description:
    "Ace Custom Tailors has been cutting suits, shirts and dresses in Louisville KY for years, combining hand finishing with fittings that put the fit first.",
  alternates: { canonical: "https://ace-custom-tailors.vercel.app/about" },
  openGraph: {
    title: "About Our Louisville KY Tailoring Shop | Ace Custom Tailors",
    description:
      "Ace Custom Tailors has been cutting suits, shirts and dresses in Louisville KY for years, combining hand finishing with fittings that put the fit first.",
    url: "https://ace-custom-tailors.vercel.app/about",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

const allison = Allison({
  subsets: ["latin"],
  weight: "400",
});

const TRUST_BADGES = [
  {
    title: "FREE SHIPPING",
    body: "Free shipping on all US order or order above $200.",
    icon: "/images/custom-made/icons/Shopicon.svg",
  },
  {
    title: "30 DAYS RETURN",
    body: "Simply return it within 30 days for an exchange.",
    icon: "/images/custom-made/icons/Group 1590.svg",
  },
  {
    title: "100% PAYMENT SECURE",
    body: "We ensure secure payment with PEV",
    icon: "/images/custom-made/icons/Group 1596.svg",
  },
  {
    title: "24/7 CUSTOMER SUPPORT",
    body: "Always here to answer your questions.",
    icon: "/images/custom-made/icons/Group.svg",
  },
] as const;

export default async function Aboutus() {
  // Pull editable stats from the about-page CMS single-type (falls back to the
  // static design values).
  const cms = await getAboutPage();
  // The years figure comes from the CMS, but ignore an implausibly low value
  // (e.g. a mistyped "4") so the hero never shows "4+ Years" for a 25-year-old
  // business — the client can still edit it to any sensible number.
  const cmsYears = cms?.yearsOfExperience;
  const yearsLabel =
    typeof cmsYears === "number" && cmsYears >= 10 ? `${cmsYears}+` : "25+";

  // Editable hero stats. Prefers the CMS `stats` array (all three editable from
  // the CMS once populated); otherwise the static design values.
  const stats =
    cms?.stats && cms.stats.length > 0
      ? cms.stats
      : [
          { number: yearsLabel, label: "Years of Experience" },
          { number: "23+", label: "Product Delivered" },
          { number: "10K+", label: "Happy Customer" },
        ];
  return (
    <>
      <div className="overflow-hidden ">
        <section className="relative overflow-hidden bg-[#E9DED1]  sm:pb-0 ">
          {/* Hero */}
          <div className="relative mx-auto flex h-[280px] items-center justify-center overflow-hidden sm:h-[400px] md:h-[450px] lg:h-[650px]">
            {/* Background Text */}
            <h1
              className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            whitespace-nowrap
            font-bebas
            uppercase
            leading-none
            tracking-tighter
            text-[#7B5634]
            pointer-events-none
            select-none
            z-10
            text-[120px]
            scale-y-125
            sm:text-[80px]
            sm:tracking-[6px]
            md:text-[100px]
            lg:text-[15vw]
          "
            >
              ABOUT US
            </h1>

            {/* Tailor */}
            <div
              className="
            absolute
            left-1/2
            z-20
            -translate-x-1/2
            h-[220px]
            w-[120px]
            sm:h-[330px]
            sm:w-[190px]
            md:h-[410px]
            md:w-[240px]
            lg:h-[700px]
            lg:w-[350px]
          "
            >
              <Image
                src="/images/about/hero-man.png"
                alt="Tailor"
                fill
                priority
                className="object-contain object-bottom lg:block "
              />
            </div>
          </div>

          {/* Floating Stats */}
          <div className="relative z-30 mt-2 px-3 sm:absolute bottom-0 sm:left-1/2 sm:mt-0 sm:w-full sm:-translate-x-1/2 sm:px-5">
            <div
              className="
      relative
      mx-auto
      max-w-[860px]
      overflow-hidden
      rounded-[24px]
      border
      border-white/10
      bg-[rgba(33,33,33,0.72)]
      shadow-[0_20px_45px_rgba(0,0,0,0.28)]
      backdrop-blur-[12px]
      sm:mb-[-70px]
      sm:rounded-full
    "
            >
              {/* Subtle glass highlight */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/8 via-transparent to-transparent" />

              <div className="relative grid grid-cols-3 items-center gap-2 py-4 px-2 sm:gap-0 sm:px-0 sm:py-7 sm:pb-20">
                {/* Divider */}
                <span className="absolute left-1/3 top-1/2 h-10 -translate-y-1/2 border-l border-white/20 sm:h-12" />

                {/* Divider */}
                <span className="absolute left-2/3 top-1/2 h-10 -translate-y-1/2 border-l border-white/20 sm:h-12" />

                {stats.map((stat, i) => {
                  // Split the label onto two lines like the original design
                  // ("Years of" / "Experience"): break at the last space.
                  const label = stat.label ?? "";
                  const lastSpace = label.lastIndexOf(" ");
                  const line1 =
                    lastSpace > 0 ? label.slice(0, lastSpace) : label;
                  const line2 =
                    lastSpace > 0 ? label.slice(lastSpace + 1) : "";
                  return (
                    <div
                      key={`${stat.number}-${i}`}
                      className="flex flex-col items-center justify-center gap-1 text-center sm:flex-row sm:gap-4 sm:text-left"
                    >
                      <h3 className="font-bebas text-[28px] leading-none text-white sm:text-[52px]">
                        {stat.number}
                      </h3>

                      <div className="leading-tight">
                        <p className="font-roboto text-[12px] font-semibold text-white sm:text-[16px]">
                          {line1}
                        </p>
                        {line2 && (
                          <p className="font-roboto text-[12px] text-white/95 sm:text-[16px]">
                            {line2}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <OurStory story={cms?.story} />
        <section className="py-8">
          <div className="mx-auto w-[92%] max-w-[1280px]">
            <div className="rounded-[4px] bg-[#24211E] px-4 py-8 sm:px-6 sm:py-10 lg:px-0">
              <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">
                {TRUST_BADGES.map((badge, index) => (
                  <div
                    key={badge.title}
                    className={`
              relative flex flex-col items-center text-center
              px-3 sm:px-5 lg:px-10
              ${
                index !== TRUST_BADGES.length - 1
                  ? "md:after:absolute md:after:right-0 md:after:top-1/2 md:after:h-[80px] lg:after:h-[110px] md:after:-translate-y-1/2 md:after:border-r md:after:border-dashed md:after:border-[#B6A772]"
                  : ""
              }
            `}
                  >
                    <Image
                      src={badge.icon}
                      alt={badge.title}
                      width={42}
                      height={42}
                      className="mb-4 h-8 w-8 sm:h-10 sm:w-10 lg:mb-5 lg:h-[42px] lg:w-[42px]"
                    />

                    <h3 className="font-roboto text-[13px] font-semibold uppercase leading-tight text-white sm:text-[15px] lg:text-[16px]">
                      {badge.title}
                    </h3>

                    <p className="mt-2 max-w-[180px] font-roboto text-[12px] leading-5 text-[#D4D4D4] sm:mt-3 sm:text-[13px] sm:leading-6 lg:text-[14px] lg:leading-[22px]">
                      {badge.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <MissionSection />
        <WhatWeDo />

        <Section className="bg-white py-16 lg:py-24">
          <Container>
            <div className="mx-auto px-4 text-center sm:px-6">
              {/* Heading */}
              <div className="relative mx-auto flex w-fit items-center justify-center">
                <h2 className="font-bebas text-[2rem] tracking-tighter uppercase text-gold scale-y-125 sm:text-[2.5rem] lg:text-4xl">
                  WHY WE STAND OUT
                </h2>

                <Image
                  src="/images/about/Promise-heart.png"
                  alt="promise heart"
                  width={187}
                  height={72}
                  className="absolute pointer-events-none select-none
                  right-[-35%] -top-10 h-[56px] w-[52px]
                  sm:right-[-30%] sm:-top-12 sm:h-[72px] sm:w-[66px]
                  lg:right-[-55%] lg:-top-12 lg:h-[90px] lg:w-[83px]
                  z-10"
                />
              </div>

              {/* Quote */}
              <p
                className={`${allison.className} mx-auto mt-8 max-w-[1008px] text-center text-[1.2rem] leading-relaxed text-[#787878] sm:mt-10 sm:text-[1.6rem] lg:text-5xl selection:bg-sand`}
              >
                We pride ourselves on being more than just tailors—we’re problem
                solvers. Whether it’s hemming a pair of pants or crafting a
                bespoke suit, we approach each project with honesty and
                craftsmanship.
              </p>
            </div>
          </Container>
        </Section>

        <FaqAccordion faqs={aboutFaqs} />
        <SchemaMarkup type="faq" faqs={aboutFaqs} />
      </div>
    </>
  );
}
