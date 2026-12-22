import Image from "next/image";
import Link from "next/link";
import type { Occasion } from "@/types";

interface OccasionCardProps {
  occasion: Occasion;
}

export function OccasionCard({ occasion }: OccasionCardProps) {
  const { title, description, href, image } = occasion;

  return (
    <article className="relative aspect-[300/227] overflow-hidden rounded-[2px] bg-ink text-white">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        quality={75}
        className="object-cover"
      />
      {/* Keeps the copy readable over bright photos */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />
      <div className="absolute inset-0 flex flex-col items-start justify-end gap-3 p-[18px]">
        <h3 className="font-roboto text-xl font-bold leading-none">{title}</h3>
        <p className="max-w-[170px] font-roboto text-xs leading-[1.2]">{description}</p>
        <Link
          href={href}
          className="mt-2 rounded-[2px] bg-white px-2.5 py-2.5 font-roboto text-[11px] font-semibold leading-none text-black transition-colors hover:bg-gold-300"
        >
          Explore the Collection
        </Link>
      </div>
    </article>
  );
}
