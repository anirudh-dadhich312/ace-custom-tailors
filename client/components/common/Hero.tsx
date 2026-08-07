import Link from "next/link";
import { Section } from "../layout/page";

interface HeroProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  textColor?: string;
  subtitleColor?: string;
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
  textColor = "text-white",
  subtitleColor,
  primaryButton,
  secondaryButton,
}: HeroProps) {
  return (
    <Section className="relative  overflow-hidden" aria-label={title}>
      <div
        className="relative h-[380px] sm:h-[360px] md:h-[480px] lg:h-[70vh] w-full inset-0 bg-cover bg-top"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 pb-2 ">
          <div className="relative flex h-full items-center container-site">
            <div className="w-full mx-auto ">
              <div className="w-4/5 sm:w-3/5 lg:w-1/2">
                <h1
                  className={`font-bebas font-medium whitespace-pre-line text-3xl leading-tight uppercase sm:text-3xl md:text-5xl lg:text-6xl ${textColor} lg:flex-nowrap`}
                >
                  {title}
                </h1>

                <p
                  className={`mt-3 max-w-md font-roboto text-sm sm:mt-4 sm:text-base md:mt-6 md:text-xl ${subtitleColor}`}
                >
                  {subtitle}
                </p>

                <Link
                  href={primaryButton.href}
                  className="mt-10 inline-flex h-[48px] items-center justify-center rounded-[4px] bg-gold px-8 font-roboto text-[16px] font-medium text-white transition hover:bg-[#8f7a2e] text-nowrap"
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
