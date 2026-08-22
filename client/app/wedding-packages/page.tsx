import type { Metadata } from "next";
import Link from "next/link";
import { getWeddingPackages, strapiMediaUrl } from "@/lib/strapi";
import type { WeddingPackage } from "@/lib/types";
import RentalCategoryCard from "@/components/rental-suit/Rental-Category";
import { rentalCategories } from "@/data/wedding-packages";
import RentalPackages from "@/components/rental-suit/Rental-Package";
import Image from "next/image";
import FaqAccordion from "@/components/common/FaqAccordion";
import { rentalPackages, rentalPageConfig } from "@/data/wedding-packages";
import { weddingPackagesFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";

const TRUST_BADGES = [
  {
    title: "Elegant Coordination",
    body: "Perfectly matched outfits for couples, bridesmaids, groomsmen, and family members.",
    icon: "/images/rental-suit/icons/Diamond.svg",
  },
  {
    title: "Personalized Fittings",
    body: " Every member receives individual measurements for exceptional comfort and fit.",
    icon: "/images/rental-suit/icons/suit.svg",
  },
  {
    title: "Premium Craftsmanship",
    body: "Luxury fabrics and expert tailoring designed to last beyond your wedding day.",
    icon: "/images/rental-suit/icons/Tag.svg",
  },
  {
    title: "Group Benefits",
    body: "Exclusive wedding package pricing with dedicated styling assistance.",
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

export const metadata: Metadata = {
  title: { absolute: "Wedding Packages for Groomsmen | Ace Custom Tailors" },
  description:
    "Wedding packages for grooms and groomsmen in Louisville KY, with coordinated fabrics, group pricing and priority fittings so the whole party is ready on time.",
  alternates: {
    canonical: "https://ace-custom-tailors.vercel.app/wedding-packages",
  },
  openGraph: {
    title: "Wedding Packages for Groomsmen | Ace Custom Tailors",
    description:
      "Wedding packages for grooms and groomsmen in Louisville KY, with coordinated fabrics, group pricing and priority fittings so the whole party is ready on time.",
    url: "https://ace-custom-tailors.vercel.app/wedding-packages",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default async function WeddingPackagesPage() {
  let packages: WeddingPackage[] = [];
  try {
    const res = await getWeddingPackages();
    packages = res?.data ?? [];
  } catch {
    packages = [];
  }

  // Mark the middle package as featured for visual emphasis.
  const featuredIndex = packages.length > 1 ? 1 : -1;

  // Map the CMS wedding packages into the RentalPackages card shape so the
  // client's editable packages drive this section; fall back to static.
  const cmsPackages = packages.map((p, i) => {
    const a = p.attributes;
    const imgUrl = a.image?.data?.attributes?.url;
    return {
      title: a.name,
      description: a.description ?? "",
      image: imgUrl ? strapiMediaUrl(imgUrl) : "/images/wedding-packages/wedding-package-1.png",
      price: a.pricePerPerson ? `$${a.pricePerPerson}` : undefined,
      featured: i === featuredIndex,
      features: Array.isArray(a.includes) ? a.includes : [],
    };
  });
  const displayPackages = cmsPackages.length > 0 ? cmsPackages : rentalPackages;

  return (
    <>
     
 <section
  className="relative h-[420px] sm:h-[520px] md:h-[620px] lg:h-[720px]"
  aria-label="Premium Tuxedo Rentals for Every Occasion"
>
  {/* Background */}
  <div
    className="absolute inset-0 bg-cover bg-center"
    style={{
      backgroundImage:
        "url('/images/wedding-packages/wedding-packages-hero.png')",
    }}
  />

  {/* White Overlay */}
  <div className="absolute inset-0 bg-white/55 lg:bg-white/20" />

  {/* Content */}
  <div className="relative mx-auto flex h-full max-w-[1280px] items-center px-6 sm:px-8 lg:px-0">
    <div className="max-w-[760px] text-left lg:max-w-[650px] lg:text-left">
      <h1 className="font-bebas text-[34px] leading-[36px] text-[#141414] sm:text-[48px] sm:leading-[50px] md:text-[60px] md:leading-[60px] lg:text-[72px] lg:leading-[72px]">
        Wedding Packages Crafted
        <br />
        for Your Perfect Day
      </h1>

      <p className="mx-auto mt-5 max-w-[620px] font-roboto text-[14px] leading-6 text-[#585858] sm:text-[15px] sm:leading-7 md:text-[16px] md:leading-8 lg:mx-0 lg:text-[18px] lg:leading-[32px]">
        Celebrate your special day with custom-tailored wedding attire for the
        bride, groom, bridesmaids, and groomsmen. Our wedding packages combine
        premium craftsmanship, coordinated styling, and personalized fittings
        to create a flawless look for every member of your wedding party.
      </p>

      <Link
        href="/book-appointment"
        className="mt-8 inline-flex h-[46px] items-center justify-center rounded-[4px] bg-[#9B8538] px-6 text-[15px] font-medium text-white transition hover:bg-[#8A772F] sm:h-[48px] sm:px-8 sm:text-[16px]"
      >
        Book Free Consultation
      </Link>
    </div>
  </div>
</section>
      <section className="py-8 mt-10">
              <div className="mx-auto w-[92%] max-w-[1280px]">
                <h2 className=" text-center font-bebas text-[28px] leading-none text-[#171717] sm:text-[36px] lg:text-[48px]">
                    Why Choose Our Wedding Packages?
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

      {/* Packages
      <section className="bg-white py-14 lg:py-20">
        <div className="container-site">
          {packages.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {packages.map((pkg, i) => (
                <WeddingPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  featured={i === featuredIndex}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-black/10 bg-cream/40 p-12 text-center">
              <p className="text-lg font-semibold text-ink">
                Wedding packages coming soon
              </p>
              <p className="mt-2 text-sm text-ink/60">
                Contact us for a custom group quote in the meantime.
              </p>
              <Link
                href="/book-appointment"
                className="mt-6 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
              >
                Book a Consultation
              </Link>
            </div>
          )}

          
          <div className="mt-14 rounded-2xl bg-ink px-8 py-12 text-center">
            <h2 className="font-bebas text-3xl font-bold text-white">
              Planning a Wedding?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-white/70">
              Book a group consultation and we&rsquo;ll build the perfect look
              for your entire wedding party.
            </p>
            <Link
              href="/book-appointment"
              className="mt-6 inline-flex rounded-btn bg-gold px-6 py-3 text-sm font-semibold text-white hover:bg-gold-dark"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section> */}
     <RentalPackages
               packages={displayPackages}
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
            <section className=" py-12 sm:py-16 lg:py-20 bg-[#F6F6F6]">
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
                  <section className="py-20">
        <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
          <h2 className="text-center font-bebas text-[48px] uppercase text-[#171717]">
            Wedding Gallery
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {rentalCategories.map((category) => (
              <RentalCategoryCard key={category.id} category={category} />
            ))}
          </div>

          
        </div>
      </section>

      <section
        className="relative py-5 "
        aria-label="Premium Tuxedo Rentals for Every Occasion"
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center max-w-[1280px] mx-auto rounded-[15px]"
          style={{
            backgroundImage: "url('/images/wedding-packages/wedding-packages-CTA.png')",
          }}
        />


        {/* Content */}
        <div className="relative mx-auto flex h-full max-w-[1280px] items-center px-5 sm:px-8 lg:px-0 justify-center">
          <div className="w-full max-w-[760px] lg:max-w-[650px]">
            <h2 className=" text-[18px]  text-[#000] font-[800] ">
              Ready to Dress Your Wedding Party?
            </h2>

            <p className="mt-5 max-w-[620px] font-roboto text-[12px]  text-[#797979] ">
              From the bride and groom to bridesmaids and groomsmen, we&apos;ll ensure everyone looks <br/>exceptional on your special day.
            </p>

            <Link
              href="/book-appointment"
              className="mt-2 inline-flex h-[34px] items-center justify-center rounded-[4px] bg-[#9B8538] px-4 font-roboto text-[12px] font-medium text-white transition hover:bg-[#8A772F]"
            >
              Book Wedding Consultation
            </Link>
          </div>
        </div>
      </section>

      <FaqAccordion faqs={weddingPackagesFaqs} />
      <SchemaMarkup type="faq" faqs={weddingPackagesFaqs} />
    </>
  );
}
