"use client";

import Image from "next/image";
import Link from "next/link";
import { RentalPackage } from "@/types/rental";

interface RentalPackagesProps {
  packages: RentalPackage[];
  sectionTitle: string;
  sectionSubtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  showPrice?: boolean;
  columns?: 2 | 3 | 4;
  showBadge?: boolean;
  titleColor?: string;
  accentColor?: string;
  bgColor?: string;
}

export default function RentalPackages({
  packages,
  sectionTitle,
  sectionSubtitle = "",
  ctaText = "Select Package",
  ctaLink = "#rental-enquiry",
  showPrice = true,
  columns = 3,
  showBadge = true,
  titleColor = "#171717",
  accentColor = "#9B8538",
  bgColor = "white",
}: RentalPackagesProps) {
  // Determine grid columns based on prop
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-2 lg:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  };

  return (
    <section
      className="py-12 sm:py-16 lg:py-20"
      style={{ backgroundColor: bgColor }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
        {/* Heading */}
        <div className="text-center">
          <h2 
            className="font-bebas text-[30px] leading-none sm:text-[40px] lg:text-[54px]"
            style={{ color: titleColor }}
          >
            {sectionTitle}
          </h2>

          {sectionSubtitle && (
            <p className="mt-2 text-sm text-[#555] sm:text-base lg:text-lg">
              {sectionSubtitle}
            </p>
          )}

          <div 
            className="mx-auto mt-3 h-[2px] w-[100px] sm:w-[130px] lg:mt-4 lg:w-[150px]"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        {/* Cards */}
        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${gridCols[columns]} lg:mt-14 lg:gap-8`}
        >
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className={`relative mx-auto flex h-full w-full max-w-[405px] flex-col overflow-hidden rounded-[4px] border ${
                pkg.featured
                  ? "border-[#444444] bg-[#3F3F3F] text-white"
                  : "border-[#D8D8D8] bg-white text-[#171717]"
              }`}
            >
              {/* Ribbon */}
              {pkg.featured && showBadge && (
                <div className="absolute right-[-44px] top-[20px] rotate-45 bg-[#2E8B67] px-10 py-2 text-[10px] font-bold uppercase text-white sm:text-[12px]">
                  Most Popular
                </div>
              )}

              <div className="flex h-full flex-col p-4 sm:p-4">
                {/* Title */}
                <h3 className="text-center font-roboto text-[18px] font-bold sm:text-[20px]">
                  {pkg.title}
                </h3>

                {/* Divider */}
                <div className="mt-3 flex items-center justify-center gap-2">
                  <span 
                    className="h-[5px] w-[5px] rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <div 
                    className="h-[2px] w-[42px]"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span 
                    className="h-[5px] w-[5px] rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                </div>

                {/* Description */}
                <p
                  className={`mt-4 text-center text-[14px] leading-6 sm:text-[15px] ${
                    pkg.featured ? "text-white/80" : "text-[#555]"
                  }`}
                >
                  {pkg.description}
                </p>

                {/* Image */}
                <div className="relative mt-5 h-[170px] overflow-hidden rounded sm:h-[190px] lg:h-[200px]">
                  <Image
                    src={pkg.image}
                    alt={pkg.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Includes */}
                <h4 className="mt-5 text-center text-[16px] font-bold">
                  Includes
                </h4>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-6 min-h-[100px]">
                  {[0, 1].map((column) => (
                    <div
                      key={column}
                      className={`space-y-3 ${
                        column === 0
                          ? "sm:border-r sm:border-white/20 sm:pr-5"
                          : "sm:pl-5"
                      }`}
                    >
                      {pkg.features
                        .filter((_, index) => index % 2 === column)
                        .map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-[14px] sm:text-[15px]"
                          >
                            <span>✓</span>
                            <span>{item}</span>
                          </div>
                        ))}
                    </div>
                  ))}
                </div>

                {/* Bottom section: pinned to the card's bottom regardless of content above */}
                <div className="mt-auto">
                  {/* Divider */}
                  <div
                    className={`my-5 border-t ${
                      pkg.featured ? "border-white/20" : "border-[#E5E5E5]"
                    }`}
                  />

                  {/* Price */}
                  {showPrice && pkg.price && (
                    <div className="text-center">
                      <p className="text-[15px] font-semibold">Starting From</p>
                      <p className="mt-2 text-[34px] font-bold leading-none sm:text-[42px]">
                        {pkg.price}
                      </p>
                    </div>
                  )}

                  {/* Button */}
                  <Link
                    href={ctaLink}
                    className="mt-6 flex h-[46px] w-full items-center justify-center text-[15px] font-semibold text-white transition sm:text-[16px]"
                    style={{ backgroundColor: accentColor }}
                  >
                    {ctaText}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}