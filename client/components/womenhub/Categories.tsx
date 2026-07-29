"use client";

import Image from "next/image";
import Link from "next/link";
import { womenCategories } from "@/data/women-categories";

export default function WomenCategories() {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 lg:px-0">
        {/* Heading */}
        <div className="text-center">
          <h2 className="font-bebas text-[38px] leading-none text-[#171717] lg:text-[48px]">
            <h2 className="font-bebas text-[48px]">
              EXPLORE WOMEN&apos;S CATEGORIES
            </h2>{" "}
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-[150px] bg-[#9B8538]" />
        </div>

        {/* Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {womenCategories.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative h-[330px] overflow-hidden"
            >
              {/* Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <h3 className="font-roboto text-[22px] font-semibold">
                  {item.title}
                </h3>

                <p className="mt-2 text-[13px] leading-[20px] text-white/85">
                  {item.description}
                </p>

                <span className="mt-5 inline-flex items-center gap-2 text-[14px] font-medium text-white transition group-hover:text-[#C5A74A]">
                  Explore More
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
