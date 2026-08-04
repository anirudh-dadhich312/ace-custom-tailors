export const SUIT_FABRICS = [
  { id: 'wool', label: 'Wool', description: 'Classic, breathable, year-round' },
  { id: 'linen', label: 'Linen', description: 'Lightweight, perfect for summer' },
  { id: 'cotton', label: 'Cotton', description: 'Comfortable and versatile' },
  {
    id: 'cashmere-blend',
    label: 'Cashmere Blend',
    description: 'Luxurious softness',
  },
  { id: 'tweed', label: 'Tweed', description: 'Traditional, textured look' },
  { id: 'velvet', label: 'Velvet', description: 'Rich, formal occasions' },
  {
    id: 'seersucker',
    label: 'Seersucker',
    description: 'Crisp summer fabric',
  },
] as const

export const SUIT_STYLES = [
  { id: 'single-breasted', label: 'Single Breasted' },
  { id: 'double-breasted', label: 'Double Breasted' },
] as const

export const SUIT_LAPELS = [
  { id: 'notch', label: 'Notch Lapel', description: 'Classic business look' },
  { id: 'peak', label: 'Peak Lapel', description: 'Bold, formal statement' },
  { id: 'shawl', label: 'Shawl Lapel', description: 'Tuxedo and evening wear' },
] as const

export const SUIT_BUTTONS = [
  { id: 'one-button', label: '1 Button' },
  { id: 'two-button', label: '2 Button' },
  { id: 'three-button', label: '3 Button' },
] as const

export const SUIT_LININGS = [
  { id: 'full', label: 'Full Lining' },
  { id: 'half', label: 'Half Lining' },
  { id: 'unlined', label: 'Unlined' },
] as const

export const SUIT_FITS = [
  {
    id: 'slim',
    label: 'Slim Fit',
    description: 'Modern, tailored close to the body',
  },
  { id: 'regular', label: 'Regular Fit', description: 'Classic comfortable fit' },
  { id: 'relaxed', label: 'Relaxed Fit', description: 'Loose, maximum comfort' },
] as const

export const SERVICE_TYPES = [
  { id: 'consultation', label: 'Consultation' },
  { id: 'fitting', label: 'Fitting' },
  { id: 'alteration', label: 'Alteration' },
  { id: 'rental', label: 'Tuxedo Rental' },
  { id: 'measurement', label: 'Measurement' },
  { id: 'wedding-consultation', label: 'Wedding Consultation' },
] as const

export const TIME_SLOTS = [
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
] as const

export const EVENT_TYPES = [
  { id: 'wedding', label: 'Wedding' },
  { id: 'prom', label: 'Prom' },
  { id: 'gala', label: 'Gala' },
  { id: 'corporate', label: 'Corporate Event' },
  { id: 'other', label: 'Other' },
] as const

export const BUSINESS_INFO = {
  name: 'Ace Custom Tailors',
  address: '3042 Bardstown Rd, Louisville, KY 40205',
  phone: '+1 (502) 432-4366',
  email: 'acecustomtailors@yahoo.com',
  hours: 'Mon-Sat: 9AM - 6PM',
  tagline:
    'Ace Custom Tailors specializes in bespoke tailoring, premium alterations, and custom-fit designs. With over 40 years of craftsmanship, we ensure impeccable quality and a perfect fit for every client.',
  social: {
    instagram: '',
    facebook: '',
  },
} as const

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.acecustomtailors.com'

// Canonical/production domain used for metadata + sitemap.
export const CANONICAL_URL = 'https://www.acecustomtailors.com'
