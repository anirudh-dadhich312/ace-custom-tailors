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

// Colour shade is chosen FIRST (per client feedback), then the fabric type.
export const SUIT_COLORS = [
  { id: 'navy', label: 'Navy', hex: '#2A3B55' },
  { id: 'charcoal', label: 'Charcoal', hex: '#36393D' },
  { id: 'black', label: 'Black', hex: '#1A1A1A' },
  { id: 'grey', label: 'Grey', hex: '#8A8F98' },
  { id: 'blue', label: 'Blue', hex: '#3E5C8A' },
  { id: 'tan', label: 'Tan', hex: '#C8A97E' },
  { id: 'brown', label: 'Brown', hex: '#6B4A32' },
  { id: 'green', label: 'Green', hex: '#3F5A44' },
  { id: 'burgundy', label: 'Burgundy', hex: '#5C2A34' },
  { id: 'beige', label: 'Beige / Linen', hex: '#D8C7A8' },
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
    'Ace Custom Tailors specializes in bespoke tailoring, premium alterations, and custom-fit designs. With over 25 years of craftsmanship, we ensure impeccable quality and a perfect fit for every client.',
  social: {
    instagram: '',
    facebook: '',
  },
} as const

// Physical store locations. A list so more can be added later (CMS-drivable).
export const STORE_LOCATIONS = [
  {
    id: 'louisville-bardstown',
    name: 'Ace Custom Tailors — Louisville',
    address: '3042 Bardstown Rd',
    city: 'Louisville',
    state: 'KY',
    postalCode: '40205',
    phone: '+1 (502) 432-4366',
    email: 'acecustomtailors@yahoo.com',
    hours: [
      { day: 'Monday – Friday', time: '10:00 AM – 6:00 PM' },
      { day: 'Saturday', time: '10:00 AM – 4:00 PM' },
      { day: 'Sunday', time: 'Closed' },
    ],
    // Google Maps embed + directions links.
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3134.8572523424154!2d-85.67656022343796!3d38.213210686782524!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88690b6886d5367d%3A0x178aefde698e38aa!2s3042%20Bardstown%20Rd%2C%20Louisville%2C%20KY%2040205%2C%20USA!5e0!3m2!1sen!2sin!4v1784194338970!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=3042+Bardstown+Rd,+Louisville,+KY+40205',
  },
] as const

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://ace-custom-tailors.vercel.app'

// Canonical/production domain used for metadata + sitemap. Points at the live
// Vercel deployment (the app's current production URL).
export const CANONICAL_URL = 'https://ace-custom-tailors.vercel.app'
