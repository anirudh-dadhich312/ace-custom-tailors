"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageShell } from "@/components/layout/page";
import AccountSidebar from "@/components/my-account/AccountSidebar";
import ProductCard from "@/components/shop/ProductCard";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { SlidersHorizontal, X, Heart } from "lucide-react";

// Wishlist inside the account area — keeps the account sidebar/UI (unlike the
// standalone /wishlist page), so the user never leaves "My Account".
export default function AccountWishlistPage() {
  const { items } = useWishlist();
  const { isAuthenticated, hydrated } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Auth guard, matching the sibling account pages (profile/orders/change-
  // password): redirect guests to sign-in once the session has hydrated.
  useEffect(() => {
    if (hydrated && !isAuthenticated) router.replace("/sign-in");
  }, [hydrated, isAuthenticated, router]);

  if (!hydrated) {
    return (
      <main className="container-site py-20 text-center">
        <p className="text-neutral-500">Loading…</p>
      </main>
    );
  }
  if (!isAuthenticated) {
    return (
      <main className="container-site py-20 text-center">
        <p className="text-neutral-500">Redirecting to sign in…</p>
      </main>
    );
  }

  return (
    <main className="bg-[#F8F8F8] py-10">
      <PageShell>
        {/* Mobile: open account sidebar */}
        <div className="mb-6 flex items-center justify-between lg:hidden">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="flex items-center gap-2 rounded-md border bg-white px-4 py-2"
          >
            <SlidersHorizontal className="h-4 w-4" />
            My Account
          </button>
        </div>

        {isSidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-black/40"
              onClick={() => setIsSidebarOpen(false)}
            />
            <div className="fixed left-0 top-0 z-50 h-full w-[300px] bg-white shadow-xl">
              <div className="flex items-center justify-between border-b p-5">
                <h2 className="text-lg font-semibold">My Account</h2>
                <button onClick={() => setIsSidebarOpen(false)}>
                  <X />
                </button>
              </div>
              <div className="p-5">
                <AccountSidebar />
              </div>
            </div>
          </>
        )}

        <div className="mt-2 flex flex-col gap-6 lg:flex-row">
          <aside className="hidden w-[250px] shrink-0 lg:block">
            <AccountSidebar />
          </aside>

          <div className="flex-1">
            <div className="border border-[#E6E6E6] bg-white p-6">
              <div className="flex items-center justify-between">
                <h1 className="font-roboto text-[24px] font-medium text-[#1E1E1E]">
                  My Wishlist
                </h1>
                {items.length > 0 && (
                  <span className="text-sm text-neutral-500">
                    {items.length} item{items.length === 1 ? "" : "s"}
                  </span>
                )}
              </div>

              {items.length === 0 ? (
                <div className="mt-8 flex flex-col items-center rounded-lg border border-dashed border-neutral-300 bg-[#FAFAFA] px-6 py-14 text-center">
                  <Heart className="h-8 w-8 text-neutral-300" />
                  <p className="mt-3 text-lg font-semibold text-neutral-800">
                    Your wishlist is empty
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-neutral-500">
                    Save items you love and find them here.
                  </p>
                  <Link
                    href="/shop"
                    className="mt-6 rounded-md bg-[#7C6B29] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#665824]"
                  >
                    Browse the Shop
                  </Link>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {items.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </PageShell>
    </main>
  );
}
