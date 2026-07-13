import Image from "next/image";
import { serviceHighlights } from "@/lib/alterations-data";

export default function ServiceHighlights() {
  return (
    <section className=" py-[44px] bg-white ">
      <div className="mx-auto max-w-[1500px] px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col items-center">
          <h2 className="font-bebas text-2xl sm:text-3xl lg:text-4xl scale-y-110 font-semibold uppercase leading-none tracking-normal text-[#151311]">
            TAILORED SERVICES WITH SWIFT TURNAROUND
          </h2>

          <div className="mt-[8px] sm:mt-[10px] h-[2px] w-[120px] sm:w-[150px] bg-[#A58A36]" />
        </div>

        {/* Cards */}
        <div className="mt-[16px] sm:mt-[20px] md:mt-[26px] bg-[#F7F7F7] px-[16px] sm:px-[24px] md:px-[40px] py-[14px] sm:py-[18px] md:py-[22px] \">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {serviceHighlights.map((service) => (
              <div
                key={service.id}
                className="flex flex-col items-center text-center"
              >
                {/* Image */}
                <div className="relative h-[120px] w-[160px] sm:h-[140px] sm:w-[200px] lg:h-[150px] lg:w-[220px] overflow-hidden rounded-[999px]">
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-[14px] sm:mt-[18px] lg:mt-[20px] font-sans text-[16px] sm:text-[19px] lg:text-[22px] font-bold leading-[24px] sm:leading-[26px] lg:leading-[28px] text-[#151311]">
                  {service.title}
                </h3>

                {/* Gold divider */}
                <div className="mt-[8px] sm:mt-[10px] flex items-center">
                  <div className="h-[2px] w-[28px] sm:w-[34px] bg-[#A58A36]" />
                  <div className="mx-[3px] sm:mx-[4px] h-[5px] w-[5px] sm:h-[6px] sm:w-[6px] rounded-full bg-[#A58A36]" />
                  <div className="h-[2px] w-[28px] sm:w-[34px] bg-[#A58A36]" />
                </div>

                {/* Description */}
                <p className="mt-[12px] sm:mt-[14px] max-w-[330px] text-[13px] sm:text-[14px] md:text-[15px] lg:text-[16px] leading-[28px] sm:leading-[30px] md:leading-[32px] lg:leading-[33px] text-[#6B6B6B]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
