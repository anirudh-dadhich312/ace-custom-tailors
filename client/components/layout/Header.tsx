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
        <div className="hidden  xl:block">
          <div className="mx-auto flex h-[78px] max-w-[1480px] items-center px-8  justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="flex w-[110px] shrink-0 items-center justify-center"
            >
              <Image
                src="/images/logo.png"
                alt="Ace Custom Tailors"
                width={80}
                height={40}
                priority
                className="w-auto object-contain"
              />
            </Link>

            {/* Search */}
            <div className=" flex-1 max-w-[680px] ">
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
            <div className=" flex items-center gap-5">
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
                  href="/my-account"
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
  <div className="mx-auto flex h-[52px] max-w-[1480px] items-center px-8">
    <nav
      className="flex w-full items-center justify-center"
      aria-label="Main"
    >
      {MAIN_NAV.map((item) => {
        const active = isActive(item);

        return (
          <div
            key={item.label}
            className="group relative"
          >
            <Link
              href={item.href || "#"}
              className={cn(
                "relative flex items-center gap-1 px-5 py-4 text-[16px] font-medium transition-colors",
                "after:absolute after:bottom-2 after:left-5 after:right-5 after:h-[2px] after:rounded-full after:bg-[#9A843A] after:transition-opacity",
                active
                  ? "font-semibold text-[#9A843A] after:opacity-100"
                  : "text-ink after:opacity-0 hover:text-[#9A843A]",
              )}
            >
              {item.label}

              {item.children && (
                <ChevronDownIcon
                  className={cn(
                    "h-3 w-3",
                    active ? "text-[#9A843A]" : "text-ink",
                  )}
                />
              )}
            </Link>

            {/* Dropdown */}
            {item.children && (
              <div className="invisible absolute left-0 top-full z-50 min-w-[190px] rounded-md border border-black/5 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                {item.children.map((child) => {
                  const childActive =
                    pathname === child.href ||
                    pathname.startsWith(child.href + "/");

                  return (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "block px-4 py-2.5 text-sm transition-colors",
                        childActive
                          ? "bg-cream font-medium text-[#9A843A]"
                          : "text-ink/70 hover:bg-cream hover:text-[#9A843A]",
                      )}
                    >
                      {child.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      {/* Icon Actions */}
      <div className="ml-6 flex items-center gap-4">
        {/* Cart */}
        <Link
          href="/cart"
          aria-label="Cart"
          className="relative p-1 text-ink transition-colors hover:text-[#9A843A]"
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
          className="relative p-1 text-ink transition-colors hover:text-[#9A843A]"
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
          href={isAuthenticated ? "/my-account/profile" : "/sign-in"}
          aria-label="Account"
          className="p-1 text-ink transition-colors hover:text-[#9A843A]"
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

          <div className="flex items-center gap-1">
            {/* Cart */}
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative rounded-full p-2 text-ink hover:bg-cream"
            >
              <CartIcon className="h-5 w-5" />

              {cartCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative rounded-full p-2 text-ink hover:bg-cream"
            >
              <HeartIcon className="h-5 w-5" />

              {wishlistCount > 0 && (
                <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-white">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Account */}
            <Link
              href={isAuthenticated ? "/my-account/profile" : "/sign-in"}
              aria-label="Account"
              className="rounded-full p-2 text-ink hover:bg-cream"
            >
              <UserIcon className="h-5 w-5" />
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 text-ink hover:bg-cream"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </>
  );
}