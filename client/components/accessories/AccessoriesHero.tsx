"use client";

import Image from "next/image";
import Link from "next/link";

interface AccessoriesHeroProps {
  backgroundImage: string;
  eyebrow: string;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}

export default function AccessoriesHero({
  backgroundImage,
  eyebrow,
  title,
  description,
  buttonText,
  buttonHref,
}: AccessoriesHeroProps) {
  return (
    <section className="relative w-full">
      <div className="relative h-[300px] overflow-hidden sm:h-[380px] lg:h-[460px] xl:h-[500px]">
        {/* Background */}
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          className="object-cover "
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10 lg:bg-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="mx-auto w-full max-w-[1280px] px-6 text-center lg:px-0">
            <div className="mx-auto max-w-[650px]">
              {/* Eyebrow */}
              <p className="font-bebas text-[12px] uppercase tracking-[2px] text-[#2E2E2E] sm:text-[14px]">
                {eyebrow}
              </p>

              {/* Title */}
              <h1 className="mt-3 font-bebas text-[28px] uppercase leading-none text-[#171717] sm:text-[42px] lg:text-[56px]">
                {title}
              </h1>

              {/* Description */}
              <p className="mx-auto mt-5 max-w-[600px] font-roboto text-[13px] leading-6 text-[#555555] sm:text-[15px] lg:text-[16px]">
                {description}
              </p>

              {/* Button */}
              <Link
                href={buttonHref}
                className="mt-8 inline-flex h-[46px] items-center justify-center rounded bg-[#171717] px-8 font-roboto text-[14px] font-medium text-white transition hover:bg-[#2B2B2B]"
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