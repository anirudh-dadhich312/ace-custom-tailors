import Image from "next/image";
// import { fitCta } from "@/lib/alterations-data";
import Link from "next/link";
export default function FitCta({ fitCta }: any) {
  return (
    <section className="bg-white py-16">
      <div className="relative mx-auto h-[240px] sm:h-[260px] md:h-[300px] lg:h-[403px] overflow-visible bg-[#151311] rounded-lg sm:rounded-none mt-10">
        <div className="absolute right-[6%] bottom-0 z-10 hidden h-[100%] w-[34%] lg:block">
          <Image
            src="/images/alterations/alt-tools.png"
            alt=""
            fill
            className="object-contain object-bottom opacity-80"
          />
        </div>

        <div className="relative z-20 flex h-full items-center px-4 sm:px-6 md:px-12 lg:px-20">
          <div className="max-w-[320px] sm:max-w-[360px] md:max-w-[400px] lg:max-w-[420px]">
            <h2 className="font-bebas uppercase">
              <span className="block text-[28px] sm:text-[36px] md:text-[48px] lg:text-[58px] leading-[28px] sm:leading-[36px] md:leading-[48px] lg:leading-[62px] text-white font-medium">
                {fitCta.heading1}
              </span>

              <span className="block text-[20px] sm:text-[28px] md:text-[40px] lg:text-2xl leading-[22px] sm:leading-[30px] md:leading-[42px] lg:leading-[50px] text-[#C4AD4B] mt-1 sm:mt-2 md:mt-3">
                {fitCta.heading2}
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 md:mt-5 lg:mt-6 max-w-[360px] font-roboto text-[12px] sm:text-[13px] md:text-[15px] lg:text-[17px] leading-5 sm:leading-6 md:leading-6 lg:leading-6 text-white/90">
              {fitCta.paragraph}
            </p>

            <Link href="/book-appointment?service=Alterations">
              <button className="mt-4 h-[40px] rounded-sm bg-[#A58A36] px-5 font-roboto text-[12px] font-medium text-white transition hover:bg-[#8f7730] sm:mt-5 sm:h-[44px] sm:rounded-none sm:px-6 sm:text-[13px] md:mt-6 md:h-[48px] md:px-7 md:text-[14px] lg:text-[15px]">
                {fitCta.ctaLabel}
              </button>
            </Link>
          </div>
        </div>

        <div className="hidden lg:absolute lg:block bottom-0 right-[1%] sm:right-[2%] z-30 h-[220px] w-[160px] sm:h-[260px] sm:w-[200px] md:h-[340px] md:w-[280px] lg:h-[500px] lg:w-[380px]">
          <Image
            src={fitCta.image}
            alt="Tailor"
            fill
            className="object-contain object-bottom"
            priority
          />
        </div>
      </div>
    </section>
  );
}
