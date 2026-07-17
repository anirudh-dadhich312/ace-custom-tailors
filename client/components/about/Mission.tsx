import Image from "next/image";

export default function MissionSection() {
  return (
    <section className="bg-white py-10 sm:py-14 md:py-16 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-0">
        <div
          className="
            relative
            overflow-hidden
            rounded-[4px]
            h-[420px]
            sm:h-[420px]
            md:h-[360px]
            lg:h-[250px]
          "
        >
          {/* Background */}
          <Image
            src="/images/about/mission.png"
            alt="Mission Banner"
            fill
            priority
            className="object-cover"
          />

          {/* Optional overlay for readability */}
          <div className="absolute inset-0 bg-black/5" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center ">
            <div
              className="
                w-full
                max-w-full
                px-5
                sm:px-8
                md:px-12
                lg:max-w-[560px]
                lg:ml-[25%]
                lg:px-0
                
                
              "
            >
              <h2
                className="
                  font-bebas
                  uppercase
                  font-semibold
                  tracking-tight
                  scale-y-125
                  text-[#1A1715]
                  text-[24px]
                  sm:text-[28px]
                  md:text-[32px]
                  lg:text-[30px]
                  
                "
              >
                MISSION
              </h2>

              <p
                className="
                  
                  font-roboto
                  text-[#5B5B5B]
                  text-[13px]
                  leading-6
                  sm:text-[14px]
                  sm:leading-7
                  md:text-[15px]
                  md:leading-7
                  lg:text-[15px]
                  lg:leading-5
                  
                  
                "
              >
                At Ace Tailors, our mission is to provide exceptional,
                personalized tailoring services that exceed our customers'
                expectations. We are dedicated to delivering high-quality,
                custom-made garments that fit perfectly and make our customers
                feel confident and stylish. We strive to build long-lasting
                relationships with our clients through our commitment to
                excellence, attention to detail, and unparalleled customer
                service. We promise a guaranteed fit whether it is simple
                alterations, made to measure suits, or handmade custom clothing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}