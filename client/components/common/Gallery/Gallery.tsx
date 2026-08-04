import Image from "next/image";
import { Container, Section } from "@/components/layout/page";
// import GalleryItem from "./GalleryItem";

interface GalleryImage {
  src: string;
  alt: string;
}

interface GalleryProps {
  title: string;
  images: GalleryImage[] | any;
}
interface GalleryItemProps {
  src: string;
  alt: string;
  className?: string;
}
function GalleryItem({ src, alt, className = "" }: GalleryItemProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover object-top transition duration-300 hover:scale-105 "
      />
    </div>
  );
}

const Gallery = ({ title, images }: GalleryProps) => {
  // Guarantee each slot has a valid src even if fewer than 6 images are passed.
  const at = (i: number): GalleryImage =>
    images?.[i] ?? { src: "/images/no_image.jpg", alt: "" };
  return (
    <Section className="bg-white py-20 lg:py-24 hidden lg:block">
      <Container>
        {/* <div
          className="
            mx-auto
            grid
           
            max-w-[1096px]
            grid-cols-[200px_200px_232px_140px_232px]
            grid-rows-[200px_90px_200px]
            gap-[14px]
          "
        >
          <GalleryItem {...images[0]} className="col-[1] row-[2/4] h-56" />

          <GalleryItem {...images[1]} className="col-[2/4] row-[1/3]" />

          <GalleryItem {...images[2]} className="col-[4] row-[2]" />

          <GalleryItem {...images[3]} className="col-[2] row-[3] h-36" />

          <GalleryItem {...images[4]} className="col-[3/5] row-[3/4] h-56" />

          <GalleryItem {...images[5]} className="col-[5] row-[2/4] h-56" />

          <div className="col-[4/6] row-[1] flex items-center justify-center">
            <Image
              src={title}
              alt="Our Smiley Shelf"
              width={300}
              height={120}
              className="object-cover"
            />
          </div>
        </div> */}
        <div
          className="
    mx-auto
    w-full
    justify-center
    grid
    grid-cols-[190px_120px_170px_122px_225px]
    grid-rows-[80px_120px_210px]
    gap-[12px]
  "
        >
          <GalleryItem {...at(0)} className="col-[1] row-[2/4] h-[190px]" />
          <GalleryItem {...at(1)} className="col-[2/4] row-[1/3]" />
          <GalleryItem {...at(2)} className="col-[4] row-[2]" />
          <GalleryItem {...at(3)} className="col-[2] row-[3] h-[120px]" />
          <GalleryItem {...at(4)} className="col-[3/5] row-[3]" />
          <GalleryItem {...at(5)} className="col-[5] row-[2/4] h-[228px]" />
          <div className="col-[4/6] row-[1] flex items-center justify-center">
            <Image
              src={title}
              alt="Our Smiley Shelf"
              width={300}
              height={120}
              className="object-cover"
            />
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Gallery;
