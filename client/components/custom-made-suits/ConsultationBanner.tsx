import Image from "next/image";
import Link from "next/link";
import { consultationBanner } from "@/data/customMadeSuits";
import { Container, Section } from "@/components/layout/page";

const ConsultationBanner = () => {
  const { title, subtitle, description, buttonText, image } =
    consultationBanner;

  return (
    <Section className="bg-white py-20 lg:py-24">
      <Container>
        <div className="relative mx-auto h-[403px] max-w-[1298px] overflow-visible rounded-[2px] bg-gradient">
          {/* Content */}
          <div className="relative z-10 flex w-full items-center">
            <div className="w-full px-10 py-12 lg:w-3/4 lg:px-24">
              <h2 className="font-bebas text-[80px] leading-[80px] uppercase text-white">
                {title}
              </h2>

              <h3 className="mt-8 font-roboto text-2xl font-medium text-white">
                {subtitle}
              </h3>

              <p className="mt-6 max-w-[628px] text-md leading-4 text-white/90">
                {description}
              </p>

              <Link
                href="/contact"
                className="mt-10 inline-flex h-14 items-center justify-center bg-gold px-8 font-roboto text-[18px] font-medium uppercase text-white transition-colors hover:bg-[#8F7A2E]"
              >
                {buttonText}
              </Link>
            </div>

            {/* Suit Image */}
            <div className="absolute right-[92px] -top-[112px] hidden lg:block">
              <Image
                src={image}
                alt="Custom Tailored Suit"
                width={390}
                height={515}
                priority
                className="h-[515px] w-[390px] object-contain"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default ConsultationBanner;
