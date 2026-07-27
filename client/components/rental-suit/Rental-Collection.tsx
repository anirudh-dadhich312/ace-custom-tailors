import Image from "next/image";
import Link from "next/link";

interface RentalCardProps {
  item: {
    title: string;
    price: string;
    image: string;
  };
}

export default function RentalCard({ item }: RentalCardProps) {
  return (
    <article
      className="
        mx-auto
        w-full
        max-w-[243px]
        overflow-hidden
        rounded-[5px]
        border
        border-[#E6E6E6]
        bg-white
      "
    >
      {/* Image */}
      <div className="relative h-[180px] w-full bg-[#F7F5F0]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex min-h-[104px] flex-col px-4 py-3">
        <h3 className="line-clamp-2 font-roboto text-[15px] font-semibold leading-5 text-[#171717]">
          {item.title}
        </h3>

        <p className="mt-2 font-roboto text-[13px] font-semibold text-[#9B8538]">
          From {item.price}
        </p>

        <Link
          href="#rental-enquiry"
          className="
            mt-auto
            flex
            h-[28px]
            w-full
            items-center
            justify-center
            rounded-[2px]
            border
            border-[#9B8538]
            text-[11px]
            font-semibold
            text-[#8A7928]
            transition
            hover:bg-[#9B8538]
            hover:text-white
          "
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}