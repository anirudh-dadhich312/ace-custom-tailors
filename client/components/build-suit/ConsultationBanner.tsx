"use client";

import Image from "next/image";
import Link from "next/link";

export default function ConsultationBanner() {
  return (
    <section className="mt-14 py-10 sm:mt-16 sm:py-14 lg:mt-20 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
        <div className="relative h-[340px] overflow-hidden rounded-[16px] sm:h-[300px] lg:h-[262px] lg:rounded-[20px]">
          {/* Background */}
          <Image
            src="/images/build-suit/consultation-banner.png"
            alt="Consultation Banner"
            fill
            priority
            className="object-cover"
          />

          {/* Optional Overlay */}
          <div className="absolute inset-0 bg-black/10" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center sm:px-10 lg:justify-end lg:px-24 lg:text-left">
            <div className="max-w-[460px]">
              <h2 className="font-roboto text-[24px] font-bold leading-tight text-white sm:text-[28px] lg:text-[30px] lg:leading-[42px]">
                Need Expert Advice?
              </h2>

              <p className="mt-3 text-[14px] leading-6 text-white/80 sm:text-[15px] lg:text-[16px]">
                Book a free consultation with our tailoring experts and bring
                your dream suit to life.
              </p>

              <Link
                href="/book-appointment?service=Consultations"
                className="
                  mt-6
                  inline-flex
                  h-[42px]
                  w-full
                  items-center
                  justify-center
                  rounded-md
                  bg-[#98862D]
                  px-6
                  font-roboto
                  text-[14px]
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#8A7928]
                  sm:w-auto
                  sm:px-8
                  lg:h-[39px]
                  lg:w-[173px]
                  lg:text-[16px]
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
  );
}