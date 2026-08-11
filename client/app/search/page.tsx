"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Section } from "@/components/layout/page";
import ProductCard from "@/components/shop/ProductCard";
import SearchBar from "@/components/shop/SearchBar";
import { searchProducts, type ShopProduct } from "@/lib/strapi";
import type { Product } from "@/types/shop";
import { useRouter } from "next/navigation";

function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get("q") ?? "";

  const [query, setQuery] = useState(q);
  const [results, setResults] = useState<ShopProduct[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch whenever the URL query changes.
  useEffect(() => {
    setQuery(q);
    if (!q.trim()) {
      setResults([]);
      return;
    }
    let active = true;
    setLoading(true);
    searchProducts(q)
      .then((r) => {
        if (active) setResults(r);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [q]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <Section className="pb-12 pt-6 lg:pb-16">
      <div className="container-site">
        <form onSubmit={submit} className="mb-8">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search suits, tuxedos, blazers…"
          />
        </form>

        {q.trim() && (
          <p className="mb-6 text-sm text-neutral-500">
            {loading
              ? "Searching…"
              : `${results.length} result${results.length === 1 ? "" : "s"} for "${q}"`}
          </p>
        )}

        {!loading && q.trim() && results.length === 0 && (
          <div className="rounded-lg border border-dashed border-neutral-200 bg-neutral-50 py-16 text-center">
            <p className="text-neutral-500">
              No products found for &ldquo;{q}&rdquo;. Try a different search.
            </p>
          </div>
        )}

        {results.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {results.map((p) => (
              <ProductCard key={p.id} product={p as unknown as Product} />
            ))}
          </div>
        )}

        {!q.trim() && (
          <div className="py-16 text-center text-neutral-400">
            Type above to search our collection.
          </div>
        )}
      </div>
    </Section>
  );
}

export default function SearchPage() {
  return (
    <>
      {/* H1 lives outside Suspense so it is in the server-rendered HTML (SEO). */}
      <Section className="pt-12 lg:pt-16">
        <div className="container-site">
          <h1 className="font-bebas text-4xl text-black lg:text-5xl">Search</h1>
        </div>
      </Section>
      <Suspense
        fallback={
          <Section className="py-16">
            <div className="container-site text-center text-neutral-400">
              Loading search…
            </div>
          </Section>
        }
      >
        <SearchResults />
      </Suspense>
    </>
  );
}
