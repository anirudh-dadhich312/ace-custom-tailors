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
    <article className="flex items-start gap-5">
      <div className="relative h-[220px] w-[155px] shrink-0 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          //   className="object-cover transition-transform duration-500 group-hover:scale-105"
          className="relative h-[218px] w-[155px] shrink-0 overflow-hidden border border-[#9E8536]"
        />
      </div>

      <div className="flex-1 ">
        <div 
        // className="flex items-end gap-2"
        className="items-start gap-3"
        >
          <span 
          className="font-bebas text-[48px] leading-none text-[#9E8536]"
        //   className="font-bebas text-[52px] leading-none text-primary"
          >
            {id}
          </span>

          <h3 className="mt-1 font-roboto text-[20px] leading-[25px] text-white font-normal">{title}</h3>
        </div>

        <p className="mt-4 text-[12px] leading-[16px] text-white/90">
          {description}
        </p>
      </div>
    </article>
  );
}
