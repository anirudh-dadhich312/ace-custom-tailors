"use client";

import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureShowcaseProps {
  image: string;
  title: string;
  subtitle: string;
  features: FeatureItem[];
  buttonText: string;
  buttonHref: string;
}

export default function FeatureShowcase({
  image,
  title,
  subtitle,
  features,
  buttonText,
  buttonHref,
}: FeatureShowcaseProps)
 {
  return (
<section className="py-16 lg:py-20">
  <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
    <div className="overflow-hidden bg-white lg:flex">

      {/* Left Image */}
      <div
        className="
          relative
          h-[240px]
          w-full
          sm:h-[320px]
          md:h-[380px]
          lg:h-[346px]
          lg:w-[712px]
          lg:shrink-0
        "
      >
        <Image
          src={image}
          alt={title}
          fill
          priority
          className="object-cover object-top "
        />
      </div>

      {/* Right Content */}
      <div
        className="
          flex
          w-full
          items-center
          bg-white
          py-8
          sm:py-10
          lg:w-[568px]
          lg:py-0
        "
      >
        <div className="w-full px-5 sm:px-8 lg:px-[34px]">

          {/* Heading */}
          <h2
            className="
              font-bebas
              text-[32px]
              leading-none
              text-[#171717]
              sm:text-[38px]
              lg:text-[42px]
            "
          >
            {title}
          </h2>

          {/* Subtitle */}
          <p
            className="
              mt-4
              max-w-full
              font-roboto
              text-[15px]
              leading-7
              text-[#171717]
              sm:text-[16px]
              sm:leading-[26px]
            "
          >
            {subtitle}
          </p>

          {/* Features */}
          <div
            className="
              mt-8
              grid
              grid-cols-1
              gap-6
              sm:grid-cols-2
              lg:grid-cols-3
              lg:gap-x-10
              lg:gap-y-8
            "
          >
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex gap-3"
              >
                <Star
                  size={17}
                  fill="#9B8538"
                  color="#9B8538"
                  className="mt-[3px] shrink-0"
                />

                <div>
                  <h4 className="font-roboto text-[16px] font-bold leading-none text-[#171717]">
                    {feature.title}
                  </h4>

                  <p className="mt-2 text-[11px] leading-[15px] text-[#4D4D4D]">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Button */}
          <Link
            href={buttonHref}
            className="
              mt-8
              inline-flex
              h-[44px]
              w-full
              items-center
              justify-center
              rounded-[4px]
              bg-[#8E7B2E]
              px-6
              font-roboto
              text-[15px]
              font-semibold
              text-white
              transition
              hover:bg-[#7D6B27]
              sm:w-[220px]
              lg:h-[38px]
              lg:w-[208px]
            "
          >
            {buttonText}
          </Link>

        </div>
      </div>

    </div>
  </div>
</section>
  );
}