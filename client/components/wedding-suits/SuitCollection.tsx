import SuitCard from "./SuitCard";
import SuitTabs from "./SuitTabs";

import {
  CollectionItem,
  CollectionTab,
} from "@/types/collection";

interface SuitCollectionProps {
  heading?: string;
  title: string;
  total: number;
  suits: CollectionItem[];

  tabs?: CollectionTab[];

  activeTab?: string;
  onTabChange?: (slug: string) => void;

  productBaseRoute?: string;
  buttonText?: string;
}

export default function SuitCollection({
  heading = "BROWSE BY CATEGORY",
  title,
  suits,
  tabs,
  activeTab,
  onTabChange,
  // Product detail lives at /shop/[slug] (products are seeded in Strapi).
  productBaseRoute = "/shop",
  buttonText = "View Details",
}: SuitCollectionProps) {
  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4">
        <div className="text-center">
          <h2 className="font-bebas text-[30px] lg:text-[48px] text-[#171717]">
            {heading}
          </h2>

          <div className="mx-auto mt-3 h-[2px] w-[150px] bg-[#8F7B2F]" />
        </div>

        {tabs && activeTab && onTabChange && (
          <div className="mt-10">
            <SuitTabs
              tabs={tabs}
              activeTab={activeTab}
              onTabChange={onTabChange}
            />
          </div>
        )}

        <p className="mt-10 font-roboto text-[15px] text-[#555]">
          Showing {suits.length} {suits.length === 1 ? title.replace(/s$/, "") : title}
        </p>

        {suits.length === 0 ? (
          <div className="mt-8 rounded-lg border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-14 text-center">
            <p className="text-lg font-semibold text-neutral-800">
              No {title.toLowerCase()} match these filters
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              Try a different wedding type, suit type, or colour.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {suits.map((item) => (
              <SuitCard
                key={item.id}
                item={item}
                productBaseRoute={productBaseRoute}
                buttonText={buttonText}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}