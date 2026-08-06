import Image from "next/image";
import { Section } from "@/components/layout/page";

interface GalleryGridProps {
  title: string;
  images: string[];
}

export default function GalleryGrid({
  title,
  images,
}: GalleryGridProps) {
  // Never pass an empty/undefined src to next/image — fall back per slot.
  const at = (i: number) => images?.[i] || "/images/no_image.jpg";
  return (
    <Section className="bg-white py-20">
      <div className="mx-auto max-w-[1096px]">
        {/* Title */}
        <div className="mb-10 flex justify-center">
          <Image
            src={title}
            alt="Our Smiley Shelf"
            width={260}
            height={90}
            className="h-auto w-auto"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-12 gap-4">
          {/* Left */}
          <div className="col-span-2 row-span-2">
            <Image
              src={at(0)}
              alt=""
              width={180}
              height={320}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Top Center */}
          <div className="col-span-5">
            <Image
              src={at(1)}
              alt=""
              width={470}
              height={210}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Top Right Small */}
          <div className="col-span-2">
            <Image
              src={at(2)}
              alt=""
              width={180}
              height={210}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Right Large */}
          <div className="col-span-3 row-span-2">
            <Image
              src={at(3)}
              alt=""
              width={260}
              height={330}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Bottom Small */}
          <div className="col-span-2">
            <Image
              src={at(4)}
              alt=""
              width={180}
              height={150}
              className="h-full w-full object-cover object-top "
            />
          </div>

          {/* Bottom Large */}
          <div className="col-span-5">
            <Image
              src={at(5)}
              alt=""
              width={470}
              height={210}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}