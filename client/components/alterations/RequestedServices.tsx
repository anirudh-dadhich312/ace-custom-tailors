import Image from "next/image";
import { requestedServices } from "@/lib/alterations-data";

interface CmsRequestedService {
  title?: string;
  description?: string;
  items?: string[];
}

// Text (title/description/items) is CMS-editable per group; images stay static.
export default function RequestedServices({
  services,
}: {
  services?: CmsRequestedService[];
} = {}) {
  const groups =
    services && services.length > 0
      ? requestedServices.map((g, i) => ({
          ...g,
          title: services[i]?.title ?? g.title,
          description: services[i]?.description ?? g.description,
          items:
            services[i]?.items && services[i]!.items!.length > 0
              ? services[i]!.items!
              : g.items,
        }))
      : requestedServices;

  return (
    <section className="bg-white pb-12 sm:pb-16 md:pb-20">
      <div className="mx-auto max-w-[80vw] px-4 sm:px-6">
        
        <h2 className="text-center font-bebas text-[28px] sm:text-[36px] md:text-[42px] leading-none  uppercase text-[#1A1A1A]">
          Our Most Requested Services
        </h2>

        <div className="mx-auto mt-3 h-[2px] w-[100px] sm:w-[120px] bg-[#A58A36]" />

        
        <div className="mt-8 sm:mt-10 grid h-auto gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-1 lg:grid-cols-2">
          {groups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 sm:grid-cols-2 overflow-hidden bg-[#F6F6F6]"
            >
              {/* Image */}
              <div className="relative h-[200px] sm:h-full w-full">
                <Image
                  src={group.image}
                  alt={group.imageAlt}
                  fill
                  className="object-cover "
                />
              </div>

              <div className="flex h-full flex-col px-4 sm:px-4 md:px-6 pt-4 sm:pt-6 pb-4 sm:pb-6 justify-start">
                <h3 className="font-roboto text-lg sm:text-xl md:text-2xl lg:text-3xl font-normal text-[#1A1A1A]">
                  {group.title}
                </h3>

              <div className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 h-[2px] w-[80px] sm:w-[100px] md:w-[120px] lg:w-[150px] bg-[#A58A36]" />
                
                <p className="mt-3 sm:mt-4 font-bebas text-sm  leading-[18px] sm:leading-[20px] md:leading-[24px] lg:leading-[28px] tracking-[0.3px] text-[#8A8A8A]">
                  {group.description}
                </p>

               
                <ul className="mt-4 sm:mt-5 md:mt-6 lg:mt-8 space-y-2 sm:space-y-2.5 md:space-y-3 lg:space-y-[11px]">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 sm:gap-2.5 md:gap-3 lg:gap-3">
                      <span className="flex h-[16px] w-[16px] sm:h-[18px] sm:w-[18px] md:h-[19px] md:w-[19px] lg:h-[20px] lg:w-[20px] items-center justify-center rounded-full border border-[#A58A36] shrink-0 mt-1 sm:mt-1 md:mt-1">
                        <span className="h-[7px] w-[7px] sm:h-[8px] sm:w-[8px] md:h-[9px] md:w-[9px] lg:h-[10px] lg:w-[10px] rounded-full bg-[#A58A36]" />
                      </span>

                      <span className="font-bebas text-sm sm:text-base  lg:text-lg text-[#4F4F4F] leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
