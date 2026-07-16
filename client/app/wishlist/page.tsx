"use client";

import { Container, PageShell, Section } from "@/components/layout/page";
// import ProductCard from "@/components/products/ProductCard";
import ProductCard from "@/components/shop/ProductCard";
import Pagination from "@/components/shop/Pagination";
import WishlistBanner from "@/components/wishlist/wishlistBanner";
import WishlistSidebar from "@/components/wishlist/WishlistSidebar";
import { products as allProducts } from "@/data/shop";
import { useState } from "react";
import { Product } from "@/types/shop";
import { relatedProducts } from "instantsearch.js/es/widgets";
import WishlistCTA from "@/components/wishlist/WishlistCTA";
const PAGE_SIZE = 6;

const categories = [
  { label: "All Items", count: 24 },
  { label: "Wedding Suits", count: 10 },
  { label: "Tuxedos", count: 7 },
  { label: "Shirts", count: 3 },
  { label: "Accessories", count: 4 },
];

const WishlistPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(allProducts.length / PAGE_SIZE));
  const handleToggleFavorite = (product: Product) => {
    console.log("toggled favorite:", product.id);
  };

  const handleQuickAdd = (product: Product) => {
    console.log("quick added:", product.id);
  };
  return (
    <main className="bg-[#F9F9F9] py-10">
      <PageShell>
          <div className="flex flex-col lg:flex-row">
            {/* Left Sidebar */}
            <aside className="w-full shrink-0 lg:w-[280px]">
              <WishlistSidebar totalItems={24} categories={categories} />
            </aside>

            {/* Right Content */}
            <div className="flex-1">
              {/* Banner */}
              <WishlistBanner />

              {/* Header */}
              <div className="mt-8 px-10 ">
                <h2 className="font-roboto text-2xl font-semibold text-[#1C1811]">
                  24 Items
                </h2>
              </div>

              {/* Product Grid */}
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 px-10">
                {allProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickAdd={handleQuickAdd}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>

              {/* Load More */}
              <div className="mt-10 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            </div>
          </div>

          {/* Recently Viewed */}
          {relatedProducts.length > 0 && (
              <Container className="py-14">
                <h2 className="mb-6 text-lg font-semibold uppercase tracking-wide text-black">
                  Recently Viewed
                </h2>
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
                  {allProducts.slice(0, 5).map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickAdd={handleQuickAdd}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>
              </Container>
          )}

          {/* CTA */}
          <WishlistCTA />
      </PageShell>
    </main>
  );
};

export default WishlistPage;
