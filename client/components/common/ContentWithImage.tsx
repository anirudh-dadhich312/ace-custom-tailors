"use client";

import Image from "next/image";
import { ReactNode } from "react";
import { Container, Section } from "../layout/page";

interface Stat {
  number: string;
  label: string;
}

interface ContentWithImageProps {
  image: string;
  imageAlt: string;

  eyebrow?: string;
  title: ReactNode;
  description: string[];

  stats?: Stat[];

  imagePosition?: "left" | "right";
  className?: string;
}

function StatCard({ number, label }: Stat) {
  return (
    <div className="flex flex-col">
      <span className="font-bebas text-[32px] sm:text-[40px] md:text-[48px] leading-none text-gold font-bold">
        {number}
      </span>

      <span className="mt-1 sm:mt-2 font-roboto text-xs sm:text-sm font-semibold uppercase text-[#7D702B]">
        {label}
      </span>
    </div>
  );
}

export default function ContentWithImage({
  image,
  imageAlt,
  eyebrow,
  title,
  description,
  stats,
  imagePosition = "left",
  className = "",
}: ContentWithImageProps) {
  return (
    <Section className="bg-white py-16 lg:py-24 w-full">
      <Container className="max-w-page">
        <div
          className={`grid items-stretch gap-10 lg:grid-cols-12 lg:gap-14 ${className}`}
        >
          {/* Image */}
          <div
            className={`w-full ${
              imagePosition === "left"
                ? "lg:col-span-5"
                : "order-2 lg:order-1 lg:col-span-5"
            }`}
          >
            <div className="relative aspect-about-portrait w-full  overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[400px]">
              <Image
                src={image}
                alt={imageAlt}
                fill
                quality={90}
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div
            className={`max-w-col-text ${
              imagePosition === "left"
                ? "lg:col-span-7"
                : "order-1 lg:order-2 lg:col-span-7"
            }`}
          >
            {eyebrow && (
              <div className="mb-3 flex flex-col">
                <p className="font-roboto text-[20px] font-medium uppercase text-gold">
                  {eyebrow}
                </p>

                <span className="mt-1 h-[2px] w-[90px] rounded-full bg-gold" />
              </div>
            )}

            <h2 className="mb-6 font-bebas text-3xl font-medium uppercase sm:text-5xl tracking-normal">
              {title}
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-[#787878] sm:text-base justify-normal">
              {description.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {stats && stats.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-x-12 gap-y-6 border-t border-sand/40 lg:pt-20 pt-10">
                {stats.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
