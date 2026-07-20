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
import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import { relatedProducts } from "instantsearch.js/es/widgets";
import WishlistCTA from "@/components/wishlist/WishlistCTA";
import { SlidersHorizontal, X } from "lucide-react";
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
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { items: wishlistItems } = useWishlist();
  const totalPages = Math.max(1, Math.ceil(wishlistItems.length / PAGE_SIZE));
  const pagedItems = wishlistItems.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const handleToggleFavorite = (product: Product) => {
    // handled by the ProductCard via the wishlist context
  };

  const handleQuickAdd = (product: Product) => {
    // wire to cart when built
  };
  return (
    <main className="bg-[#F9F9F9] py-10">
      <PageShell>
        <WishlistBanner />
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 rounded-md border border-neutral-300 bg-white px-4 py-2 text-sm font-medium"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Wishlist
          </button>

          <span className="text-sm font-medium text-neutral-600">
            {wishlistItems.length} Items
          </span>
        </div>
        {isSidebarOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setIsSidebarOpen(false)}
            />

            {/* Drawer */}
            <div className="fixed left-0 top-0 z-50 h-full w-[85%] max-w-sm overflow-y-auto bg-white shadow-xl">
              <div className="sticky top-0 flex items-center justify-between border-b bg-white p-5">
                <h2 className="text-lg font-semibold">My Wishlist</h2>

                <button onClick={() => setIsSidebarOpen(false)}>
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-5">
                <WishlistSidebar totalItems={24} categories={categories} />
              </div>
            </div>
          </>
        )}
        <div className="flex flex-col lg:flex-row">
          {/* Left Sidebar */}
          <aside className="hidden shrink-0 lg:block lg:w-[280px]">
            <WishlistSidebar totalItems={24} categories={categories} />
          </aside>

          {/* Right Content */}
          <div className="flex-1">
            {/* Banner */}
            {/* Header */}
            {/* <div className="mt-8 px-10 "> */}
            <div className="mt-6 px-4 sm:px-6 lg:px-10">
              <h2 className="font-roboto text-2xl font-semibold text-[#1C1811]">
                {wishlistItems.length}{" "}
                {wishlistItems.length === 1 ? "Item" : "Items"}
              </h2>
            </div>

            {wishlistItems.length === 0 ? (
              /* Empty state */
              <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
                <p className="text-lg font-semibold text-neutral-800">
                  Your wishlist is empty
                </p>
                <p className="mt-2 max-w-sm text-sm text-neutral-500">
                  Tap the heart on any product to save it here for later.
                </p>
                <Link
                  href="/shop"
                  className="mt-6 rounded-md bg-[#7C6B29] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
                >
                  Browse Products
                </Link>
              </div>
            ) : (
              <>
                {/* Product Grid */}
                <div className="mt-6 grid grid-cols-2 gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8 xl:grid-cols-4 xl:px-10">
                  {pagedItems.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickAdd={handleQuickAdd}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  ))}
                </div>

                {/* Load More */}
                {totalPages > 1 && (
                  <div className="mt-10 flex justify-center">
                    <Pagination
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={setCurrentPage}
                    />
                  </div>
                )}
              </>
            )}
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
