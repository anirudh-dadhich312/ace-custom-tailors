import Image from "next/image";
import { Container, Eyebrow } from "@/components/common";
import { REASONS } from "@/constants";

export function WhyChooseUs() {
  return (
    <section id="about" className="scroll-mt-24 py-16 lg:pb-32 lg:pt-32">
      <Container className="flex flex-col gap-16 xl:flex-row xl:items-center xl:gap-24">
        {/* Photo collage: positions are percentages of the 560x640 design frame so it scales down cleanly */}
        <div className="relative aspect-[560/640] w-full max-w-[560px] shrink-0 self-center xl:self-auto">
          <div className="absolute left-0 top-0 h-[84.4%] w-[67.9%] overflow-hidden rounded-md shadow-[0_24px_60px_rgba(18,18,18,0.2)]">
            <Image
              src="/images/about/storefront.png"
              alt="Ace Custom Tailors storefront with the Ace Tailors sign above the entrance"
              fill
              sizes="(min-width: 1024px) 380px, 70vw"
              quality={80}
              className="object-cover"
              style={{ objectPosition: "36% 50%" }}
            />
          </div>
          <div className="absolute left-[53.6%] top-[46.9%] h-[46.9%] w-[46.4%] overflow-hidden rounded-[4px] shadow-[0_10px_30px_rgba(18,18,18,0.12)]">
            <Image
              src="/images/about/tailor-at-work.png"
              alt="Tailor working on a garment at a sewing machine in the shop"
              fill
              sizes="(min-width: 1024px) 260px, 50vw"
              quality={80}
              className="object-cover"
            />
          </div>
          <div className="absolute left-[3.6%] top-[78.1%] flex aspect-square w-[26%] flex-col items-center justify-center rounded-full bg-gold-600 text-white sm:w-[22.1%]">
            <span className="font-display text-[clamp(24px,7vw,40px)] font-semibold leading-none">25+</span>
            <span className="mt-1 text-[6px] font-medium uppercase leading-3 tracking-[0.1em] sm:text-[8.5px] sm:leading-4 sm:tracking-[0.16em]">
              Years of craft
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start gap-[30px]">
          <Eyebrow>Why choose us</Eyebrow>
          <h2 className="text-[48px] leading-[0.95] tracking-[-0.01em] sm:text-[60px] lg:text-[72px]">
            <span className="block font-display font-semibold">A real shop,</span>
            <span className="block font-display font-medium italic text-gold-600">real tailors</span>
          </h2>
          <ul className="w-full">
            {REASONS.map((reason) => (
              <li key={reason.title} className="flex gap-5 border-t border-n-200 py-5">
                <span className="font-display text-[26px] font-medium italic leading-[42px] text-gold-600">{reason.numeral}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-2xl font-semibold leading-7">{reason.title}</h3>
                  <p className="text-sm leading-[22px] text-n-600">{reason.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
