'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { MAIN_NAV } from '@/lib/navigation'
import { CloseIcon, ChevronDownIcon } from '@/components/ui/icons'
import { cn } from '@/lib/utils'

interface MobileMenuProps {
  open: boolean
  onClose: () => void
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div
      className={cn(
        'fixed inset-0 z-50 xl:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none'
      )}
      aria-hidden={!open}
    >
      {/* Overlay */}
      <div
        className={cn(
          'absolute inset-0 bg-slate-900/50 transition-opacity duration-300',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />

      {/* Drawer */}
      <nav
        className={cn(
          'absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-xl transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
        aria-label="Mobile"
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <span className="font-display text-lg font-bold text-ink">
            Ace Custom Tailors
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded p-1 text-slate-500 hover:bg-slate-100"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-2 py-3">
          {MAIN_NAV.map((item) => {
            const hasChildren = !!item.children?.length
            const isExpanded = expanded === item.label
            return (
              <li key={item.label} className="border-b border-slate-50">
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex-1 px-3 py-3 text-sm font-medium uppercase tracking-wide text-slate-800"
                  >
                    {item.label}
                  </Link>
                  {hasChildren && (
                    <button
                      onClick={() =>
                        setExpanded(isExpanded ? null : item.label)
                      }
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      className="px-3 py-3 text-slate-500"
                    >
                      <ChevronDownIcon
                        className={cn(
                          'h-4 w-4 transition-transform',
                          isExpanded && 'rotate-180'
                        )}
                      />
                    </button>
                  )}
                </div>
                {hasChildren && isExpanded && (
                  <ul className="bg-slate-50 pb-2">
                    {item.children!.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          onClick={onClose}
                          className="block py-2 pl-8 pr-3 text-sm text-slate-600"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ul>

        <div className="border-t border-slate-100 p-4">
          <Link
            href="/book-appointment"
            onClick={onClose}
            className="block rounded-btn bg-gold px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white hover:bg-gold-dark"
          >
            Book Fitting
          </Link>
        </div>
      </nav>
    </div>
  )
}
