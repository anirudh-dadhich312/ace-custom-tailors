import Image from "next/image";

interface GalleryItemProps {
  src: string;
  alt: string;
  className?: string;
}

export default function GalleryItem({
  src,
  alt,
  className,
}: GalleryItemProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        quality={90}
        className="object-cover transition duration-500 hover:scale-105"
      />
    </div>
  );
}