'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { getContactInfo, type ContactInfo } from '@/lib/strapi'

const DEFAULT_PHONE = '502-432-4366'

// Top utility bar (Figma: black bar with clearance offer + call-us). Phone
// number is filled from the contact-info CMS, falling back to the default.
export default function PromoBanner() {
  const [contact, setContact] = useState<ContactInfo | null>(null)
  useEffect(() => {
    getContactInfo().then(setContact)
  }, [])

  const phone = contact?.phone || DEFAULT_PHONE
  const telHref = `tel:+1${phone.replace(/\D/g, '')}`

  return (
<div className="bg-[#1C1811] text-white hidden lg:block">
  <div className="relative mx-auto flex h-[44px] max-w-[1480px] items-center justify-center px-8">
    {/* Center Content */}
    <div className="flex items-center justify-center gap-2">
      <p className="font-nav text-sm font-medium text-white">
        Clearance Up to 70% Off Original Prices
      </p>

      <span className="text-white/50">|</span>

      <Link
        href="/shop"
        className="font-nav text-sm font-medium text-white underline underline-offset-2 transition-colors hover:text-gold-bright"
      >
        Shop Now &gt;
      </Link>
    </div>

    {/* Right */}
    <a
      href={telHref}
      className="absolute right-8 hidden items-center gap-1.5 font-nav text-xs text-white transition-colors hover:text-gold-bright sm:flex"
    >
      <Phone className="h-3.5 w-3.5" />

      <span>
        Call Us:{" "}
        <span className="font-semibold">{phone}</span>
      </span>
    </a>
  </div>
</div>
  )
}
