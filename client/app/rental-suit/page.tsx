
import Image from "next/image";
import RentalCategoryCard from "@/components/rental-suit/Rental-Category";
import { rentalCategories } from "@/data/rental-suit";
import RentalCard from "@/components/rental-suit/Rental-Collection";
import { featuredRentals } from "@/data/rental-suit";
import Link from "next/link";
import FaqAccordion from "@/components/common/FaqAccordion";
import { rentalFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import RentalPackages from "@/components/rental-suit/Rental-Package";
import RentalEnquiryForm from "@/components/rental/RentalEnquiryForm";
import { rentalPackages, rentalPageConfig } from "@/data/rental-suit";
import {
  getRentalCategories,
  getRentalItems,
  getRentalPackages,
} from "@/lib/strapi";

const TRUST_BADGES = [
  {
    title: "Premium Designer Collection",
    body: "Wear luxury tuxedos from our exclusive collection",
    icon: "/images/rental-suit/icons/Diamond.svg",
  },
  {
    title: "Perfect Fit",
    body: "Professional fitting and alterations included.",
    icon: "/images/rental-suit/icons/suit.svg",
  },
  {
    title: "Affordable Luxury",
    body: "Enjoy premium style without the commitment of buying.",
    icon: "/images/rental-suit/icons/Tag.svg",
  },
  {
    title: "Ready on Time",
    body: "Fast preparation and hassle-free pickup.",
    icon: "/images/rental-suit/icons/Clock.svg",
  },
] as const;

const steps = [
  {
    title: "Choose Your Style",
    description: "Browse our collection and select your perfect tuxedo.",
    image: "/images/rental-suit/style.png",
  },
  {
    title: "Book Fitting",
    description: "Schedule an appointment at your convenience.",
    image: "/images/rental-suit/fitting.png",
  },
  {
    title: "Measurements",
    description: "We take precise measurements for the perfect fit.",
    image: "/images/rental-suit/measurement.png",
  },
  {
    title: "Pickup",
    description: "Collect your tuxedo before your special event.",
    image: "/images/rental-suit/pickup.png",
  },
  {
    title: "Return",
    description: "Return it after your event—simple and hassle-free.",
    image: "/images/rental-suit/return.png",
  },
];

export default async function RentalSuitPage() {
  // Live rental catalog from Strapi; fall back to the bundled static data.
  const [cmsCategories, cmsItems, cmsPackages] = await Promise.all([
    getRentalCategories(),
    getRentalItems(),
    getRentalPackages(),
  ]);
  const categories = cmsCategories.length > 0 ? cmsCategories : rentalCategories;
  const items = cmsItems.length > 0 ? cmsItems : featuredRentals;
  const packages = cmsPackages.length > 0 ? cmsPackages : rentalPackages;
  return (
    <>
      {/* Hero */}
      <main className="bg-[#f9f9f9]">
        <section
          className="relative h-[420px] sm:h-[520px] md:h-[620px] lg:h-[720px]"
          aria-label="Premium Tuxedo Rentals for Every Occasion"
        >
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/rental-suit/rental-hero.png')",
            }}
          />

          {/* Content */}
          <div className="relative mx-auto flex h-full max-w-[1280px] items-center px-5 sm:px-8 lg:px-0">
            <div className="w-full max-w-[760px] lg:max-w-[650px]">
              <h1 className="font-bebas text-[42px] leading-[44px] text-white sm:text-[54px] sm:leading-[56px] md:text-[68px] md:leading-[68px] lg:text-[72px] lg:leading-[72px]">
                Premium Tuxedo Rentals
                <br />
                for Every Occasion
              </h1>

              <p className="mt-5 max-w-[620px] font-roboto text-[15px] leading-7 text-white/90 sm:text-[16px] sm:leading-8 lg:text-[18px] lg:leading-[32px]">
                Look your best without the commitment of buying. Rent premium
                tuxedos and formal suits tailored for weddings, galas, proms,
                business events, and special occasions.
              </p>

              <Link
                href="#rental-enquiry"
                className="mt-8 inline-flex h-[48px] items-center justify-center rounded-[4px] bg-[#9B8538] px-8 font-roboto text-[16px] font-medium text-white transition hover:bg-[#8A772F]"
              >
                Book Your Rental
              </Link>
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-8 mt-10">
          <div className="mx-auto w-[92%] max-w-[1280px]">
            <h2 className="text-center font-bebas text-[28px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
              Why Choose Our Rental Service?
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

        {/* Rental Categories */}
        <section className="py-20">
          <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
            <h2 className="text-center font-bebas text-[48px] uppercase text-[#171717]">
              Rental Categories
            </h2>

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {categories.map((category) => (
                <RentalCategoryCard key={category.id} category={category} />
              ))}
            </div>

            <div className="mt-14  justify-center hidden ">
              <Link
                href="#rental-enquiry"
                className="flex h-[44px] w-[180px] items-center justify-center rounded-[4px] border border-[#B8B8B8] bg-white font-roboto text-[18px] font-medium text-[#8A7A2F] transition hover:bg-[#8A7A2F] hover:text-white"
              >
                View All Collections
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F6F6F6]">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
            {/* Heading */}
            <div className="text-center">
              <h2 className="font-bebas text-[28px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
                HOW IT WORKS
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
                    <div className="relative h-[72px] w-[72px] overflow-hidden rounded-full sm:h-[82px] sm:w-[82px]">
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

        {/* Featured Rental Collection */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-4">
            {/* Heading */}
            <div className="text-center">
              <h2 className="font-bebas text-[38px] leading-none text-[#171717] lg:text-[48px]">
                FEATURED RENTAL COLLECTION
              </h2>

              <div className="mx-auto mt-3 h-[2px] w-[150px] bg-[#9B8538]" />
            </div>

            {/* Cards */}
            <div className="mt-8 grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {items.map((item) => (
                <RentalCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Collection Banner */}
        <section className="py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
            <div className="grid overflow-hidden bg-white lg:grid-cols-[56%_44%]">
              {/* Left Image */}
              <div className="relative h-[320px] lg:h-[305px]">
                <Image
                  src="/images/rental-suit/featured-collection.png"
                  alt="Featured Rental Collection"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Right Content */}
              <div className="flex items-center bg-white px-8 lg:px-8">
                <div className="w-full">
                  <h2 className="font-bebas text-[40px] leading-none text-[#171717]">
                    FEATURED RENTAL COLLECTION
                  </h2>

                  <div className="mt-10 grid grid-cols-1 gap-y-6 sm:grid-cols-2 sm:gap-x-10">
                    {[
                      "Premium Jacket",
                      "Matching Pants",
                      "Vest / Cummerbund",
                      "Bow Tie / Necktie",
                      "Pocket Square",
                      "Garment Bag",
                      "Free Fitting & Adjustments",
                    ].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <span className="text-[18px] text-[#9B8538]">★</span>
                        <span className="font-roboto text-[16px] font-medium text-[#171717]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Packages - Using the dynamic component */}
        <RentalPackages
          packages={packages}
          sectionTitle={rentalPageConfig.sectionTitle}
          sectionSubtitle={rentalPageConfig.sectionSubtitle}
          ctaText={rentalPageConfig.ctaText}
          ctaLink={rentalPageConfig.ctaLink}
          showPrice={rentalPageConfig.showPrice}
          columns={rentalPageConfig.columns}
          showBadge={rentalPageConfig.showBadge}
          titleColor={rentalPageConfig.titleColor}
          accentColor={rentalPageConfig.accentColor}
          bgColor={rentalPageConfig.bgColor}
        />

        {/* Rental Consultation Banner */}
        <section className="py-12 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-[1280px] px-4">
            <div className="relative overflow-hidden rounded-[16px] lg:h-[262px]">
              {/* Background */}
              <Image
                src="/images/build-suit/consultation-banner.png"
                alt="Rental Consultation"
                fill
                priority
                className="object-cover"
              />

              {/* Content */}
              <div className="relative flex min-h-[420px] items-center px-6 py-10 sm:min-h-[360px] sm:px-10 lg:min-h-0 lg:h-full lg:px-14">
                <div className="lg:ml-[33%] ml-auto flex w-full flex-col items-center gap-10 text-center md:max-w-[760px] lg:flex-row lg:items-center lg:justify-end lg:gap-10 lg:text-left">
                  {/* Left Content */}
                  <div className="w-full max-w-[360px] lg:ml-20">
                    <h2 className="font-roboto text-[28px] font-bold leading-tight text-white sm:text-[32px] lg:text-[24px] lg:leading-[30px]">
                      Looking Sharp Has Never
                      <br />
                      Been Easier
                    </h2>

                    <p className="mt-4 text-[15px] leading-7 text-white/80 sm:text-[16px]">
                      Reserve your tuxedo today and experience premium tailoring
                      with a perfect fit.
                    </p>

                    <Link
                      href="/book-appointment?service=Rentals"
                      className="mt-6 inline-flex h-[44px] w-full items-center justify-center rounded-[4px] bg-[#7D702B] px-6 text-[15px] font-semibold text-white transition hover:bg-[#8A772F] sm:w-auto sm:min-w-[180px] lg:h-[39px] lg:w-[164px]"
                    >
                      Book Your Rental
                    </Link>
                  </div>

                  {/* Divider (Desktop Only) */}
                  <div className="hidden h-[150px] w-px bg-white/20 lg:block" />

                  {/* Features */}
                  <div className="grid w-full max-w-[260px] grid-cols-1 gap-5 text-left sm:grid-cols-2 sm:max-w-[520px] lg:grid-cols-1 lg:max-w-none lg:gap-7">
                    {["Expert Tailors", "Premium Quality", "On-Time Guarantee"].map(
                      (item) => (
                        <div key={item} className="flex items-center gap-3">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="#9B8538"
                            className="shrink-0"
                          >
                            <path d="M12 2l2.9 6.3 6.9.6-5.2 4.5 1.6 6.6L12 16.9 5.8 20l1.6-6.6L2.2 8.9l6.9-.6L12 2z" />
                          </svg>
                          <span className="text-[15px] font-medium text-white sm:text-[16px]">
                            {item}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rental Enquiry Form */}
        <section id="rental-enquiry" className="bg-cream/40 py-14 lg:py-20">
          <div className="mx-auto w-[92%] max-w-[900px]">
            <div className="mb-8 text-center">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold-bright">
                Reserve Your Look
              </p>
              <h2 className="mt-2 font-bebas text-3xl font-bold text-ink sm:text-4xl">
                Request a Rental
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
                Tell us about your event and preferred style — our team will
                confirm availability, sizing, and pricing.
              </p>
            </div>
            <RentalEnquiryForm />
          </div>
        </section>

        {/* FAQ Section */}
        <FaqAccordion faqs={rentalFaqs} />
        <SchemaMarkup type="faq" faqs={rentalFaqs} />
        
      </main>
    </>
  );
}