import Image from "next/image";
import { Section } from "@/components/layout/page";

interface ImageSectionProps {
  image: string;
  alt: string;
  width?: number;
  height?: number;
  sectionClassName?: string;
  imageClassName?: string;
  priority?: boolean;
}

const ImageSection = ({
  image,
  alt,
  width = 1096,
  height = 520,
  sectionClassName = "bg-white py-16 lg:py-12",
  imageClassName = "",
  priority = false,
}: ImageSectionProps) => {
  return (
    <Section className={sectionClassName}>
        <div className="mx-auto  max-w-5xl px-4 lg:px-0" >
          <Image
            src={image}
            alt={alt}
            width={width}
            height={height}
            priority={priority}
            className={`h-auto w-full object-cover ${imageClassName}`}
          />
        </div>
    </Section>
  );
};

export default ImageSection;