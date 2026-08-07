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
  {
    label: 'Suits',
    href: '/custom-made-suits',
    children: [
      { label: 'Custom Made Suits', href: '/custom-made-suits' },
      { label: 'Made to Measure', href: '/made-to-measure' },
      { label: 'Build Your Suit', href: '/build-your-suit' },
    ],
  },
  {
    label: 'Wedding',
    href: '/wedding-suits',
    children: [
      { label: 'Wedding Suits', href: '/wedding-suits' },
      { label: 'Wedding Packages', href: '/wedding-packages' },
      { label: 'Wedding All Suits ', href: '/wedding-suits/all-suits' },
    ],
  },
  { label: 'Rentals', href: '/rental-suit' },
  {
    label: 'Women Hub',
    href: '/women',
    children: [
      { label: 'Custom Suits', href: '/women/custom-suits' },
      { label: 'Alterations', href: '/women/alterations' },
      { label: 'Women Shirts', href: '/women/all-shirts' },
      { label: 'Women Pants', href: '/women/all-pants' },
      { label: 'Women Skirts', href: '/women/all-skirts' },
      { label: 'Women Tuxedos', href: '/women/all-tuxedos' },
      { label: 'Women Dresses', href: '/women/all-dresses' },
    ],
  },
  { label: 'Alterations', href: '/alterations' },
  { label: 'Shop', href: '/shop' },
  { label: 'Locations', href: '/locations' },
  { label: 'Contact', href: '/contact' },
  { label: 'About', href: '/about' },
]

// Footer service links.
export const SERVICE_LINKS: NavChild[] = [
  { label: 'Made to Measure', href: '/made-to-measure' },
  { label: 'Custom Made Suits', href: '/custom-made-suits' },
  { label: 'Wedding Suits', href: '/wedding-suits' },
  { label: 'Alterations', href: '/alterations' },
  { label: 'Women Custom Suits', href: '/women/custom-suits' },
  { label: 'Women Alterations', href: '/women/alterations' },
]

// Footer quick links.
export const QUICK_LINKS: NavChild[] = [
  { label: 'Shop', href: '/shop' },
  { label: 'Build Your Suit', href: '/build-your-suit' },
  { label: 'Wedding Packages', href: '/wedding-packages' },
  { label: 'Book Appointment', href: '/book-appointment' },
  { label: 'Locations', href: '/locations' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]
