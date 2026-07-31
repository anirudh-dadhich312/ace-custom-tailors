import Image from "next/image";
import Link from "next/link";

interface WomenHeroProps {
  backgroundImage: string;
  eyebrow: string;
  title: string;
  discount?: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}

export default function WomenHero({
  backgroundImage,
  eyebrow,
  title,
  discount,
  description,
  buttonText,
  buttonHref,
}: WomenHeroProps) {
  return (
    <section className="relative w-full">
     <div className="relative h-[420px] w-full overflow-hidden sm:h-[520px] lg:h-[550px] xl:h-[660px]">
        {/* Background */}
        <Image
          src={backgroundImage}
          alt={title}
          fill
          priority
          className="object-cover object-left"
        />

<div className="absolute inset-0 bg-white/55 lg:hidden" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-0">
            <div className="max-w-[520px]">
              {/* Eyebrow */}
              <p className="font-bebas text-[14px] uppercase tracking-[1px] text-[#2E2E2E] lg:text-[18px]">
                {eyebrow}
              </p>

              {/* Title */}
              <h1 className="mt-4 font-bebas text-[32px] uppercase leading-none text-[#171717] lg:text-[60px]">
                {title}
              </h1>

              {/* Discount */}
              {discount && (
                <div className="mt-5 flex flex-wrap items-end gap-2">
                  <div className="flex flex-col leading-none">
                    <span className="font-roboto text-[18px] font-bold uppercase lg:text-[32px]">
                      SAVE
                    </span>
                    <span className="font-roboto text-[18px] font-bold uppercase lg:text-[32px]">
                      UPTO
                    </span>
                  </div>

                  <span className="bg-[#4A2E1E] px-3 py-1 font-bebas text-[52px] leading-none text-white lg:text-[84px]">
                    {discount}
                  </span>

                  <span className="font-bebas text-[38px] leading-none text-[#4A2E1E] lg:text-[74px]">
                    Off
                  </span>
                </div>
              )}

              {/* Description */}
              <p className="mt-5 max-w-[470px] font-roboto text-[14px] leading-6 text-[#555555] lg:text-[16px]">
                {description}
              </p>

              {/* CTA */}
              <Link
                href={buttonHref}
                className="mt-8 inline-flex h-[48px] items-center justify-center rounded-[4px] bg-[#8F7B2F] px-8 font-roboto text-[16px] font-semibold text-white transition hover:bg-[#7D6B27]"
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