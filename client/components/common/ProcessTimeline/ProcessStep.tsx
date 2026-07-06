import Image from "next/image";

interface ProcessStepProps {
  title: string;
  description: string;
  icon: string;
  isLast?: boolean;
}

export default function ProcessStep({
  title,
  description,
  icon,
  isLast,
}: ProcessStepProps) {
  return (
    <div className="relative flex flex-col items-center text-center flex-1">

      {!isLast && (
        <span className="absolute left-[72%] top-[40px] hidden lg:block w-[95px] border-t border-dashed border-[#9B8534]" />
      )}

      <div className="flex h-[82px] w-[82px] items-center justify-center rounded-full bg-[#ECE9DF]">
        <Image
          src={icon}
          alt={title}
          width={40}
          height={40}
        />
      </div>

      <h3 className="mt-5 font-roboto lg:text-[18px] font-medium uppercase leading-[20px] text-black tracking-tight">
        {title}
      </h3>

      <p className="mt-3 max-w-[180px] text-sm leading-[16px] text-[#655D5D]">
        {description}
      </p>
    </div>
  );
}