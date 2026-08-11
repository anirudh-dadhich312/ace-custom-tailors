import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import FindUsSection from "@/components/contact/FindUs";
import Image from "next/image";

export const metadata: Metadata = {
  title: { absolute: "Contact Our Louisville KY Tailor Shop | Ace Custom Tailors" },
  description:
    "Contact Ace Custom Tailors in Louisville KY. Visit 3042 Bardstown Rd, call +1 502 432 4366, or send a message and our team will reply the same working day.",
  alternates: {
    canonical: "https://www.acecustomtailors.com/contact",
  },
  openGraph: {
    title: "Contact Our Louisville KY Tailor Shop | Ace Custom Tailors",
    description:
      "Contact Ace Custom Tailors in Louisville KY. Visit 3042 Bardstown Rd, call +1 502 432 4366, or send a message and our team will reply the same working day.",
    url: "https://www.acecustomtailors.com/contact",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function ContactHero() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative h-[220px] sm:h-[280px] md:h-[320px] lg:h-[380px]">
          <Image
            src="/images/contact/contact-hero.png"
            alt="Contact Hero"
            fill
            priority
            className="object-cover"
          />

          <div className="absolute inset-0 z-10 flex items-center justify-center px-5">
            <div className="mx-auto flex max-w-[850px] flex-col items-center text-center">
              {/* Small Heading */}
              <p
                className="
            font-roboto
            text-white
            scale-y-110
            tracking-[1px]
            text-[15px]
            sm:text-[18px]
            md:text-[20px]
            lg:text-[24px]
          "
              >
                Contact Us
              </p>

              {/* Main Heading */}
              <h1
                className="
            mt-2
            font-bebas
            font-semibold
            uppercase
            leading-none
            tracking-[1px]
            text-[#D6B23D]
            scale-y-125
            text-[42px]
            sm:mt-3
            sm:text-[60px]
            md:text-[78px]
            lg:text-[100px]
          "
              >
                GET IN TOUCH
              </h1>

              {/* Description */}
              <p
                className="
            mt-3
            max-w-[760px]
            px-2
            font-roboto
            text-[#F4F0F0]
            text-[13px]
            leading-6
            sm:mt-4
            sm:text-[15px]
            sm:leading-7
            md:text-[17px]
            md:leading-8
            lg:text-[20px]
            lg:leading-8
          "
              >
                Get in touch with Ace Custom Tailors today. We&apos;re here to answer
                your questions, book consultations, and help you look your best.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16 lg:py-24 lg:pl-20">
        <div className="mx-auto w-[92%] max-w-[1280px]">
          <div
            className="
        grid
        grid-cols-1
        gap-12
        md:gap-14
        lg:grid-cols-[500px_minmax(0,1fr)]
        lg:gap-20
        xl:gap-24
      "
          >
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mx-auto w-[92%] max-w-[1280px]">
          <div
            className="
        flex
        flex-col
        items-center
        justify-center
        gap-8
        bg-[#F5F3F1]
        px-6
        py-10
        sm:px-10
        md:px-12
        lg:h-[278px]
        lg:flex-row
        lg:justify-between
        lg:px-[48px]
      "
          >
            {/* Left */}
            <div className="w-full text-center lg:w-[460px] lg:shrink-0 lg:text-left">
              <h2 className="font-roboto text-[26px]  leading-[34px] text-[#867739] sm:text-[30px] sm:leading-[38px] lg:text-[35px] lg:leading-[42px]">
                Subscribe for New Update
              </h2>

              <p className="mt-3 font-roboto text-[15px] leading-7 text-[#555555] sm:text-[16px] sm:leading-[28px]">
                Stay up to date on the latest news,
                <br className="hidden sm:block" />
                promotions, and events.
              </p>
            </div>

            {/* Right */}
            <form
              className="
          flex
          w-full
          max-w-[540px]
          overflow-hidden
          rounded-[4px]
          lg:h-[67px]
          lg:w-[537px]
        "
            >
              <input
                type="email"
                placeholder="Enter Your Email Address"
                className="
            h-[56px]
            flex-1
            border
            border-r-0
            border-[#483B3B]
            bg-white
            px-5
            font-roboto
            text-[14px]
            text-[#222]
            outline-none
            placeholder:text-[#A8A8A8]
            sm:h-[60px]
            sm:px-6
            sm:text-[15px]
            lg:h-full
          "
              />

              <button
                type="submit"
                className="
            flex
            h-[56px]
            w-[56px]
            items-center
            justify-center
            bg-[#867739]
            text-[22px]
            text-white
            transition-colors
            hover:bg-[#8A7936]
            sm:h-[60px]
            sm:w-[60px]
            sm:text-[24px]
            lg:h-full
            lg:w-[59px]
            lg:text-[26px]
          "
              >
                →
              </button>
            </form>
          </div>
        </div>
      </section>

      <FindUsSection />

      <section className="py-16">
        <div className="mx-auto w-[92%] max-w-[1280px]">
          <div className="relative h-[240px] overflow-hidden sm:h-[280px] md:h-[320px] lg:h-[432px]">
            <Image
              src="/images/contact/banner.png"
              alt="Contact Hero"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 92vw, 1280px"
            />
          </div>
        </div>
      </section>
    </>
  );
}
