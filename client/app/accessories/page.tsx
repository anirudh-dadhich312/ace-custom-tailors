"use client";

import React, { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import AccessoriesHero from "@/components/accessories/AccessoriesHero";


import Pagination from "@/components/shop/Pagination";
import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "@/components/shop/ProductFilters";
import SearchBar from "@/components/shop/SearchBar";

import { categories as accessoryCategories, products as staticProducts } from "@/data/accessories";
import { getShopProducts } from "@/lib/strapi";
import { FilterState, Product } from "@/types/shop";

// getShopProducts() queries the shared Strapi "products" collection with no
// accessory/suit distinction — filter its result down to accessory categories
// so live suit data can never leak into this listing.
const ACCESSORY_CATEGORY_LABELS = new Set(
  accessoryCategories.filter((c) => c.id !== "all").map((c) => c.label),
);





// const TRUST_BADGES = [
//   {
//     title: "FREE SHIPPING",
//     body: "Free shipping on all US order or order above $200.",
//     icon: "/images/custom-made/icons/Shopicon.svg",
//   },
//   {
//     title: "30 DAYS RETURN",
//     body: "Simply return it within 30 days for an exchange.",
//     icon: "/images/custom-made/icons/Group 1590.svg",
//   },
//   {
//     title: "100% PAYMENT SECURE",
//     body: "We ensure secure payment with PEV",
//     icon: "/images/custom-made/icons/Group 1596.svg",
//   },
//   {
//     title: "24/7 CUSTOMER SUPPORT",
//     body: "Always here to answer your questions.",
//     icon: "/images/custom-made/icons/Group.svg",
//   },
// ] as const;


const MIN_PRICE = 29;
const MAX_PRICE = 1000;
const PAGE_SIZE = 12;

export default function AccessoriesPage() {
  const [allProducts, setAllProducts] =
    useState<Product[]>(staticProducts);

  useEffect(() => {
    let active = true;

    getShopProducts().then((live) => {
      const liveAccessories = live.filter((p) =>
        ACCESSORY_CATEGORY_LABELS.has(p.category),
      );
      if (active && liveAccessories.length) {
        setAllProducts(liveAccessories as Product[]);
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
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
        filters.category === "all" ||
        product.category === filters.category;

      const matchesSize =
        filters.sizes.length === 0 ||
        (product.sizes ?? []).some((size) =>
          filters.sizes.includes(size)
        );

      const matchesColor =
        filters.colors.length === 0 ||
        (product.colors ?? []).some((color) =>
          filters.colors.includes(color)
        );

      const matchesPattern =
        filters.patterns.length === 0 ||
        (product.pattern
          ? filters.patterns.includes(product.pattern)
          : false);

      return (
        matchesSearch &&
        matchesPrice &&
        matchesCategory &&
        matchesSize &&
        matchesColor &&
        matchesPattern
      );
    });
  }, [allProducts, search, filters]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE)
  );

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const handleFilterChange = (next: FilterState) => {
    setFilters(next);
    setCurrentPage(1);
  };

  return (
    <main>
      <AccessoriesHero
        backgroundImage="/images/accessories/hero.png"
        eyebrow="PREMIUM ACCESSORIES"
        title="COMPLETE EVERY OUTFIT WITH PREMIUM ACCESSORIES"
        description="Discover handcrafted accessories designed to complement every custom suit, tuxedo, and formal outfit. From silk ties to luxury leather belts, find the perfect finishing touch."
        buttonText="Shop Accessories"
        buttonHref="/accessories"
      />

      <section className="container-site mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <div className="mt-10">
          {/* Mobile Filters */}
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-neutral-300 px-4 py-2 text-sm"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>

            <span className="text-sm text-neutral-500">
              {filteredProducts.length} Products
            </span>
          </div>

          {/* Mobile Drawer */}
          {isFilterOpen && (
            <>
              <div
                className="fixed inset-0 z-40 bg-black/40"
                onClick={() => setIsFilterOpen(false)}
              />

              <div className="fixed left-0 top-0 z-50 h-full w-[90%] max-w-sm overflow-y-auto bg-white shadow-xl">
                <div className="sticky top-0 flex items-center justify-between border-b bg-white p-4">
                  <h2 className="text-lg font-semibold">
                    Filters
                  </h2>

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
                    allLabel="All Accessories"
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

          {/* Desktop */}
          <div className="flex flex-col gap-8 lg:flex-row">
            <aside className="hidden w-[300px] shrink-0 lg:block">
              <ProductFilters
                filters={filters}
                onChange={handleFilterChange}
                products={allProducts}
                minPrice={MIN_PRICE}
                maxPrice={MAX_PRICE}
                allLabel="All Accessories"
              />
            </aside>

            <div className="flex-1">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                {paginatedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    baseRoute="/accessories"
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

   {/* <section className="py-10">
                          <Container>
                            <div className="rounded-[4px] bg-[#24211E] px-4 py-8 lg:px-0">
                              <div className="grid grid-cols-2 lg:grid-cols-4">
                                {TRUST_BADGES.map((badge, index) => (
                                  <div
                                    key={badge.title}
                                    className={`relative flex flex-col items-center px-6 text-center lg:px-10 ${
                                      index !== TRUST_BADGES.length - 1
                                        ? "lg:after:absolute lg:after:right-0 lg:after:top-1/2 lg:after:h-[110px] lg:after:-translate-y-1/2 lg:after:border-r lg:after:border-dashed lg:after:border-[#B6A772]"
                                        : ""
                                    }`}
                                  >
                                    <Image
                                      src={badge.icon}
                                      alt={badge.title}
                                      width={42}
                                      height={42}
                                      className="mb-5 h-[42px] w-[42px]"
                                    />
                
                                    <h3 className="font-roboto text-[16px] font-semibold uppercase leading-none text-white">
                                      {badge.title}
                                    </h3>
                
                                    <p className="mt-3 max-w-[180px] font-roboto text-[14px] leading-[22px] text-[#D4D4D4]">
                                      {badge.body}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </Container>
                        </section> */}

                
     
    </main>
  );
}