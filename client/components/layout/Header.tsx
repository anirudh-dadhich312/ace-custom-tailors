'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MAIN_NAV } from '@/lib/navigation'
import MobileMenu from './MobileMenu'
import {
  UserIcon,
  HeartIcon,
  CartIcon,
  MenuIcon,
  ChevronDownIcon,
} from '@/components/ui/icons'
import { cn } from '@/lib/utils'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 w-full bg-white transition-shadow',
          scrolled ? 'shadow-md' : 'shadow-sm'
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:h-20 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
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
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main">
            {MAIN_NAV.map((item) => (
              <div key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 font-nav text-[15px] font-medium text-ink/80 transition-colors hover:text-gold"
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
                        className="block px-4 py-2 font-nav text-sm text-ink/70 hover:bg-cream hover:text-gold"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1 lg:gap-2">
            <Link
              href="/account"
              aria-label="Account"
              className="hidden rounded-full p-2 text-ink/70 hover:bg-cream hover:text-gold sm:inline-flex"
            >
              <UserIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/account"
              aria-label="Wishlist"
              className="hidden rounded-full p-2 text-ink/70 hover:bg-cream hover:text-gold sm:inline-flex"
            >
              <HeartIcon className="h-5 w-5" />
            </Link>
            <Link
              href="/shop"
              aria-label="Cart"
              className="rounded-full p-2 text-ink/70 hover:bg-cream hover:text-gold"
            >
              <CartIcon className="h-5 w-5" />
            </Link>

            <Link
              href="/book-appointment"
              className="ml-1 hidden rounded-btn bg-gold px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-gold-dark md:inline-flex"
            >
              Book Fitting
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
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
