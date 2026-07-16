import Image from "next/image";

interface ServiceHighlight {
  id: string;
  image: string;
  title: string;
  description: string;
}

interface ServiceHighlightsProps {
  heading: string;
  serviceHighlights: ServiceHighlight[];
  sectionClassName?: string;
  cardClassName?: string;
  headingClassName?: string;
  dividerColor?: string;
}

export default function ServiceHighlights({
  heading,
  serviceHighlights,
  sectionClassName = "py-16 lg:py-0",
  cardClassName = "bg-[#F7F7F7]",
  headingClassName = "",
  dividerColor = "#A58A36",
}: ServiceHighlightsProps) {
  return (
    <section className={sectionClassName}>
      <div className="mx-auto  px-4 sm:px-6">
        {/* Heading */}
        <div className="flex flex-col items-center">
          <h2
            className={`font-bebas scale-y-110 text-2xl font-semibold uppercase leading-none tracking-normal text-[#151311] sm:text-3xl lg:text-4xl ${headingClassName}`}
          >
            {heading}
          </h2>

          <div
            className="mt-[8px] h-[2px] w-[120px] sm:mt-[10px] sm:w-[150px]"
            style={{ backgroundColor: dividerColor }}
          />
        </div>

        {/* Cards */}
        <div
          className={`mt-[16px] grid grid-cols-1 gap-6 px-[16px] py-[14px] sm:mt-[20px] sm:grid-cols-2 sm:gap-8 sm:px-[24px] sm:py-[18px] md:mt-[26px] md:px-[40px] md:py-[22px] lg:grid-cols-3 ${cardClassName}`}
        >
          {serviceHighlights.map((service) => (
            <div
              key={service.id}
              className="flex flex-col items-center text-center"
            >
              <div className="relative h-[120px] w-[160px] overflow-hidden rounded-full sm:h-[140px] sm:w-[200px] lg:h-[150px] lg:w-[220px]">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
              </div>

              <h3 className="mt-[14px] font-sans text-[16px] font-bold leading-[24px] text-[#151311] sm:mt-[18px] sm:text-[19px] sm:leading-[26px] lg:mt-[20px] lg:text-[22px] lg:leading-[28px]">
                {service.title}
              </h3>

              <div className="mt-[8px] flex items-center sm:mt-[10px]">
                <div
                  className="h-[2px] w-[28px] sm:w-[34px]"
                  style={{ backgroundColor: dividerColor }}
                />
                <div
                  className="mx-[4px] h-[6px] w-[6px] rounded-full"
                  style={{ backgroundColor: dividerColor }}
                />
                <div
                  className="h-[2px] w-[28px] sm:w-[34px]"
                  style={{ backgroundColor: dividerColor }}
                />
              </div>

              <p className="mt-[12px] max-w-[330px] text-[13px] leading-[28px] text-[#6B6B6B] sm:mt-[14px] sm:text-[14px] sm:leading-[30px] md:text-[15px] md:leading-[32px] lg:text-[16px] lg:leading-[33px]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}