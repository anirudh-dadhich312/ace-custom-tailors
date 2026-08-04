"use client";

import Image from "next/image";
import Link from "next/link";

const WishlistCTA = () => {
  return (
    <section className="container-site py-16">
      <div className="relative overflow-hidden rounded-lg">
        {/* Background Image */}
        <Image
          src="/images/wishlist/wishCTA.png"
          alt="Book Consultation"
          width={1440}
          height={420}
          className="h-[340px] w-full object-cover lg:h-[420px]"
          priority
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/35" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center justify-end">
          <div className="max-w-3xl px-8 text-white lg:mr-4 ">
            <h2 className="font-bebas text-3xl uppercase leading-none lg:text-5xl">
              Found Your Perfect Suit?
            </h2>

            <p className="mt-5 font-roboto text-lg leading-7 text-[#D5D5D5] max-w-lg">
              Book your free consultation today and let our expert tailors
              craft the perfect fit for you.
            </p>

            <Link
              href="/book-appointment"
              className="mt-8 inline-block rounded bg-gold-hero px-8 py-3 font-roboto text-base font-medium text-white transition-colors duration-300 hover:bg-[#85722d]"
            >
              Book Free Consultation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishlistCTA;