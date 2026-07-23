import Image from "next/image";

interface Props {
  category: {
    id: number;
    title: string;
    image: string;
  };
}

export default function RentalCategoryCard({ category }: Props) {
  return (
    <div className="overflow-hidden rounded-[4px] border border-[#E6E6E6] bg-white transition hover:shadow-md">
      <div className="relative aspect-[238/172] w-full">
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex h-[54px] items-center justify-center px-3">
        <h3 className="text-center font-roboto text-[16px] font-semibold text-[#171717]">
          {category.title}
        </h3>
      </div>
    </div>
  );
}