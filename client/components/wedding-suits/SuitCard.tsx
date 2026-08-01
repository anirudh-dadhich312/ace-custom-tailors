import Image from "next/image";
import Link from "next/link";


export interface CollectionItem {
  id: number;
  slug: string;
  title: string;
  image: string;
  price: string;
}

interface SuitCardProps {
  item: CollectionItem;

  productBaseRoute?: string;
  buttonText?: string;

  colors?: string[];
  sizes?: string[];

  showColors?: boolean;
  showSizes?: boolean;
  showPrice?: boolean;
}

const defaultColors = [
  "#2F3640",
  "#38424A",
  "#203864",
  "#8D8D8D",
  "#B2B2B2",
  "#6BA9B5",
];

const defaultSizes = ["38", "40", "42", "44", "46"];

export default function SuitCard({
  item,
  // Product detail lives at /shop/[slug]; these products are seeded in Strapi
  // so the shop detail page resolves them by slug.
  productBaseRoute = "/shop",
  buttonText = "View Details",
  colors = defaultColors,
  sizes = defaultSizes,
  showColors = true,
  showSizes = true,
  showPrice = true,
}: SuitCardProps) {
  return (
    <article className="overflow-hidden rounded-[4px] border border-[#E3E3E3] bg-white">
      {/* Image */}
      <div className="relative h-[210px]  bg-[#F8F8F8]">
        <Image
          src={item.image}
          alt={item.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="px-3 pb-4 pt-3">
        <h3 className="text-center font-roboto text-[16px] font-semibold text-[#171717]">
          {item.title}
        </h3>

        {showPrice && (
          <p className="mt-2 text-center text-[18px] font-semibold text-[#8F7B2F]">
            ${item.price}
          </p>
        )}

        {showColors && (
          <div className="mt-4 flex justify-center gap-2">
            {colors.map((color) => (
              <span
                key={color}
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}

        {showSizes && (
          <div className="mt-4 flex justify-center gap-2">
            {sizes.map((size) => (
              <span
                key={size}
                className="flex h-[18px] w-[28px] items-center justify-center border border-[#DDD] text-[10px]"
              >
                {size}
              </span>
            ))}
          </div>
        )}

        <Link
          href={`${productBaseRoute}/${item.slug}`}
          className="mt-5 flex h-[32px] items-center justify-center rounded border border-[#8F7B2F] text-[12px] font-semibold text-[#8F7B2F] transition hover:bg-[#8F7B2F] hover:text-white"
        >
          {buttonText}
        </Link>
      </div>
    </article>
  );
}