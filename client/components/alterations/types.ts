export interface StatItem {
  value: string;
  label: string;
}

export interface ServiceHighlight {
  id: string;
  image: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  image: string;
}

export interface RequestedServiceGroup {
  id: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  items: string[];
}

export interface GalleryImage {
  id: string;
  image: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  avatar: string;
}
