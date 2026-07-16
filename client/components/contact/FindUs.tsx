import Image from "next/image";
import {
  MapPin,
  Clock3,
  CalendarDays,
} from "lucide-react";

export default function FindUsSection() {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 xl:gap-12">
        {/* LEFT */}
        <div className="flex flex-col justify-between">
          <h2 className="font-roboto text-[36px] sm:text-[20px] md:text-[26px] lg:text-[36px] font-bold leading-none tracking-[-0.02em] text-[#222]">
            You can Find Us
          </h2>

          <p className="mt-3 font-roboto text-[18px] leading-relaxed sm:leading-7 md:leading-8 text-[#606060]">
            Ace Custom Tailors serves as your dedicated destination for
            premium tailoring. Whether you&apos;re visiting for a custom
            consultation, fitting, or alteration, our team is ready to
            provide personalized service with unmatched expertise.
          </p>

          {/* Available */}
          <div className="mt-8 sm:mt-10 md:mt-12">
            <h3 className="inline-block border-b border-[#9B8538] font-roboto text-[24px] font-medium text-[#9B8538]">
              Available On
            </h3>

            <div className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
              {/* Monday */}
              <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#9B8538]">
                  <CalendarDays
                    size={16}
                    className="text-[#9B8538] sm:size-5"
                  />
                </div>

                <div>
                  <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                    Monday - Friday
                  </h4>

                  <p className="mt-0.5 sm:mt-1 text-[16px] text-[#707070]">
                    10am - 6pm
                  </p>
                </div>
              </div>

              {/* Saturday */}
              <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#9B8538]">
                  <Clock3
                    size={16}
                    className="text-[#9B8538] sm:size-5"
                  />
                </div>

                <div>
                  <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                    Saturday
                  </h4>

                  <p className="mt-0.5 sm:mt-1 text-[16px] text-[#707070]">
                    10am - 5pm
                  </p>
                </div>
              </div>

              {/* Sunday */}
              <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#9B8538]">
                  <Clock3
                    size={16}
                    className="text-[#9B8538] sm:size-5"
                  />
                </div>

                <div>
                  <h4 className="font-robototext-[16px] font-semibold text-[#2B2B2B]">
                    Sunday
                  </h4>

                  <p className="mt-0.5 sm:mt-1 text-[16px] text-[#707070]">
                    Will be closed
                  </p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full border border-[#9B8538]">
                  <MapPin
                    size={16}
                    className="text-[#9B8538] sm:size-5"
                  />
                </div>

                <div>
                  <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                    Location
                  </h4>

                  <p className="mt-0.5 text-[16px] text-[#707070]">
                    3042 Bardstown Rd, Louisville, KY 40205
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full">
          <div className="overflow-hidden border border-[#E5E5E5]">
            <div className="relative w-full pt-[100%] sm:pt-[90%]">
              <Image
                src="/images/contact/map.png"
                alt="Google Map"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}