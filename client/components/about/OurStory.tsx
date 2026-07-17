import Image from "next/image";

export default function OurStory() {
  return (
    <section className="overflow-hidden bg-white py-[70px] sm:py-[90px] lg:py-[130px] selection:bg-sand">
      <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:gap-8 xl:px-0">
        {/* Left Content */}
        <div className="w-full pt-0 lg:w-full lg:pt-14">
          <h2 className="font-bebas text-[34px] uppercase leading-none tracking-tighter scale-y-110 text-[#171412] font-semibold sm:text-[38px] lg:text-[42px]">
            OUR STORY
          </h2>

          <p className="mt-6 max-w-full font-roboto text-[16px] leading-[1.7] text-[#666666] sm:mt-8 sm:text-[18px] lg:text-[20px]">
            At Ace Custom Tailors, we believe every garment tells a story.
            From simple repairs to custom suits and men and women alterations,
            we take the time to understand your needs and ensure the perfect
            result. If a task isn&apos;t within our expertise, we&apos;ll refer
            you to someone who can. Our focus is delivering honest,
            high-quality, and personalized service with care.
          </p>
        </div>

        {/* Right Images */}
        <div className="relative flex w-full justify-center lg:w-[56%] lg:justify-end">
          {/* Main Image */}
          <div className="relative h-[320px] w-[260px] overflow-hidden rounded-[2px] sm:h-[420px] sm:w-[320px] md:h-[500px] md:w-[380px] lg:h-[400px] lg:w-[460px]">
            <Image
              src="/images/about/story (1).png"
              alt="Tailor cutting fabric"
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Floating Image */}
          <div className="absolute bottom-[-40px] right-[-8px] sm:bottom-[-60px] sm:right-[-20px] md:right-[-35px] lg:bottom-[-95px] lg:right-[-80px]">
            <div className="relative h-[160px] w-[120px] overflow-hidden rounded-[2px] shadow-[0_20px_45px_rgba(0,0,0,0.25)] sm:h-[220px] sm:w-[170px] md:h-[260px] md:w-[220px] lg:h-[360px] lg:w-[330px]">
              <Image
                src="/images/about/story (2).png"
                alt="Ace Custom Tailors Store"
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