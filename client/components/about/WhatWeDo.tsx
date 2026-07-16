import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/about-data";

export default function WhatWeDo() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
        {/* Heading */}
        <h2 className="text-center font-bebas text-[30px] uppercase tracking-tighter scale-y-110 font-semibold text-[#2B241D] sm:text-[36px] md:text-[44px]">
          WHAT WE DO
        </h2>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.slice(0, 4).map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>

        <div className="mx-auto mt-4 grid max-w-[920px] grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.slice(4).map((item) => (
            <Card key={item.id} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
}

function Card({ title, description, icon, href }: CardProps) {
  return (
    <div className="rounded-[3px] border border-[#2D2D2D] bg-[#161616] px-4 py-5 transition duration-300 hover:border-[#A48734] sm:px-5 sm:py-6">
      <div className="flex items-start gap-3 sm:gap-4">
        <Image
          src={icon}
          alt={title}
          width={38}
          height={38}
          className="h-[30px] w-[30px] shrink-0 sm:h-[38px] sm:w-[38px]"
        />

        <div>
          <h3 className="font-roboto text-[15px] font-medium uppercase leading-none text-white sm:text-[17px]">
            {title}
          </h3>

          <p className="mt-3 text-[13px] leading-6 text-[#B5B5B5] sm:mt-4 sm:text-[14px]">
            {description}
          </p>

          <Link
            href={href}
            className="mt-4 inline-flex items-center gap-2 text-[12px] font-medium text-[#A48734] transition-all hover:gap-3 sm:mt-5 sm:text-[13px]"
          >
            Know More
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}