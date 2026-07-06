import Image from "next/image";

interface FabricCardProps {
  title: string;
  subtitle: string;
  image: string;
}

export default function FabricCard({
  title,
  subtitle,
  image,
}: FabricCardProps) {
  return (
    <article className="group relative overflow-hidden">
      <div className="relative aspect-[232/260] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

        <div className="absolute bottom-5 left-5 text-white">
          <h3 className="font-medium uppercase lg:text-[18px] leading-none">
            {title}
          </h3>

          <p className="mt-1 lg:text-[14px] italic opacity-95">
            {subtitle}
          </p>
        </div>
      </div>
    </article>
  );
}