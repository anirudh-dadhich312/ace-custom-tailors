"use client";

import Hero from "@/components/common/Hero";
import SuitCollection from "@/components/wedding-suits/SuitCollection";
import FaqAccordion from "@/components/common/FaqAccordion";
import BrowseByColor from "@/components/wedding-suits/BrowseByColor";
import { allWeddingSuitsFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import Link from "next/link";
import Image from "next/image";
import FeatureShowcase from "@/components/common/FeatureShowcase";

import { useEffect, useState } from "react";
import { getCollectionByCategory } from "@/lib/strapi";
import { suitTypes } from "@/data/wedding-suits-data";
import {
  allSuits,
  suitColors,
  weddingTypes,
} from "@/data/wedding-suits/all-suits";

type RentalCategory = {
  id: string | number;
  title: string;
  image: string;
};

const rentalCategories: RentalCategory[] = [
  {
    id: 1,
    title: "Classic Black Tie Wedding",
    image: "/images/wedding/classic/gallery1.png",
  },
  {
    id: 2,
    title: "Modern Navy Wedding",
    image: "/images/wedding/classic/gallery2.png",
  },
  {
    id: 3,
    title: "White Tie Luxury Wedding",
    image: "/images/wedding/classic/gallery3.png",
  },
  {
    id: 4,
    title: "Garden Wedding",
    image: "/images/wedding/classic/gallery4.png",
  },
  {
    id: 5,
    title: "Royal Formal Wedding",
    image: "/images/wedding/classic/gallery5.png",
  },
];

function RentalCategoryCard({ category }: { category: RentalCategory }) {
  return (
    <div className="overflow-hidden rounded-[6px] bg-white shadow-sm">
      <div className="relative h-48 w-full">
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-4 text-center">
        <h3 className="font-roboto text-[16px] font-semibold text-[#171717]">
          {category.title}
        </h3>
      </div>
    </div>
  );
}

export default function WomenPantPage() {
  const [selectedTab, setSelectedTab] = useState("all-suits");
  // Browse-by wedding-type and browse-by-colour filters (client brief).
  const [selectedType, setSelectedType] = useState("all");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // Pre-select the wedding type from a ?type= deep link (e.g. the wedding
  // landing page's category tiles), so the tile lands on a filtered view.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && weddingTypes.some((t) => t.id === type)) {
      setSelectedType(type);
    }
  }, []);

  // Live products from Strapi (wedding-suits category), limited to the suit
  // sub-styles these tabs use; fall back to static.
  const SUIT_STYLES = [
    "classic",
    "tuxedo",
    "three-piece",
    "double-breasted",
    "slim-fit",
    "linen",
  ];
  const [suits, setSuits] = useState(allSuits);
  useEffect(() => {
    getCollectionByCategory("wedding-suits").then((rows) => {
      const styled = rows.filter((r) => SUIT_STYLES.includes(r.category));
      if (!styled.length) return;
      // getCollectionByCategory doesn't return `color`/`weddingType`, which the
      // colour + wedding-type filters rely on. Merge the live row onto the
      // matching static suit (by slug) so those attributes are preserved —
      // otherwise selecting a colour or wedding type would filter every live
      // product out. Live rows with no static match keep their live data (they
      // just won't carry colour/type metadata, so they only show under "all").
      const staticBySlug = new Map(allSuits.map((s) => [s.slug, s]));
      const merged = styled.map((r) => {
        const base = staticBySlug.get((r as { slug?: string }).slug ?? "");
        return base ? { ...base, ...r } : r;
      });
      setSuits(merged as typeof allSuits);
    });
  }, []);

  const filteredSuits = suits.filter((item) => {
    const matchesTab =
      selectedTab === "all-suits" || item.category === selectedTab;
    const matchesType =
      selectedType === "all" ||
      (item as { weddingType?: string }).weddingType === selectedType;
    const matchesColor =
      !selectedColor ||
      (item as { color?: string }).color === selectedColor;
    return matchesTab && matchesType && matchesColor;
  });

  // Deep-link the current curated selection into the full /shop catalog, so the
  // shopper can always jump from these highlights to every matching product
  // (the real 80-item catalog, one filter engine — no dead-ends). /shop reads
  // ?category / ?color / ?q and validates them against the live catalog.
  const shopHref = (() => {
    const params = new URLSearchParams();
    params.set("category", "Wedding Suit");
    if (selectedColor) params.set("color", selectedColor);
    // Suit type (tab) and wedding type become a free-text search the shop runs
    // against product name / type.
    const terms: string[] = [];
    if (selectedTab && selectedTab !== "all-suits") {
      terms.push(selectedTab.replace(/-/g, " "));
    }
    if (selectedType && selectedType !== "all") terms.push(selectedType);
    if (terms.length) params.set("q", terms.join(" "));
    return `/shop?${params.toString()}`;
  })();

  // Human summary of the active selection for the CTA label.
  const shopCtaLabel = (() => {
    const bits: string[] = [];
    if (selectedColor) bits.push(selectedColor);
    if (selectedTab && selectedTab !== "all-suits")
      bits.push(selectedTab.replace(/-/g, " "));
    const noun = bits.length
      ? `${bits.join(" ")} wedding suits`
      : "wedding suits";
    return `See all ${noun} in Shop`;
  })();

  const steps = [
    {
      title: "Consultation",
      description: "Discuss your wedding style and tailoring requirements.",
      image: "/images/rental-suit/fitting.png",
    },
    {
      title: "Measurements",
      description: "Professional measurements for the perfect fit..",
      image: "/images/rental-suit/measurement.png",
    },
    {
      title: "Tailoring",
      description:
        "Expert craftsmanship with precision and attention to detail.",
      image: "/images/wedding/classic/tailoring.png",
    },
    {
      title: "Final Fitting",
      description: "Final adjustments ensure a flawless fit.",
      image: "/images/rental-suit/return.png",
    },
    {
      title: "Delivery",
      description:
        "Receive your custom suit, perfectly prepared for your wedding day.",
      image: "/images/wedding/classic/delivery.png",
    },
  ];

  const customizationFeatures = [
    {
      title: "Fabric",
      description: "Choose from premium wool, linen, and luxury blends.",
    },
    {
      title: "Lapel Style",
      description: "Notch, Peak, or Shawl lapels.",
    },
    {
      title: "Buttons",
      description: "Select your preferred button style and finish.",
    },
    {
      title: "Lining",
      description: "Premium interior lining with custom colors.",
    },
    {
      title: "Pocket Style",
      description: "Flap, Patch, or Welt pockets.",
    },
    {
      title: "Monogram",
      description: "Add your initials for a personalized touch.",
    },
  ];

  const TRUST_BADGES = [
    {
      title: "Premium Fabrics",
      body: "Luxury fabrics sourced from world-class mills for exceptional quality and comfort.",
      icon: "/images/rental-suit/icons/Diamond.svg",
    },
    {
      title: "Perfect Fit",
      body: "Every suit is made-to-measure for a flawless fit and all-day confidence.",
      icon: "/images/rental-suit/icons/suit.svg",
    },
    {
      title: "Timeless Style",
      body: "Elegant designs that never go out of style, perfect for every wedding. ",
      icon: "/images/rental-suit/icons/Clock.svg",
    },
    {
      title: "Made to Measure",
      body: "Expert tailoring with meticulous attention to every detail.",
      icon: "/images/about/measure.svg",
    },
  ] as const;

  return (
    <>
      <Hero
        backgroundImage="/images/wedding/classic/ClassicHero.png"
        title="Classic Wedding Suits"
        subtitle="Discover our handcrafted collection of classic wedding suits, tailored with premium fabrics for timeless style, comfort, and confidence on your special day."
        primaryButton={{
          text: "Book Free Consultation",
          href: "/book-appointment?service=Wedding Suits",
        }}
        textColor="text-black"
        subtitleColor="text-black"
      />

      {/* --- Filters grouped together, above the results --- */}

      {/* Browse by wedding type */}
      <section className="pt-10">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
          <h2 className="text-center font-bebas text-[28px] leading-none text-[#171717] sm:text-[34px] lg:text-[40px]">
            Browse by Wedding Type
          </h2>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {weddingTypes.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setSelectedType(t.id)}
                aria-pressed={selectedType === t.id}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-colors ${
                  selectedType === t.id
                    ? "border-[#9B8538] bg-[#9B8538] text-white"
                    : "border-neutral-300 text-[#333] hover:border-[#9B8538] hover:text-[#9B8538]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by colour — grouped with the other filters, above the grid */}
      <BrowseByColor
        colors={suitColors}
        selectedName={selectedColor}
        onColorChange={(c) =>
          setSelectedColor((prev) => (prev === c.name ? null : c.name))
        }
      />

      {/* Jump from these curated highlights to the full catalog, pre-filtered. */}
      <div className="mx-auto mt-8 flex max-w-[1280px] justify-center px-4">
        <Link
          href={shopHref}
          className="inline-flex items-center gap-2 rounded-full border border-[#9B8538] px-7 py-3 font-roboto text-[15px] font-semibold text-[#8F7B2F] transition-colors hover:bg-[#9B8538] hover:text-white"
        >
          {shopCtaLabel}
          <span aria-hidden>→</span>
        </Link>
      </div>

      {/* Suit-type tabs + the filtered product grid (results) */}
      <SuitCollection
        heading="BROWSE BY SUIT TYPE"
        title="Suits"
        total={filteredSuits.length}
        suits={filteredSuits}
        tabs={suitTypes}
        activeTab={selectedTab}
        onTabChange={setSelectedTab}
      />

      <section className="py-8 mt-10">
        <div className="mx-auto w-[92%] max-w-[1280px]">
          <h2 className="text-center font-bebas text-[28px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
            Why Choose ACE Custom Tailors?{" "}
          </h2>
          <div className="rounded-[4px] bg-[#24211E] px-4 py-8 sm:px-6 sm:py-10 lg:px-0 mt-10">
            <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">
              {TRUST_BADGES.map((badge, index) => (
                <div
                  key={badge.title}
                  className={`relative flex flex-col items-center px-3 text-center sm:px-5 lg:px-10 ${
                    index !== TRUST_BADGES.length - 1
                      ? "md:after:absolute md:after:right-0 md:after:top-1/2 md:after:h-[80px] md:after:-translate-y-1/2 md:after:border-r md:after:border-dashed md:after:border-[#B6A772] lg:after:h-[110px]"
                      : ""
                  }`}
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

      <FeatureShowcase
        image="/images/rental-suit/featured-collection.png"
        title="Customize Your Wedding Suit"
        subtitle="Personalize every detail to create a wedding suit that matches your style and the occasion."
        features={customizationFeatures}
        buttonText="Start Customizing"
        buttonHref="/book-appointment?service=Wedding Suits"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-[#F6F6F6]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
          {/* Heading */}
          <div className="text-center">
            <h2 className="font-bebas text-[28px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
              Our Made-to-Measure Process
            </h2>

            <div className="mx-auto mt-3 h-[2px] w-[90px] bg-[#9B8538] sm:w-[120px]" />
          </div>

          {/* Content */}
          <div className="mt-8 rounded-[4px] px-5 py-8 sm:mt-10 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-y-12 lg:grid-cols-5 lg:gap-8">
              {steps.map((step) => (
                <div
                  key={step.title}
                  className="flex flex-col items-center text-center"
                >
                  {/* Circle Image */}
                  <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full sm:h-[82px] sm:w-[82px] lg:w-[100px] lg:h-[98px]">
                    <Image
                      src={step.image}
                      alt={step.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 font-roboto text-[15px] font-semibold text-[#171717] sm:mt-5 sm:text-[16px]">
                    {step.title}
                  </h3>

                  {/* Divider */}
                  <div className="mt-3 flex items-center gap-[6px]">
                    <span className="h-[5px] w-[5px] rounded-full bg-[#9B8538]" />
                    <div className="h-[2px] w-[36px] bg-[#9B8538] sm:w-[42px]" />
                    <span className="h-[5px] w-[5px] rounded-full bg-[#9B8538]" />
                  </div>

                  {/* Description */}
                  <p className="mt-3 max-w-[170px] font-roboto text-[13px] leading-6 text-[#7B7B7B] sm:mt-4 sm:max-w-[180px] sm:text-[14px] sm:leading-[24px]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
          <h2 className="text-center font-bebas text-[48px] uppercase text-[#171717]">
            Wedding Inspiration{" "}
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {rentalCategories.map((category) => (
              <RentalCategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
          <div className="relative h-[280px] overflow-hidden rounded-[12px] sm:h-[340px] lg:h-[346px] lg:rounded-none">
            {/* Background Image */}
            <Image
              src="/images/wedding/consultation-banner.png"
              alt="Wedding Consultation"
              fill
              priority
              className="object-cover "
            />

            {/* Content */}
            <div className="absolute inset-0 flex items-center">
              <div
                className="
                  w-full
                  max-w-[320px]
                  pl-5
                  pr-5
      
                  sm:max-w-[420px]
                  sm:pl-8
      
                  md:max-w-[470px]
                  md:pl-12
      
                  lg:max-w-[520px]
                  lg:pl-[160px]
                "
              >
                {/* Heading */}
                <h2
                  className="
                    font-roboto
                    text-white
                    leading-tight
                    whitespace-nowrap
                    text-[22px]
                    font-bold
                    sm:text-[28px]
      
                    md:text-[24px]
      
                    lg:text-[24px]
                  
                  "
                >
                 Ready to Find Your 
                 <br />
                 Perfect Wedding Suit?
                </h2>

                {/* Description */}
                <p
                  className="
                    mt-3
                    font-roboto
                    text-[#ACACAC]
      
                    text-[13px]
                    leading-6
      
                    sm:text-[15px]
      
                    md:text-[16px]
                    md:leading-7
      
                    lg:mt-3
                    lg:w-[500px]
                    lg:text-[16px]
                    lg:leading-[28px]
                  "
                >
                  Book a complimentary consultation with our tailoring specialists and create a custom wedding suit that reflects your style, personality, and unforgettable celebration.
                </p>

                {/* Button */}
                <Link
                  href="/book-appointment?service=Wedding Suits"
                  className="
                    mt-5
                    inline-flex
      
                    h-[42px]
                    w-full
                    max-w-[220px]
      
                    items-center
                    justify-center
      
                    rounded-[4px]
                    bg-[#8F7B2F]
      
                    px-6
      
                    font-roboto
                    text-[15px]
                    font-semibold
                    text-white
      
                    transition
                    hover:bg-[#7A6928]
      
                    sm:w-[190px]
      
                    lg:mt-10
                    lg:h-[39px]
                    lg:w-[173px]
                    lg:text-[18px]
                    whitespace-nowrap
                  "
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion faqs={allWeddingSuitsFaqs} />
      <SchemaMarkup type="faq" faqs={allWeddingSuitsFaqs} />
    </>
  );
}
