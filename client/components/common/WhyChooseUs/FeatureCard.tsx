import Image from "next/image";

interface FeatureCardProps {
  id: number | string;
  title: string;
  description: string;
  image: string;
}

export default function FeatureCard({
  id,
  title,
  description,
  image,
}: FeatureCardProps) {
  return (
    // <article className="flex gap-4 lg:gap-5">
    <article className="flex items-start gap-3 sm:gap-4 lg:gap-5">
      <div className="relative h-[180px] w-[120px] sm:h-[200px] sm:w-[140px] md:h-[210px] md:w-[150px] lg:h-[220px] lg:w-[155px] shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          //   className="object-cover transition-transform duration-500 group-hover:scale-105"
          className="relative h-[178px] w-[118px] sm:h-[198px] sm:w-[138px] md:h-[208px] md:w-[148px] lg:h-[218px] lg:w-[155px] shrink-0 overflow-hidden border border-[#9E8536]"
        />
      </div>

      <div className="flex-1 ">
        <div 
        // className="flex items-end gap-2"
        className="items-start gap-2 sm:gap-3"
        >
          <span 
          className="font-bebas text-[36px] sm:text-[42px] md:text-[46px] lg:text-[48px] leading-none text-[#9E8536]"
        //   className="font-bebas text-[52px] leading-none text-primary"
          >
            {id}
          </span>

          <h3 className="mt-1 font-roboto text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] leading-[18px] sm:leading-[22px] md:leading-[24px] lg:leading-[25px] text-white font-normal">{title}</h3>
        </div>

        <p className="mt-2 sm:mt-3 text-[10px] sm:text-[11px] md:text-[12px] leading-[14px] sm:leading-[15px] md:leading-[16px] text-white/90">
          {description}
        </p>
      </div>
    </article>
  );
}
