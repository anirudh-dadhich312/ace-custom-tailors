import Image from "next/image";
import Link from "next/link";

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
    <section className="relative  overflow-hidden max-w-none" aria-label={title} >
      {/* <div className="relative w-full" style={{ aspectRatio: "12 / 5.5" }}> */}
      <div className="relative h-[360px] sm:h-[360px] lg:h-[612px] w-full">
      <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${backgroundImage})` }}
            role="img"
            // aria-label={`${slide.titleStart} ${slide.titleAccent}`}
          />
        {/* <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
          quality={90}
        /> */}

        {/* Overlay */}
        <div className="absolute inset-0 pb-2">
          {/* Left Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-transparent" />

          {/* Content */}
          <div className="relative flex h-full items-center">
            <div className="w-full  mx-auto px-6 lg:px-16">
              <div className="lg:max-w-[549px] w-3/5 ">
                {/* Heading */}
                {/* <h1 className="font-bebas text-white uppercase text-[42px] leading-[48px] lg:text-[64px] lg:leading-[68px]">
                  {title}
                </h1> */}
                <h1 className="font-bebas ... whitespace-pre-line text-white text-2xl sm:text-5xl lg:text-6xl leading-tight  uppercase ">{title}</h1>

                {/* Subtitle */}
                <p className="mt-6 font-roboto text-white max-w-md text-base sm:text-lg">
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
    </section>
  );
}
