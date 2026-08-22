"use client";

import WomenHero from "@/components/common/WomenHero";
import SuitCollection from "@/components/wedding-suits/SuitCollection";
import { pantTypes } from "@/data/womenhub";
import FaqAccordion from "@/components/common/FaqAccordion";
import { womenAllPantsFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import BrowseByColor from "@/components/wedding-suits/BrowseByColor";
import Link from "next/link";
import Image from "next/image";
import FeatureShowcase from "@/components/common/FeatureShowcase";
import { allPants } from "@/data/women-hub/all-pants";
import { getCollectionByCategory } from "@/lib/strapi";
import { withColors, swatchesFor } from "@/lib/women-colors";

import { useEffect, useMemo, useState } from "react";


type RentalCategory = {
  id: string | number;
  title: string;
  image: string;
};




const rentalCategories: RentalCategory[] = [
  {
    id: 1,
    title: "Business Power Look",
    image: "/images/womenhub/pants/classic-business-look.png",
  },
  {
    id: 2,
    title: "Office Elegance",
    image: "/images/womenhub/pants/modern-executive-style.png",
  },
  {
    id: 3,
    title: "Luxury Formal Style",
    image: "/images/womenhub/pants/luxury-formal-style.png",
  },
  {
    id: 4,
    title: "Formal Evening Look",
    image: "/images/womenhub/pants/smart-casual-look.png",
  },
  {
    id: 5,
    title: "Premium Office Fashion",
    image: "/images/womenhub/pants/premium-office-fashion.png",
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
  const [selectedTab, setSelectedTab] = useState("all-pants");
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  // Pre-select a sub-category tab from a ?type= deep link (e.g. a homepage/nav
  // link like /women/all-pants?type=wide-leg-pants), so the page lands on that
  // subcategory. Only applies a value that's a real tab.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && pantTypes.some((t) => t.slug === type)) setSelectedTab(type);
  }, []);

  // Live products from Strapi (women-pants category); fall back to static.
  const [pants, setPants] = useState(allPants);
  useEffect(() => {
    getCollectionByCategory("women-pants").then((rows) => {
      if (rows.length) setPants(rows as typeof allPants);
    });
  }, []);

  // Derive a base colour on each product + build swatches from what's present.
  const pantsWithColor = useMemo(() => withColors(pants), [pants]);
  const pantColors = useMemo(() => swatchesFor(pants), [pants]);

  const filteredPants = pantsWithColor.filter((item) => {
    const matchesTab =
      selectedTab === "all-pants" || item.category === selectedTab;
    const matchesColor = !selectedColor || item.color === selectedColor;
    return matchesTab && matchesColor;
  });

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
      title: "Fabric Selection",
      description: "",
    },
    {
      title: "Fit & Silhouette",
      description: "",
    },
    {
      title: "Sleeve Style",
      description: "",
    },
    {
      title: "Collar & Neckline",
      description: "",
    },
    {
      title: "Button Selection",
      description: "",
    },
    {
      title: "Monogram",
      description: "",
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
      <WomenHero
        backgroundImage="/images/womenhub/panthero-banner.png"
        eyebrow="Women's Collection"
        title="Professional Style. Perfectly Tailored."
        discount="20%"
        description="From evening elegance to everyday precision, our custom dresses are crafted with premium fabrics and expert craftsmanship for the perfect fit."
        buttonText="Book Free Consultation"
        buttonHref="/book-appointment?service=Women's Tailoring"
      />

      <BrowseByColor
        colors={pantColors}
        selectedName={selectedColor}
        onColorChange={(c) =>
          setSelectedColor((prev) => (prev === c.name ? null : c.name))
        }
      />

      <SuitCollection
      heading="BROWSE BY PANT TYPE"
        title="Pants"
        total={filteredPants.length}
        suits={filteredPants}
        tabs={pantTypes}
        activeTab={selectedTab}
        onTabChange={setSelectedTab}
      />

      <section className="py-8 mt-10">
        <div className="mx-auto w-[92%] max-w-[1280px]">
          <h2 className="text-center font-bebas text-[30px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
            Why Choose Our Pants?{" "}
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
        image="/images/womenhub/pantmeasure.png"
        title="Customize Your Pants"
        subtitle="Personalize every detail to create pants that match your lifestyle and preferences."
        features={customizationFeatures}
        buttonText="Start Customizing"
        buttonHref="/book-appointment?service=Women's Tailoring"
      />

      <section className="py-12 sm:py-16 lg:py-20 bg-[#F6F6F6]">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
          {/* Heading */}
          <div className="text-center">
            <h2 className="font-bebas text-[30px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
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
          <h2 className="text-center font-bebas text-[30px] lg:text-[48px] uppercase text-[#171717]">
            Timeless Pant Styling Ideas
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {rentalCategories.map((category) => (
              <RentalCategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-full px-4 lg:px-0">
          <div className="relative h-[280px] overflow-hidden  sm:h-[340px] lg:h-[346px] lg:rounded-none">
            {/* Background Image */}
            <Image
              src="/images/womenhub/ctapantbanner.png"
              alt="Pant Consultation"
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
                    font-bebas
                    text-black
                    leading-tight
                    lg:whitespace-nowrap
                    text-[22px]
      
                    sm:text-[28px]
      
                    md:text-[34px]
      
                    lg:text-[44px]
                    lg:leading-[32px]
                  "
                >
                 Ready to Create Your Perfect Pants?
                </h2>

                {/* Description */}
                <p
                  className="
                    mt-3
                    font-roboto
                    text-black
      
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
                  Book a complimentary consultation with our tailoring specialists and experience made-to-measure craftsmanship designed exclusively for you.
                </p>

                {/* Button */}
                <Link
                  href="/book-appointment?service=Women's Tailoring"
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

      <FaqAccordion faqs={womenAllPantsFaqs} />
      <SchemaMarkup type="faq" faqs={womenAllPantsFaqs} />
    </>
  );
}
