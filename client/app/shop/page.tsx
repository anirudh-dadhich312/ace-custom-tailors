"use client";
import FaqAccordion from "@/components/common/FaqAccordion";
import { Section } from "@/components/layout/page";
import Pagination from "@/components/shop/Pagination";
import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "@/components/shop/ProductFilters";
import SearchBar from "@/components/shop/SearchBar";
import { products as staticProducts } from "@/data/shop";
import { shopFaqs } from "@/data/page-faqs";
import SchemaMarkup from "@/components/seo/SchemaMarkup";
import { getShopProducts } from "@/lib/strapi";
import { FilterState, Product } from "@/types/shop";
import { SlidersHorizontal, X } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";

const MIN_PRICE = 29;
const MAX_PRICE = 1000;
const PAGE_SIZE = 12;

// Colours in the catalog are stored as hex values, but deep-links (e.g. from the
// wedding page) arrive as human names like "Navy". This maps a name → the hex(es)
// it could be, so a `?color=Navy` link can select the matching swatch. Kept in
// sync with ProductFilters' HEX_LABELS (the inverse direction). The catalog's
// actual palette is listed first for each name; older/alternate hexes follow so
// static fallback data still resolves.
const COLOR_NAME_TO_HEX: Record<string, string[]> = {
  black: ["#111111", "#1a1a1a", "#050507"],
  navy: ["#1f2a44", "#0f172a", "#1a237e"],
  blue: ["#1f2a44", "#17148d"],
  "royal blue": ["#1f2a44", "#17148d"],
  brown: ["#8a5a2b", "#3a2f2a", "#764634"],
  tan: ["#8a5a2b"],
  camel: ["#8a5a2b"],
  grey: ["#6b7280", "#9798a3"],
  gray: ["#6b7280", "#9798a3"],
  charcoal: ["#6b7280"],
  maroon: ["#5a2e2e"],
  burgundy: ["#5a2e2e", "#5c2a34"],
  wine: ["#5a2e2e", "#5c2a34"],
  beige: ["#f5f2ea", "#f0d9b0"],
  cream: ["#f5f2ea"],
  ivory: ["#f5f2ea"],
  olive: ["#3f5a3a", "#5c7530"],
  green: ["#3f5a3a", "#5c7530"],
};

// Broad category GROUPS used by the homepage "Shop by Category" tiles. A single
// tile like "Shirts" must match every shirt product-type (business-shirts,
// oxford-shirts, …), and "Suits" every suit type. Each group is matched against
// a product's `category` (its productType) by substring tokens, case-insensitive.
// A ?category= value that isn't a group falls back to an exact productType match.
const CATEGORY_GROUPS: Record<string, string[]> = {
  Suits: ["suit"],
  Shirts: ["shirt"],
  Skirts: ["skirt"],
  Pants: ["pant", "trouser"],
  Tuxedos: ["tuxedo"],
  Dresses: ["dress", "gown"],
  Blazers: ["blazer"],
  Shoes: ["shoe", "loafer", "oxford", "derby"],
  Watches: ["watch"],
};

// True when a product's category satisfies the selected filter value — handling
// "all", an exact productType, and a broad group (matched by tokens).
function categoryMatches(
  productCategory: string | undefined,
  filterValue: string,
): boolean {
  if (filterValue === "all") return true;
  const pc = (productCategory ?? "").toLowerCase();
  if (pc === filterValue.toLowerCase()) return true;
  const tokens = CATEGORY_GROUPS[filterValue];
  if (tokens) return tokens.some((t) => pc.includes(t));
  return false;
}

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

  // Deep-link filters from the URL (e.g. the wedding page links here with
  // ?category=Wedding+Suit&color=Navy&q=tuxedo). Parse the raw params once on
  // mount; the actual colour/category resolution happens in the effect below
  // once products are available.
  const [urlParams, setUrlParams] = useState<{
    category?: string;
    color?: string;
  } | null>(null);
  const urlFiltersResolved = React.useRef(false);
  const userTouchedFilters = React.useRef(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (!params.toString()) {
      urlFiltersResolved.current = true;
      return;
    }
    const q = params.get("q");
    if (q) setSearch(q);
    setUrlParams({
      category: params.get("category") ?? undefined,
      color: params.get("color") ?? undefined,
    });
  }, []);

  // Resolve the parsed params into concrete filters. Colours arrive as names
  // ("Navy") but the catalog stores hex, and category labels vary — so we match
  // against the live product set. This RE-RUNS as products load (static fallback
  // → live catalog) and only marks itself done once it has matched or the live
  // catalog has arrived, so a link isn't silently dropped against the fallback.
  // Skips entirely if the user has already touched the filters manually.
  useEffect(() => {
    if (urlFiltersResolved.current || userTouchedFilters.current) return;
    if (!urlParams) return;

    const catParam = urlParams.category;
    const colorParam = urlParams.color;

    // Build lowercase colour index from the current product set.
    const available = new Set<string>();
    allProducts.forEach((p) =>
      (p.colors ?? []).forEach((c) => available.add(c.toLowerCase())),
    );

    let matchedCategory: string | undefined;
    if (catParam) {
      // A known GROUP (e.g. "Shirts") is kept as-is — categoryMatches() expands
      // it to all matching product-types. Otherwise resolve to the exact
      // productType label a product actually uses (case-insensitive).
      const groupKey = Object.keys(CATEGORY_GROUPS).find(
        (g) => g.toLowerCase() === catParam.toLowerCase(),
      );
      if (groupKey) {
        // Only apply the group if the catalog actually has a product in it,
        // so a link never selects an empty group.
        const hasAny = allProducts.some((p) =>
          categoryMatches(p.category, groupKey),
        );
        if (hasAny) matchedCategory = groupKey;
      } else {
        const m = allProducts.find(
          (p) => p.category?.toLowerCase() === catParam.toLowerCase(),
        );
        matchedCategory = m?.category;
      }
    }

    let matchedColors: string[] = [];
    if (colorParam) {
      const wanted = COLOR_NAME_TO_HEX[colorParam.toLowerCase()] ?? [];
      const hexes = wanted.filter((h) => available.has(h));
      if (hexes.length) {
        matchedColors = Array.from(
          new Set(
            allProducts
              .flatMap((p) => p.colors ?? [])
              .filter((c) => hexes.includes(c.toLowerCase())),
          ),
        );
      } else if (available.has(colorParam.toLowerCase())) {
        // Some products may store colours as names, not hex.
        const raw = allProducts
          .flatMap((p) => p.colors ?? [])
          .find((c) => c.toLowerCase() === colorParam.toLowerCase());
        if (raw) matchedColors = [raw];
      }
    }

    const wantedCat = Boolean(catParam);
    const wantedColor = Boolean(colorParam);
    const catDone = !wantedCat || Boolean(matchedCategory);
    const colorDone = !wantedColor || matchedColors.length > 0;

    if (matchedCategory || matchedColors.length) {
      setFilters((prev) => ({
        ...prev,
        ...(matchedCategory ? { category: matchedCategory } : {}),
        ...(matchedColors.length ? { colors: matchedColors } : {}),
      }));
    }

    // Consider resolution complete once everything requested is matched, OR the
    // live catalog has loaded (so we stop retrying against data that will never
    // contain the value — the empty-state then handles a genuine no-match).
    if ((catDone && colorDone) || allProducts !== staticProducts) {
      urlFiltersResolved.current = true;
    }
  }, [urlParams, allProducts]);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesPrice =
        product.salePrice >= filters.priceMin &&
        product.salePrice <= filters.priceMax;

      const matchesCategory = categoryMatches(product.category, filters.category);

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

  // Clamp so a shrinking list (filter/search/live-swap) never strands the user
  // on a now-empty page.
  const page = Math.min(currentPage, totalPages);
  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const handleFilterChange = (next: FilterState) => {
    // A manual filter change takes over from any pending URL-deep-link resolution.
    userTouchedFilters.current = true;
    urlFiltersResolved.current = true;
    setFilters(next);
    setCurrentPage(1);

    // Keep the URL's ?category in sync with the selected category chip, so the
    // address bar always reflects the current filter (and the link is
    // shareable). Uses replaceState — no navigation/reload.
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (next.category && next.category !== "all") {
        params.set("category", next.category);
      } else {
        params.delete("category");
      }
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${qs ? `?${qs}` : ""}`,
      );
    }
  };

  // Note: ProductCard already wires the heart → wishlist and + → cart via
  // context internally; no extra page-level handler is needed.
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
              {filteredProducts.length} Products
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
              {filteredProducts.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-16 text-center">
                  <h3 className="font-bebas text-3xl text-[#171717]">
                    No suits match your filters
                  </h3>
                  <p className="mx-auto mt-3 max-w-md font-roboto text-sm text-neutral-500">
                    We couldn&apos;t find a ready piece for this exact
                    combination — but as a custom tailor, we can make it. Adjust
                    your filters, or book a consultation and we&apos;ll craft it
                    to your measurements.
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        handleFilterChange({
                          category: "all",
                          priceMin: MIN_PRICE,
                          priceMax: MAX_PRICE,
                          sizes: [],
                          colors: [],
                          patterns: [],
                        });
                      }}
                      className="rounded-lg border border-neutral-300 px-6 py-3 text-sm font-medium text-neutral-700 transition-colors hover:border-[#7C6B29] hover:text-[#7C6B29]"
                    >
                      Clear all filters
                    </button>
                    <a
                      href="/book-appointment"
                      className="rounded-lg bg-[#7C6B29] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#6a5c23]"
                    >
                      Book a Consultation
                    </a>
                  </div>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {paginatedProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      <FaqAccordion faqs={shopFaqs}/>
      <SchemaMarkup type="faq" faqs={shopFaqs} />
    </main>
  );
};

export default ShopPage;
