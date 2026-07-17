"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MAIN_NAV } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";
import {
  UserIcon,
  HeartIcon,
  CartIcon,
  MenuIcon,
  ChevronDownIcon,
  SearchIcon,
} from "@/components/ui/icons";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { cn } from "@/lib/utils";
import Image from "next/image";

// Add CSS keyframes for marquee
const marqueeStyles = `
  @keyframes marquee {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }

  .marquee-track {
    animation: marquee 25s linear infinite;
    width: max-content;
  }

  .marquee-track:hover {
    animation-play-state: paused;
  }
`;

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Inject CSS styles */}
      <style>{marqueeStyles}</style>

      <header
        className={cn(
          "sticky top-0 z-40 w-full bg-white transition-shadow",
          scrolled ? "shadow-md" : "shadow-sm",
        )}
      >
        {/* MIDDLE HEADER - Logo + Search + Sign In */}
        <div className="border-b border-gray-100">
          <div className="mx-auto flex h-16 container-site items-center justify-between gap-4 px-4 lg:h-20 lg:px-8">
            {/* Logo */}
            {/* <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-bright text-gold">
                <span className="font-display text-lg font-bold leading-none">
                  A
                </span>
              </span>
              <span className="flex flex-col leading-tight">
                <span className="font-display text-sm font-bold tracking-tight text-ink lg:text-base">
                  Ace Custom Tailors
                </span>
                <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-gold-bright">
                  Louisville, KY
                </span>
              </span>
            </Link> */}

            <Link href="/" className="flex shrink-0 items-center">
              <Image
                src="/images/logo.png"
                alt="Ace Custom Tailors"
                width={200}
                height={70}
                priority
                className="h-12 w-auto lg:h-20"
                // className="w-auto  h-auto"
              />
            </Link>
            {/* Search Bar */}
            <div className="hidden flex-1 max-w-xl md:block">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="What are you looking for?"
                  className="w-full rounded-full border border-gray-200 bg-gray-50 px-5 py-2.5 pr-12 text-sm outline-none transition-colors placeholder:text-ink/40 focus:border-gold focus:bg-white focus:shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-ink/50 transition-colors hover:text-gold"
                  aria-label="Search"
                >
                  <SearchIcon className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-1 lg:gap-2 flex-shrink-0">
              <Link
                href="/account"
                aria-label="Account"
                className="hidden rounded-full p-2 text-ink/70 transition-colors hover:bg-cream hover:text-gold sm:inline-flex"
              >
                <UserIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="hidden rounded-full p-2 text-ink/70 transition-colors hover:bg-cream hover:text-gold sm:inline-flex"
              >
                <HeartIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/shop"
                aria-label="Cart"
                className="rounded-full p-2 text-ink/70 transition-colors hover:bg-cream hover:text-gold"
              >
                <CartIcon className="h-5 w-5" />
              </Link>

              <Link
                href="/sign-in"
                className="ml-1 hidden rounded-btn bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gold-dark md:inline-flex"
              >
                Sign In
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="rounded-full p-2 text-ink hover:bg-cream xl:hidden"
              >
                <MenuIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM HEADER - Navigation Menu */}
        <div className="hidden border-b border-gray-100 bg-white xl:block">
          <div className="mx-auto container-site px-4 lg:px-8">
            <nav
              className="flex items-center justify-center gap-0.5 py-0.5"
              aria-label="Main"
            >
              {MAIN_NAV.map((item) => (
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 px-4 py-3 font-nav text-[18px] font-medium text-ink/80 transition-colors hover:text-gold"
                    style={{ fontFamily: "var(--font-open-sans)" }}
                  >
                    {item.label}
                    {item.children && <ChevronDownIcon className="h-3 w-3" />}
                  </Link>
                  {item.children && (
                    <div className="invisible absolute left-0 top-full z-50 min-w-[200px] rounded-md border border-black/5 bg-white py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 font-nav text-sm text-ink/70 transition-colors hover:bg-cream hover:text-gold"
                          style={{ fontFamily: "var(--font-open-sans)" }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
