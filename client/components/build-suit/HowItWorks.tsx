import Image from "next/image";

const steps = [
  {
    image: "/images/build-suit/choose-style.png",
    title: "Choose Style",
    description:
      "Select the suit style that best matches your personality and occasion.",
  },
  {
    image: "/images/build-suit/select-fabric.png",
    title: "Select Fabric",
    description:
      "Browse our premium collection of luxury fabrics sourced from the world's finest mills.",
  },
  {
    image: "/images/build-suit/customize-details.png",
    title: "Customize Details",
    description:
      "Personalize every element, from lapels and buttons to pockets and lining.",
  },
  {
    image: "/images/build-suit/get-measured.png",
    title: "Get Measured",
    description:
      "Book your professional fitting to ensure a flawless custom fit.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4">
        {/* Heading */}

        <div className="text-center">
          <h2 className="font-bebas text-[44px] leading-none text-[#1E1E1E] md:text-[56px]">
            HOW IT WORKS
          </h2>

          <div className="mx-auto mt-4 h-[2px] w-[150px] bg-[#9B8538]" />
        </div>

        {/* Card */}

        <div className="mt-12 bg-[#FBFBFB] px-6 py-10 md:px-12 md:py-12 lg:px-16 lg:py-14">
          <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => (
              <div
                key={step.title}
                className="flex flex-col items-center text-center"
              >
                {/* Circle Image */}

                <div className="relative h-[165px] w-[165px] overflow-hidden rounded-full lg:h-[170px] lg:w-[170px]">
                  <Image
                    src={step.image}
                    alt={step.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Title */}

                <h3 className="mt-8 font-roboto text-[20px] font-semibold text-[#111111]">
                  {step.title}
                </h3>

                {/* Gold divider */}

                <div className="mt-4 flex items-center justify-center gap-2">
                  <span className="h-[6px] w-[6px] rounded-full bg-[#9B8538]" />

                  <div className="h-[2px] w-[46px] bg-[#9B8538]" />

                  <span className="h-[6px] w-[6px] rounded-full bg-[#9B8538]" />
                </div>

                {/* Description */}

                <p className="mt-6 max-w-[255px] font-roboto text-[17px] leading-[30px] text-[#767676]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}