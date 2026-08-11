"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { User, Heart, ShoppingBag, LogOut, Package, Ruler } from "lucide-react";

export default function AccountPage() {
  const { user, isAuthenticated, hydrated, logout } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const { count: cartCount } = useCart();
  const router = useRouter();

  // Redirect guests to sign-in — but only once the session has hydrated.
  useEffect(() => {
    if (hydrated && !isAuthenticated) router.replace("/sign-in");
  }, [hydrated, isAuthenticated, router]);

  // Show a neutral loading state until auth is known (prevents a flash/redirect
  // for logged-in users on first paint).
  if (!hydrated) {
    return (
      <main className="container-site py-20 text-center">
        <p className="text-neutral-500">Loading…</p>
      </main>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <main className="container-site py-20 text-center">
        <p className="text-neutral-500">Redirecting to sign in…</p>
      </main>
    );
  }

  return (
    <main className="bg-[#F9F9F9] py-10 lg:py-14">
      <div className="container-site">
        <h1 className="font-bebas text-3xl font-bold text-ink sm:text-4xl">
          My Account
        </h1>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Profile card */}
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 lg:col-span-1">
            <div
              onClick={() => router.push("/my-account/profile")}
              className="flex cursor-pointer items-center gap-4"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold">
                <User className="h-7 w-7" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">
                  {user.username}
                </p>
                <p className="truncate text-sm text-neutral-500">
                  {user.email}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                router.push("/");
              }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-md border border-neutral-300 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:border-red-300 hover:text-red-600"
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </button>
          </div>

          {/* Quick links */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
            <Link
              href="/my-account/wishlist"
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <Heart className="h-6 w-6 text-gold" />
                <span className="font-medium text-ink">My Wishlist</span>
              </div>
              <span className="rounded-full bg-gold/10 px-3 py-1 text-sm font-semibold text-gold">
                {wishlistCount}
              </span>
            </Link>

            <Link
              href="/cart"
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-6 w-6 text-gold" />
                <span className="font-medium text-ink">My Cart</span>
              </div>
              <span className="rounded-full bg-gold/10 px-3 py-1 text-sm font-semibold text-gold">
                {cartCount}
              </span>
            </Link>

            <Link
              href="/my-account/orders"
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <Package className="h-6 w-6 text-gold" />
                <span className="font-medium text-ink">Order History</span>
              </div>
              <span className="text-sm font-medium text-neutral-400">View →</span>
            </Link>

            <Link
              href="/my-account/profile"
              className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <Ruler className="h-6 w-6 text-gold" />
                <span className="font-medium text-ink">Saved Measurements</span>
              </div>
              <span className="text-sm font-medium text-neutral-400">Manage →</span>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
