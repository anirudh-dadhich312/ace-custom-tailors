export interface NavChild {
  label: string
  href: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavChild[]
}

// Primary navigation — mirrors acecustomtailors.com.
export const MAIN_NAV: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Custom Made Suits', href: '/custom-made-suits' },
  { label: 'Wedding Suits', href: '/wedding-suits' },
  { label: 'Made to Measure', href: '/made-to-measure' },
  {
    label: 'Women',
    href: '/women',
    children: [
      { label: 'Custom Suits', href: '/women/custom-suits' },
      { label: 'Alterations', href: '/women/alterations' },
    ],
  },
  { label: 'Alterations', href: '/alterations' },
  { label: 'Shop', href: '/shop' },
  { label: 'Contact', href: '/contact' },
  { label: 'About', href: '/about' },
]

// Footer service links.
export const SERVICE_LINKS: NavChild[] = [
  { label: 'Made to Measure', href: '/made-to-measure' },
  { label: 'Custom Made Suits', href: '/custom-made-suits' },
  { label: 'Wedding Suits', href: '/wedding-suits' },
  { label: 'Alterations', href: '/alterations' },
  { label: 'Custom Shirts', href: '/custom-made-shirt' },
  { label: 'Custom Pants', href: '/custom-made-pants' },
  { label: 'Custom Shoes', href: '/custom-made-shoe' },
  { label: 'Tuxedo Rentals', href: '/rental-suits' },
]

// Footer quick links.
export const QUICK_LINKS: NavChild[] = [
  { label: 'Shop', href: '/shop' },
  { label: 'Build Your Suit', href: '/build-your-suit' },
  { label: 'Wedding Packages', href: '/wedding-packages' },
  { label: 'Book Appointment', href: '/book-appointment' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]
