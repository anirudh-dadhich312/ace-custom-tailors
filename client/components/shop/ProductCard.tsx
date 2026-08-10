"use client";

import Image from "next/image";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/types/shop";
import { useRouter } from "next/navigation";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  onQuickAdd?: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  baseRoute?: string;
}

export default function ProductCard({
  product,
  onQuickAdd,
  onToggleFavorite,
  baseRoute = "/shop",
}: ProductCardProps) {
  const router = useRouter();
  const { isInWishlist, toggle } = useWishlist();
  const { add: addToCart } = useCart();

  const isFavorite = isInWishlist(product.id);

  const handleFavorite = () => {
    toggle(product);
    onToggleFavorite?.(product);
  };

  const handleQuickAdd = () => {
    // Quick-add from the grid: store a CLEAN cart product — strip the
    // sizes/colors/pattern filter arrays that would otherwise bloat the cart —
    // and default to a complete variant so the line is real rather than
    // unconfigured. Colour/fabric is chosen on the detail page (the grid's
    // `colors` are hex swatches, not customer-facing names), but size and fit
    // are defaulted here to match the detail page's initial selection ("Modern
    // Fit") — previously fit was left blank, so quick-added lines had no fit.
    const cartProduct: Product = {
      id: product.id,
      slug: product.slug,
      category: product.category,
      name: product.name,
      image: product.image,
      originalPrice: product.originalPrice,
      salePrice: product.salePrice,
    };
    addToCart(cartProduct, {
      size: product.sizes?.[0],
      fit: "Modern Fit",
    });
    onQuickAdd?.(product);
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-neutral-100">
        <Image
          src={product.image || "/images/no_image.jpg"}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          type="button"
          aria-label="Toggle favorite"
          onClick={handleFavorite}
          className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm transition-colors hover:bg-white"
        >
          <Heart
            className={`h-4 w-4 ${
              isFavorite
                ? "fill-[#7C6B29] text-[#7C6B29]"
                : "text-neutral-600"
            }`}
          />
        </button>

        {/* Add to cart */}
        <button
          type="button"
          aria-label="Add to cart"
          title="Add to cart"
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#7C6B29] text-white shadow-sm transition-transform hover:scale-105"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col">
        <div className="p-4">
          <p className="text-xs font-normal uppercase tracking-wide text-black">
            {product.category}
          </p>

          <h3 className="mt-1 text-sm font-semibold text-black">
            {product.name}
          </h3>

          <div className="mt-2 flex items-center gap-2">
            {product.originalPrice != null &&
              product.originalPrice !== product.salePrice && (
                <span className="text-sm text-red-400 line-through">
                  ${Number(product.originalPrice).toFixed(2)}
                </span>
              )}

            {product.salePrice != null && (
              <span className="text-sm font-semibold text-gold">
                ${Number(product.salePrice).toFixed(2)}
              </span>
            )}
          </div>
        </div>

        {/* Fixed bottom button */}
        <button
          type="button"
          onClick={() => {
            router.push(`${baseRoute}/${product.slug}`);
          }}
          className="mt-auto w-full rounded-t-none bg-[#7C6B29] py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#665824]"
        >
          View Details
        </button>
      </div>
    </div>
  );
}