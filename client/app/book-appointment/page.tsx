import type { Metadata } from "next";

import Hero from "@/components/common/Hero";
import AppointmentForm from "@/components/appointment/AppointmentForm";
import FeatureCard from "@/components/appointment/FeatureCard";
import { features } from "@/components/appointment/feature-data";
import ProcessTimeline from "@/components/common/ProcessTimeline/ProcessTimeline";
import { MapPin, Mail, Phone } from "lucide-react";
import FaqAccordion from "@/components/common/FaqAccordion";

export const metadata: Metadata = {
  title: { absolute: "Book a Tailoring Fitting Appointment | Ace Custom Tailors" },
  description:
    "Book a fitting appointment with Ace Custom Tailors in Louisville KY for bespoke suits, made to measure shirts, wedding attire or alterations. Slots fill fast.",
  alternates: {
    canonical: "https://www.acecustomtailors.com/book-appointment",
  },
  openGraph: {
    title: "Book a Tailoring Fitting Appointment | Ace Custom Tailors",
    description:
      "Book a fitting appointment with Ace Custom Tailors in Louisville KY for bespoke suits, made to measure shirts, wedding attire or alterations. Slots fill fast.",
    url: "https://www.acecustomtailors.com/book-appointment",
    siteName: "Ace Custom Tailors",
    type: "website",
  },
};

export default function BookAppointmentPage() {
  return (
    <>
      <div className="relative">
        <Hero
          backgroundImage="/images/appointment/appointment-banner.png"
          title="book your appointment"
          subtitle="Experience personalized tailoring with trusted custom suit specialists"
          primaryButton={{
            text: "Schedule Your Fitting Today",
            href: "#appointment-form",
          }}
          textColor="text-white"
          subtitleColor="text-white"
        />

        {/* Floating Form (desktop) */}
        <div className="absolute right-0 top-20 z-30 hidden w-full max-w-[500px] xl:right-16 xl:block">
          <AppointmentForm />
        </div>
      </div>

      <section id="appointment-form" className="scroll-mt-24 bg-[#F7F7F7] pb-28 pt-20">
        <div className="mx-auto max-w-[1320px] px-4 xl:px-0">
          <div className="grid grid-cols-1 justify-items-center gap-32 sm:grid-cols-2 xl:grid-cols-4 xl:pr-[450px]">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>

          {/* Mobile Form */}
          <div className="mt-12 xl:hidden">
            <AppointmentForm />
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] lg:ml-72">
        <ProcessTimeline />
      </section>

      <section>
        <section className="bg-white py-12 sm:py-16 lg:py-20">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-12 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-0">
            {/* Left */}
            <div className="w-full lg:max-w-[506px]">
              {/* Visit */}
              <h2 className="inline-block border-b border-[#A88E3D] pb-2 font-roboto text-[28px] font-bold text-[#2A2A2A] sm:text-[32px] lg:text-[36px]">
                Visit Our Store
              </h2>

              <div className="mt-6 space-y-5 sm:mt-8">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <MapPin
                    size={24}
                    strokeWidth={1.8}
                    className="mt-1 shrink-0 text-[#9B8538] sm:h-7 sm:w-7"
                  />

                  <p className="font-roboto text-[16px] leading-7 text-[#666] sm:text-[18px]">
                    3042 Bardstown Rd,
                    <br className="sm:hidden" />
                    Louisville, KY 40205
                  </p>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4">
                  <Mail
                    size={24}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#9B8538] sm:h-7 sm:w-7"
                  />

                  <a
                    href="mailto:acecustomtailors@yahoo.com"
                    className="break-all font-roboto text-[16px] text-[#666] hover:text-[#9B8538] sm:text-[18px]"
                  >
                    acecustomtailors@yahoo.com
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <Phone
                    size={24}
                    strokeWidth={1.8}
                    className="shrink-0 text-[#9B8538] sm:h-7 sm:w-7"
                  />

                  <a
                    href="tel:+15024324366"
                    className="font-roboto text-[16px] text-[#666] hover:text-[#9B8538] sm:text-[18px]"
                  >
                    +1 (502) 432-4366
                  </a>
                </div>
              </div>

              <div className="my-8 h-px w-full bg-[#D9D9D9] sm:my-10" />

              {/* Working Hours */}
              <h2 className="inline-block border-b border-[#A88E3D] pb-2 font-roboto text-[28px] font-bold text-[#2A2A2A] sm:text-[32px] lg:text-[36px]">
                Working Hours
              </h2>

              <div className="mt-6 space-y-4 sm:mt-8">
                <div className="flex flex-col gap-1 border-b border-[#D9D9D9] pb-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-roboto text-[18px] font-medium lg:text-[20px]">
                    Monday - Friday
                  </span>

                  <span className="font-roboto text-[16px] text-[#555] lg:text-[20px]">
                    10:00 AM - 6:00 PM
                  </span>
                </div>

                <div className="flex flex-col gap-1 border-b border-[#D9D9D9] pb-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-roboto text-[18px] font-medium lg:text-[20px]">
                    Saturday
                  </span>

                  <span className="font-roboto text-[16px] text-[#555] lg:text-[20px]">
                    10:00 AM - 4:00 PM
                  </span>
                </div>

                <div className="flex flex-col gap-1 border-b border-[#D9D9D9] pb-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-roboto text-[18px] font-medium lg:text-[20px]">
                    Sunday
                  </span>

                  <span className="font-roboto text-[16px] text-[#555] lg:text-[20px]">
                    Closed
                  </span>
                </div>
              </div>
            </div>

            {/* Right */}
            <div className="w-full lg:mt-10 lg:w-[773px]">
              <div className="overflow-hidden rounded-md border border-[#E5E5E5]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3134.8572523424154!2d-85.67656022343796!3d38.213210686782524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88690b6886d5367d%3A0x178aefde698e38aa!2s3042%20Bardstown%20Rd%2C%20Louisville%2C%20KY%2040205%2C%20USA!5e0!3m2!1sen!2sin!4v1784194338970!5m2!1sen!2sin"
                  className="h-[280px] w-full sm:h-[380px] md:h-[450px] lg:h-[501px]"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Ace Custom Tailors Location"
                />
              </div>
            </div>
          </div>
        </section>
      </section>

      <section>
        <FaqAccordion />
      </section>
    </>
  );
}
