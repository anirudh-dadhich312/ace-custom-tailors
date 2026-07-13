import Image from "next/image";
import { whyChooseUs } from "@/lib/alterations-data";

export default function WhyChooseUs() {
  return (
    <section className="bg-white ">
      <div className="flex flex-col flex-wrap items-center justify-center gap-8 sm:gap-10 px-4 sm:px-6 py-12 sm:py-20 sm:flex-row">
        <div className="relative h-[250px] w-full sm:h-[300px] sm:w-[400px] md:h-[350px] md:w-[500px] lg:h-[380px] lg:w-[590px] overflow-hidden rounded-lg sm:rounded-none">
          <Image
            src={whyChooseUs.image}
            alt="Tailor hands stitching fabric on a sewing machine"
            fill
            className="object-cover"
          />
        </div>

        <div className="font-bebas">
          <p className="text-sm sm:text-base lg:text-lg font-semibold uppercase tracking-widest2 text-gold underline decoration-gold/50 decoration-2 underline-offset-4">
            {whyChooseUs.eyebrow}
          </p>
          <h2 className="mt-2 sm:mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold uppercase leading-tight text-black">
            {whyChooseUs.heading}
          </h2>
          <p className="mt-3 sm:mt-4 max-w-xl text-sm sm:text-base text-cream-muted">
            {whyChooseUs.paragraph}
          </p>

          <div className="mt-6 sm:mt-8 flex flex-wrap gap-8 sm:gap-10 lg:gap-12">
            {whyChooseUs.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-roboto text-4xl sm:text-5xl lg:text-6xl font-bold text-gold">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-cream-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
