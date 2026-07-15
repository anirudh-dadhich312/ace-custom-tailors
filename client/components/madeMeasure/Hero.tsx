import Image from "next/image";
import Link from "next/link";
import { Section } from "../layout/page";

interface HeroProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton?: {
    text: string;
    href: string;
  };
}

export default function Hero({
  backgroundImage,
  title,
  subtitle,
  primaryButton,
  secondaryButton,
}: HeroProps) {
  return (
    <Section
      className="relative  overflow-hidden"
      aria-label={title}
    >
      {/* <div className="relative w-full" style={{ aspectRatio: "12 / 5.5" }}> */}
      <div
        className="relative h-[280px] sm:h-[360px] md:h-[480px] lg:h-[70vh] w-full inset-0 bg-cover bg-top"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 pb-2 ">
          {/* Left Gradient */}
          {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" /> */}

          {/* Content */}
          <div className="relative flex h-full items-center container-site">
            <div className="w-full mx-auto ">
              <div className="w-full sm:w-3/5 lg:w-1/2">
                {/* Heading */}
                {/* <h1 className="font-bebas text-white uppercase text-[42px] leading-[48px] lg:text-[64px] lg:leading-[68px]">
                  {title}
                </h1> */}
                <h1 className="font-bebas whitespace-pre-line text-black text-xl sm:text-3xl md:text-5xl lg:text-6xl  uppercase font-medium ">
                  {title}
                </h1>

                {/* Subtitle */}
                <p className="mt-3 sm:mt-4 md:mt-6 font-roboto text-black max-w-sm text-sm sm:text-base md:text-lg lg:text-xl font-normal">
                  {subtitle}
                </p>

                {/* CTA */}
                <Link
                  href={primaryButton.href}
                  className="mt-10 inline-flex h-[48px] items-center justify-center rounded-[4px] bg-gold px-8 font-roboto text-[16px] font-medium text-white transition hover:bg-[#8f7a2e]"
                >
                  {primaryButton.text}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
