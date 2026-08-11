import Image from "next/image";
import { heroContent } from "@/lib/alterations-data";
import Link from "next/link";

export default function AlterationsHero({
  backgroundImage,
}: {
  // Optional CMS-driven hero background; falls back to the static design image.
  backgroundImage?: string;
} = {}) {
  const { images } = heroContent;

  return (
    <section className="relative h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden bg-[#151311]">
      <div className="container-site">
        <Image
          src={backgroundImage || images.background}
          alt=""
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-[#151311]/65" />

        <div className="hidden sm:block absolute inset-y-0 left-0 w-full sm:w-[60%] md:w-[55%] lg:w-[52%] z-10">
          <Image
            src={images.tools}
            alt="alteration tools"
            fill
            className="object-cover object-left opacity-80"
          />
        </div>

        <div className="hidden sm:block absolute inset-y-0 left-0 w-full sm:w-[60%] md:w-[55%] lg:w-[52%] bg-gradient-to-r from-[#151311]/70 via-[#151311]/45 to-transparent" />

        <div className="absolute left-[20px] sm:left-[30px] md:left-[50px] lg:left-[265px] top-1/2 z-20 -translate-y-1/2 font-bebas w-[calc(100%-40px)] sm:w-auto">
          <h1 className="font-bebas uppercase  scale-y-110">
            <span className="block text-[28px] sm:text-[40px] md:text-[52px] lg:text-[80px] leading-6 sm:leading-8 md:leading-9 lg:leading-[85px]  text-[#C4AD4B]">
              {heroContent.eyebrowLine}
            </span>

            <span className="block text-[28px] sm:text-[40px] md:text-[52px] lg:text-[80px] leading-[40px] sm:leading-[60px] md:leading-[80px] lg:leading-[85px]  text-white">
              {heroContent.headline}
            </span>
          </h1>

          <p className="mt-4 sm:mt-5 max-w-[520px] text-[14px] sm:text-[18px] md:text-[24px] lg:text-[28px] leading-4 sm:leading-5 md:leading-6 lg:leading-3 font-light text-white">
            {heroContent.subtitle}
          </p>

          <Link href="/book-appointment?service=Alterations">
          <button className="mt-6 sm:mt-8 md:mt-10 lg:mt-10 h-[44px] sm:h-[50px] md:h-[54px] lg:h-[56px] w-full sm:w-[280px] md:w-[310px] lg:w-[340px] border-2 border-white text-[14px] sm:text-[16px] md:text-[17px] lg:text-[18px] x uppercase tracking-wide text-white transition duration-300 hover:border-[#C4AD4B] hover:bg-[#C4AD4B] hover:text-[#151311] font-roboto font-medium">
            {heroContent.ctaLabel}
          </button>
          </Link>
        </div>

        <div className="hidden lg:block absolute right-[2%] bottom-[-18%] h-full w-[45%] ">
          <Image
            src={images.suit}
            alt="Tailored Suit"
            fill
            priority
            className="object-contain  object-right"
          />
        </div>
      </div>
    </section>
  );
}
