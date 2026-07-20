"use client";
import FaqAccordion from "@/components/common/FaqAccordion";
import { Section } from "@/components/layout/page";
import Pagination from "@/components/shop/Pagination";
import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "@/components/shop/ProductFilters";
import SearchBar from "@/components/shop/SearchBar";
import { products as staticProducts } from "@/data/shop";
import { getShopProducts } from "@/lib/strapi";
import { FilterState, Product } from "@/types/shop";
import { SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

const MIN_PRICE = 29;
const MAX_PRICE = 1000;
const PAGE_SIZE = 12;

const ShopPage = () => {
  // Live products from Strapi; fall back to the bundled static list so the page
  // always renders (empty API, offline backend, etc.).
  const [allProducts, setAllProducts] = useState<Product[]>(staticProducts);
  useEffect(() => {
    let active = true;
    getShopProducts().then((live) => {
      if (active && live.length) setAllProducts(live as Product[]);
    });
    return () => {
      active = false;
    };
  }, []);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  // const [openFilters, setOpenFilters] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    priceMin: MIN_PRICE,
    priceMax: MAX_PRICE,
    sizes: [],
    colors: [],
    patterns: [],
  });

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesPrice =
        product.salePrice >= filters.priceMin &&
        product.salePrice <= filters.priceMax;

      const matchesCategory =
        filters.category === "all" || product.category === filters.category;

      // Size / colour / pattern: a product matches if it has ANY of the
      // selected values (empty selection = no constraint).
      const matchesSize =
        filters.sizes.length === 0 ||
        (product.sizes ?? []).some((s) => filters.sizes.includes(s));

      const matchesColor =
        filters.colors.length === 0 ||
        (product.colors ?? []).some((c) => filters.colors.includes(c));

      const matchesPattern =
        filters.patterns.length === 0 ||
        (product.pattern ? filters.patterns.includes(product.pattern) : false);

      return (
        matchesSearch &&
        matchesPrice &&
        matchesCategory &&
        matchesSize &&
        matchesColor &&
        matchesPattern
      );
    });
  }, [search, filters, allProducts]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const handleFilterChange = (next: FilterState) => {
    setFilters(next);
    setCurrentPage(1);
  };

  const handleToggleFavorite = (product: Product) => {
    // wire up to persistence layer / API as needed
    console.log("toggled favorite:", product.id);
  };

  const handleQuickAdd = (product: Product) => {
    // wire up to cart state / API as needed
    console.log("quick added:", product.id);
  };
  return (
    // hero section
    <main className="">
      <Section
        className="relative h-[400px] overflow-hidden sm:h-[420px] lg:h-[620px]"
        aria-label="Shop Hero"
      >
        {/* Background */}
        <Image
          src="/images/shop/shopBanner.png"
          alt="Shop Banner"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />

        <div className="absolute inset-0 bg-black/10" />

        {/* Content */}
        <div className="container-site relative z-10 flex h-full items-center justify-center">
          {/* Decorative Frame */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="relative h-[460px] w-[680px]">
              {/* TOP LEFT */}
              <div className="absolute left-0 top-0 h-[90px] w-px bg-white/90" />
              <div className="absolute left-0 top-0 h-px w-[180px] bg-white/90" />

              {/* TOP RIGHT */}
              <div className="absolute right-0 top-0 h-[90px] w-px bg-white/90" />
              <div className="absolute right-0 top-0 h-px w-[180px] bg-white/90" />

              {/* BOTTOM LEFT */}
              <div className="absolute bottom-0 left-0 h-[90px] w-px bg-white/90" />
              <div className="absolute bottom-0 left-0 h-px w-[180px] bg-white/90" />

              {/* BOTTOM RIGHT */}
              <div className="absolute bottom-0 right-0 h-[90px] w-px bg-white/90" />
              <div className="absolute bottom-0 right-0 h-px w-[180px] bg-white/90" />

              {/* Corner Dots */}
              <span className="absolute -right-[3px] top-[90px] h-[6px] w-[6px] rounded-full bg-white" />
              <span className="absolute -left-[3px] bottom-[90px] h-[6px] w-[6px] rounded-full bg-white" />
              <span className="absolute -right-[3px] bottom-[90px] h-[6px] w-[6px] rounded-full bg-white" />
              <span className="absolute -left-[3px] top-[90px] h-[6px] w-[6px] rounded-full bg-white" />
            </div>
          </div>

          {/* Text */}
          <div className="relative z-20 flex max-w-[520px] flex-col items-center text-center text-white">
            <h1 className="font-bebas sm:text-[82px] text-5xl  leading-[0.9]">
              GET UP TO
              <br />
              <span className="text-[#2F170E]">50%</span> OFF
            </h1>

            <h2 className="mt-7 font-bebas sm:text-4xl text-3xl uppercase tracking-tight">
              ON YOUR FIRST <span className="text-[#2F170E]">SALE</span>
            </h2>

            {/* Divider */}
            <div className="mt-7 flex w-[190px] items-center">
              <div className="h-[2px] flex-1 bg-white" />
              <div className="mx-3 h-3 w-3 rotate-45 bg-white" />
              <div className="h-[2px] flex-1 bg-white" />
            </div>

            <p className="mt-8 font-roboto text-[18px] uppercase tracking-wide">
              Luxury Suits For Every Occasion
            </p>
          </div>
        </div>
      </Section>
      <section className="mx-auto container-site px-4 py-12 sm:px-6 lg:px-8">
        <SearchBar value={search} onChange={setSearch} />

        <div className="mt-10">
          {/* Mobile Filter Button */}
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <span className="text-sm text-neutral-500">
              {paginatedProducts.length} Products
            </span>
          </div>

          {/* Mobile Drawer */}
          {isFilterOpen && (
            <>
              {/* Overlay */}
              <div
                className="fixed inset-0 z-40 bg-black/40"
                onClick={() => setIsFilterOpen(false)}
              />

              {/* Drawer */}
              <div className="fixed left-0 top-0 z-50 h-full w-[90%] max-w-sm overflow-y-auto bg-white shadow-xl">
                <div className="sticky top-0 flex items-center justify-between border-b bg-white p-4">
                  <h2 className="text-lg font-semibold">Filters</h2>

                  <button onClick={() => setIsFilterOpen(false)}>
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-5">
                  <ProductFilters
                    filters={filters}
                    onChange={handleFilterChange}
                    products={allProducts}
                    minPrice={MIN_PRICE}
                    maxPrice={MAX_PRICE}
                  />
                </div>

                <div className="sticky bottom-0 border-t bg-white p-4">
                  <button
                    onClick={() => setIsFilterOpen(false)}
                    className="w-full rounded-lg bg-[#7C6B29] py-3 text-white"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Desktop Layout */}
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Desktop Sidebar */}
            <aside className="hidden w-[300px] shrink-0 lg:block">
              <ProductFilters
                filters={filters}
                onChange={handleFilterChange}
                products={allProducts}
                minPrice={MIN_PRICE}
                maxPrice={MAX_PRICE}
              />
            </aside>

            {/* Products */}
            <div className="flex-1">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickAdd={handleQuickAdd}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </section>
      <FaqAccordion/>
    </main>
  );
};

export default ShopPage;
