import {
  MapPin,
  Clock3,
  CalendarDays,
} from "lucide-react";

export default function FindUsSection() {
  return (
    <section className="bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-0">
        <div className="grid items-start gap-10 lg:grid-cols-[420px_773px] lg:gap-[87px]">
          {/* LEFT */}
          <div className="w-full lg:w-[420px]">
            <h2 className="font-roboto text-[30px] font-bold leading-tight tracking-[-0.02em] text-[#222] sm:text-[34px] lg:text-[36px]">
              You can Find Us
            </h2>

            <p className="mt-1 font-roboto text-[16px] lg:leading-[20px] text-[#606060] sm:text-[17px] sm:leading-8     ">
              Ace Custom Tailors serves as your dedicated destination for
              premium tailoring. Whether you&apos;re visiting for a custom
              consultation, fitting, or alteration, our team is ready to
              provide personalized service with unmatched expertise.
            </p>

            {/* Available */}
            <div className="mt-2 lg:mt-7">
              <h3 className="inline-block border-b border-[#9B8538] pb-1 font-roboto text-[24px] font-medium text-[#9B8538] lg:text-[24px]">
                Available On
              </h3>

              <div className="mt-8 space-y-2">
                {/* Monday */}
                <div className="flex items-start gap-4">
                  <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center">
                   <Clock3
                      size={20}
                      className="text-[#9B8538]"
                    />
                  </div>

                  <div>
                    <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                      Monday - Friday
                    </h4>

                    <p className="mt-1 font-roboto text-[15px] text-[#707070]">
                      10am - 6pm
                    </p>
                  </div>
                </div>

                {/* Saturday */}
                <div className="flex items-start gap-4">
                  <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center">
                    <Clock3
                      size={20}
                      className="text-[#9B8538]"
                    />
                  </div>

                  <div>
                    <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                      Saturday
                    </h4>

                    <p className="mt-1 font-roboto text-[15px] text-[#707070]">
                      10am - 5pm
                    </p>
                  </div>
                </div>

                {/* Sunday */}
                <div className="flex items-start gap-4">
                  <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center">
                    <Clock3
                      size={20}
                      className="text-[#9B8538]"
                    />
                  </div>

                  <div>
                    <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                      Sunday
                    </h4>

                    <p className="mt-1 font-roboto text-[15px] text-[#707070]">
                      Will be closed
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center">
                    <MapPin
                      size={20}
                      className="text-[#9B8538]"
                    />
                  </div>

                  <div>
                    <h4 className="font-roboto text-[16px] font-semibold text-[#2B2B2B]">
                      Location
                    </h4>

                    <p className="mt-1 font-roboto text-[15px] leading-6 text-[#707070]">
                      3042 Bardstown Rd,
                      <br />
                      Louisville, KY 40205
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="w-full lg:w-[773px]">
            <div className="overflow-hidden rounded-[4px] border border-[#E5E5E5]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3134.8572523424154!2d-85.67656022343796!3d38.213210686782524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88690b6886d5367d%3A0x178aefde698e38aa!2s3042%20Bardstown%20Rd%2C%20Louisville%2C%20KY%2040205%2C%20USA!5e0!3m2!1sen!2sin!4v1784194338970!5m2!1sen!2sin"
                className="h-[300px] w-full sm:h-[400px] lg:h-[501px]"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                title="Ace Custom Tailors Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}