import Image from "next/image";
import { processIntro, processSteps } from "@/lib/alterations-data";

// Heading + intro text are CMS-editable (fall back to the built-in copy). The
// per-step visuals stay the designed static images.
export default function ProcessSteps({
  heading,
  text,
}: {
  heading?: string;
  text?: string;
} = {}) {
  return (
    <section className="bg-white py-[50px] sm:py-[60px] md:py-[70px]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">


        <div className="text-center">
          <h2 className="font-bebas text-2xl sm:text-3xl md:text-4xl  leading-none text-[#151311] uppercase scale-y-110">
            {heading || processIntro.heading}
          </h2>

          <div className="mx-auto mt-2 sm:mt-3 h-[2px] w-[120px] sm:w-[145px] bg-[#A58A36]" />

          <p className="mx-auto mt-4 sm:mt-5 md:mt-6 max-w-[900px] text-[14px] sm:text-[16px] md:text-[18px] leading-[28px] sm:leading-[32px] md:leading-[42px] text-[#707070]">
            {text || processIntro.paragraph}
          </p>
        </div>

      
        <div className="mt-[40px] sm:mt-[50px] md:mt-[60px] lg:mt-[70px] flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-8 md:gap-10 lg:gap-0">

          {processSteps.map((step, index) => (
            <div
              key={step.id}
              className="flex flex-col lg:flex-row items-center lg:items-start"
            >
  
              <div className="relative h-[140px] w-[180px] sm:h-[180px] sm:w-[230px] md:h-[220px] md:w-[280px] lg:h-[265px] lg:w-[338px] shrink-0">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

          
              {index < processSteps.length - 1 && (
                <div className="flex lg:flex-row flex-col items-center">
                  {/* Vertical separator for mobile/tablet */}
                  <div className="lg:hidden flex items-center justify-center">
                    <div className="h-[30px] w-[2px] border-r-2 border-dashed border-[#A58A36]" />
                  </div>
                  
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="lg:hidden"
                  >
                    <path
                      d="M8 2V14M14 8L8 14L2 8"
                      stroke="#A58A36"
                      strokeWidth="2"
                    />
                  </svg>

                  {/* Horizontal separator for desktop */}
                  
                  <div className="hidden lg:flex  items-center justify-center lg:mx-[24px] xl:mx-[36px] gap-3  mt-14">
                    <div className="w-[80px] xl:w-[120px] border-t-2 border-dashed border-[#A58A36]" />

                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="shrink-0"
                    >
                      <path
                        d="M2 8H14M14 8L10 4M14 8L10 12"
                        stroke="#A58A36"
                        strokeWidth="2"
                      />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}