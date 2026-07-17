import Image from "next/image";

interface Props {
  review: string;
  image: string;
  name: string;
  location: string;
}

export default function TestimonialCard({
  review,
  image,
  name,
  location,
}: Props) {
  return (
    <article className="relative h-full border-r border-dotted border-[#9B8534] px-5 flex flex-col  justify-between text-center  ">
      <Image
        src="/images/custom-made/icons/quote.svg"
        alt="Quote"
        width={20}
        height={30}
        className="mb-6"
      />

      <p className="min-h-[150px] text-[17px] leading-[32px] text-[#5B5B5B]">
        {review}
      </p>
      <div>
      <div className="mt-8 w-[80px] border-t-2 border-gold" />

      <div className="mt-4 flex items-center gap-4">
        <Image
          src={image}
          alt={name}
          width={52}
          height={52}
          className="rounded-full"
        />

        <div>
          <h4 className="font-medium text-[18px]">{name}</h4>
          <p className="text-[#777] text-sm">{location}</p>
        </div>
      </div>
      </div>
    </article>
  );
}
