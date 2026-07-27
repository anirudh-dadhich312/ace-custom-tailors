export interface RentalPackage {
  title: string;
  description: string;
  image: string;
  price?: string;
  featured: boolean;
  features: string[];
}

export interface PageConfig {
  sectionTitle: string;
  sectionSubtitle?: string;
  ctaText?: string;
  ctaLink?: string;
  showPrice?: boolean;
  columns?: 2 | 3 | 4;
  showBadge?: boolean;
  titleColor?: string;
  accentColor?: string;
  bgColor?: string;
}