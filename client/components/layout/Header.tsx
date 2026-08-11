"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MAIN_NAV, NavItem } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";
import {
  UserIcon,
  HeartIcon,
  CartIcon,
  MenuIcon,
  ChevronDownIcon,
  SearchIcon,
} from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { MapPin, Phone, LogIn } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { count: wishlistCount } = useWishlist();
  const { count: cartCount } = useCart();
  const { isAuthenticated, user } = useAuth();

  const router = useRouter();
  const pathname = usePathname();

  const isActive = (item: NavItem) => {
    if (item.children?.length) {
      return item.children.some(
        (child) =>
          pathname === child.href ||
          pathname.startsWith(child.href + "/"),
      );
    }

    if (!item.href) return false;

    if (item.href === "/") return pathname === "/";

    return (
      pathname === item.href ||
      pathname.startsWith(item.href + "/")
    );
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    const q = searchQuery.trim();

    if (q) {
      router.push(`/search?q=${encodeURIComponent(q)}`);
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full bg-white transition-shadow",
          scrolled ? "shadow-md" : "shadow-sm",
        )}
      >
        {/* ================= TOP HEADER ================= */}
        <div className="hidden border-b border-gray-100 xl:block">
          <div className="mx-auto flex h-[78px] max-w-[1280px] items-center px-8">
            {/* Logo */}
            <Link
              href="/"
              className="flex w-[110px] shrink-0 items-center justify-center"
            >
              <Image
                src="/images/logo.png"
                alt="Ace Custom Tailors"
                width={100}
                height={60}
                priority
                className="h-[58px] w-auto object-contain"
              />
            </Link>

            {/* Search */}
            <div className="ml-10 flex-1 max-w-[680px] ">
              <form
                onSubmit={handleSearch}
                className="relative"
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  aria-label="Search products"
                  placeholder="What are you looking for?"
                  className="h-[38px] w-full rounded-md border border-gray-200 bg-gray-50 px-4 pr-12 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-gold focus:bg-white"
                />

                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1 top-1/2 flex h-[32px] w-[32px] -translate-y-1/2 items-center justify-center rounded-sm bg-black text-white transition-colors hover:bg-ink/80"
                >
                  <SearchIcon className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Right Actions */}
            <div className="ml-auto flex items-center gap-5">
              {/* Find Store */}
              <Link
                href="/contact"
                className="flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-gold"
              >
                <MapPin className="h-[18px] w-[18px]" />
                <span>Reach us</span>
              </Link>

              {/* Sign In */}
              {isAuthenticated ? (
                <Link
                  href="/account"
                  className="flex h-[34px] items-center gap-2 rounded-md bg-gold px-4 text-sm font-medium text-white transition-colors hover:bg-gold-dark"
                >
                  <UserIcon className="h-4 w-4" />
                  <span className="max-w-[90px] truncate">
                    {user?.username ?? "Account"}
                  </span>
                </Link>
              ) : (
                <Link
                  href="/sign-in"
                  className="flex h-[34px] items-center gap-2 rounded-md bg-gold px-4 text-sm font-medium text-white transition-colors hover:bg-gold-dark"
                >
                  <LogIn className="h-4 w-4" />
                  <span>Sign In</span>
                </Link>
              )}

              {/* Call Now */}
              <a
                href="tel:+15024324366"
                className="flex h-[34px] items-center gap-2 rounded-md border border-gray-200 px-3 text-sm font-medium text-ink transition-colors hover:bg-gray-50"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>

        {/* ================= NAVIGATION ================= */}
        <div className="hidden border-b border-gray-100 bg-white xl:block">
          <div className="mx-auto flex h-[52px] max-w-[1280px] items-center px-8">
            <nav
              className="flex w-full items-center justify-center"
              aria-label="Main"
            >
              {MAIN_NAV.map((item) => (
                <div
                  key={item.label}
                  className="group relative"
                >
                  <Link
                    href={item.href || "#"}
                    className={cn(
                      "flex items-center gap-1 px-5 py-4 text-[16px] font-medium text-ink transition-colors",
                      isActive(item)
                        ? "text-gold"
                        : "hover:text-gold",
                    )}
                  >
                    {item.label}

                    {item.children && (
                      <ChevronDownIcon className="h-3 w-3" />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {item.children && (
                    <div className="invisible absolute left-0 top-full z-50 min-w-[190px] rounded-md border border-black/5 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2.5 text-sm text-ink/70 transition-colors hover:bg-cream hover:text-gold"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Icon Actions */}
              <div className="ml-6 flex items-center gap-4">
                {/* Cart */}
                <Link
                  href="/cart"
                  aria-label="Cart"
                  className="relative p-1 text-ink transition-colors hover:text-gold"
                >
                  <CartIcon className="h-[18px] w-[18px]" />

                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </Link>

                {/* Wishlist */}
                <Link
                  href="/wishlist"
                  aria-label="Wishlist"
                  className="relative p-1 text-ink transition-colors hover:text-gold"
                >
                  <HeartIcon className="h-[18px] w-[18px]" />

                  {wishlistCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-white">
                      {wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Account */}
                <Link
                  href="/my-account/profile"
                  aria-label="Account"
                  className="p-1 text-ink transition-colors hover:text-gold"
                >
                  <UserIcon className="h-[18px] w-[18px]" />
                </Link>
              </div>
            </nav>
          </div>
        </div>

        {/* ================= MOBILE ================= */}
        <div className="flex items-center justify-between px-4 py-3 xl:hidden">
          <Link href="/" className="flex w-[90px] shrink-0 items-center">
            <Image
              src="/images/logo.png"
              alt="Ace Custom Tailors"
              width={90}
              height={54}
              priority
              className="h-[46px] w-auto object-contain"
            />
          </Link>

          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-full p-2 text-ink hover:bg-cream"
          >
            <MenuIcon className="h-6 w-6" />
          </button>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}