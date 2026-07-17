// "use client";

import Image from "next/image";
import React from "react";

const WishlistBanner = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="">
        <div className="relative h-[220px] overflow-hidden rounded-lg sm:h-[280px] lg:h-[320px]">
          <Image
            src="/images/wishlist/wishlistBanner.png"
            alt="Wishlist Banner"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          {/* <div className="absolute inset-0 bg-black/40" /> */}

          {/* Content */}
          <div className="relative z-10 flex h-full items-center px-6 sm:px-10 lg:px-16">
            <div className="max-w-[500px]">
              <h1 className="font-bebas lg:text-5xl text-3xl uppercase leading-none text-black font-medium ">
                My Wish List
              </h1>

              <p className="mt-4 sm:max-w-md max-w-[228px] max font-roboto text-sm leading-7 text-black sm:text-base">
                Save your favorite suits and styles in one place. Compare,
                revisit and book your consultation whenever you're ready.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WishlistBanner;
