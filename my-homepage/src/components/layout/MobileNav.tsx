"use client";

import Link from "next/link";
import { useState } from "react";
import type { NavItem } from "@/types";

interface MobileNavProps {
  items: readonly NavItem[];
}

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
        className="h-[42px] rounded-full border border-ink px-5 text-[11.5px] font-semibold uppercase tracking-[0.1em]"
      >
        {open ? "Close" : "Menu"}
      </button>
      {open && (
        <ul id="mobile-menu" className="absolute inset-x-0 top-[88px] border-t border-black/10 bg-white px-5 py-3 shadow-lg sm:px-10">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-black/5 py-3 text-sm font-medium hover:text-gold-600"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#fitting"
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-semibold uppercase tracking-[0.1em] text-gold-600 sm:hidden"
            >
              Book fitting
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
}
