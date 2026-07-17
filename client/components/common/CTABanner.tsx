import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/layout/page";

interface CTABannerProps {
  title: string;
  subtitle: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  image: string;
  imageAlt?: string;
  className?: string;
  imageposition?: string;
}

const CTABanner = ({
  title,
  subtitle,
  description,
  buttonText,
  buttonHref = "/contact",
  image,
  imageAlt = "CTA Image",
  className = "", 
  imageposition = "right",
}: CTABannerProps) => {
  return (
    <Section className={`bg-white ${className} py-16 lg:py-24`}>
      <Container>
        {/* <div className="relative mx-auto h-[403px] w-full overflow-visible rounded-[2px] bg-gradient"> */}
        <div className="relative mx-auto w-full  rounded-[2px] bg-gradient lg:h-[370zpx]">
          {/* Content */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center">
            <div className="w-full px-6 py-14 text-center lg:w-3/4 lg:px-24  lg:text-left items-center">
              <h2 className="font-bebas font-medium text-3xl uppercase text-white lg:text-[56px] lg:leading-[40px]">
                {title}
              </h2>

              <h3 className="mt-8 font-roboto text-xl font-medium text-white lg:text-2xl">
                {subtitle}
              </h3>

              <p className="mt-6 max-w-[628px] text-sm leading-4 text-white/90">
                {description}
              </p>

              <Link
                href={buttonHref}
                className="mt-10 inline-flex h-14 items-center justify-center bg-gold px-8 font-roboto text-sm font-medium uppercase text-white transition-colors hover:bg-[#8F7A2E] lg:text-[16px]"
              >
                {buttonText}
              </Link>
            </div>

            {/* Mobile Image */}
            <div className="relative mt-8 flex justify-center lg:hidden">
              <Image
                src={image}
                alt={imageAlt}
                width={240}
                height={317}
                priority
                className="h-auto w-[220px] sm:w-[260px] object-contain"
              />
            </div>

            {/* Desktop Image */}
            <div className={`absolute ${imageposition} -top-[163px] hidden lg:block`}>
            {/* <div className="absolute right-[92px] -top-[163px] hidden lg:block"> */}
              <Image
                src={image}
                alt={imageAlt}
                width={390}
                height={515}
                priority
                className="h-[515px] w-[390px] object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default CTABanner;
