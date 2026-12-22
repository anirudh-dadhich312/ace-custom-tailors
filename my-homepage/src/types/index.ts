export interface NavItem {
  label: string;
  href: string;
}

export interface Occasion {
  title: string;
  description: string;
  href: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface Category {
  name: string;
  styles: number;
  /** Photo shown when the category is selected. Omit until the image is added. */
  image?: {
    src: string;
    alt: string;
  };
}

export type ProductBadgeTone = "bestSeller" | "sale" | "new" | "rental";

export interface PricePart {
  text: string;
  /** Renders the text in the sale (red) color. */
  sale?: boolean;
}

export interface Product {
  id: string;
  category: string;
  name: string;
  badge: { label: string; tone: ProductBadgeTone };
  price: readonly PricePart[];
  image: {
    src: string;
    alt: string;
    /** CSS object-position, to keep the subject in frame when cropping to 4:5. */
    position?: string;
  };
}

export interface RentalPackage {
  name: string;
  tagline: string;
  price: number;
  features: readonly string[];
  /** Highlighted card (white background, filled button). */
  featured?: boolean;
}

export interface RentalDate {
  weekday: string;
  day: number;
  available: boolean;
}

export interface Step {
  title: string;
  description: string;
}

export interface Reason {
  numeral: string;
  title: string;
  description: string;
}

export interface Review {
  quote: string;
  author: string;
  initials: string;
  meta: string;
  rating: number;
}

export interface GoogleRating {
  score: string;
  rating: number;
  basedOn: string;
  url: string;
}

export interface FittingRequest {
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FooterColumn {
  title: string;
  links: readonly NavItem[];
}

export interface SocialLink {
  name: string;
  abbr: string;
  href: string;
}
