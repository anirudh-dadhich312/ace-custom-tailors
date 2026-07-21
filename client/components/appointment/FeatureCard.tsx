import Image from "next/image";

interface Props {
  icon: string;
  title: string;
  description: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
}: Props) {
  return (
  <div className="flex h-[400px] w-[230px] flex-col items-center rounded-[4px] bg-[#171717] px-8 pt-10 text-center text-white">
      <Image
        src={icon}
        alt={title}
        width={72}
        height={72}
        className="mb-10"
      />

      <h3 className="mb-6 text-[18px] font-semibold leading-[36px]">
        {title}
      </h3>

      <p className="text-[16px] leading-8 text-[#CFCFCF]">
        {description}
      </p>
    </div>
    
  );
}