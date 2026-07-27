import Image from "next/image";

interface OurStoryProps {
  story?: string;
}

const DEFAULT_STORY =
  "At Ace Custom Tailors, we believe every garment tells a story. From simple repairs to custom suits and men and women alterations, we take the time to understand your needs and ensure the perfect result. If a task isn't within our expertise, we'll refer you to someone who can. Our focus is delivering honest, high-quality, and personalized service with care.";

export default function OurStory({ story }: OurStoryProps) {
  return (
    <section className="overflow-hidden bg-white py-16 lg:py-24 sm:py-[90px] selection:bg-sand">
      <div className="mx-auto flex max-w-[1220px] flex-col items-start justify-between gap-10 px-4 sm:px-6 lg:flex-row lg:gap-8 xl:px-0">
        {/* Left Content */}
        <div className="w-full pt-0 lg:w-full lg:pt-14">
          <h2 className="font-bebas text-[34px] uppercase leading-none tracking-tighter scale-y-110 text-[#171412]  sm:text-[38px] lg:text-[42px]">
            OUR STORY
          </h2>

          <p className="mt-6 max-w-full whitespace-pre-line font-roboto text-[16px] leading-[1.7] text-[#666666] sm:mt-8 sm:text-[18px] lg:text-[20px]">
            {story || DEFAULT_STORY}
          </p>
        </div>

        {/* Right Images */}
        <div className="flex w-full justify-center lg:w-[80%] lg:justify-end">
          <div className="relative w-full max-w-[520px] aspect-[520/470]">
            {/* Main Image */}
            <div className="absolute left-0 top-0 h-[72%] w-[68%] overflow-hidden rounded-sm">
              <Image
                src="/images/about/story (1).png"
                alt="Tailor cutting fabric"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Floating Image */}
            <div className="absolute bottom-0 right-0 h-[60%] w-[58%] overflow-hidden rounded-sm shadow-2xl">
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
