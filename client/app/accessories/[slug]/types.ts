export interface Fabric {
    id: string;
    name: string;
    swatchUrl: string;
  }
  
  export interface SizeOption {
    label: string;
    available: boolean;
  }
  
  export type FitType = "slim" | "modern" | "classic";
  
  export interface FitOption {
    type: FitType;
    label: string;
  }
  
  export interface ProductSection {
    id: "description" | "fabric" | "instruction" | "shipping";
    title: string;
    content: string;
  }
  
  export interface Product {
    id: string;
    slug: string;
    category: string;
    name: string;
    price: number;
    compareAtPrice?: number;
    rating: number;
    reviewCount: number;
    description: string;
    images: string[];
    fabricLabel: string;
    fabrics: Fabric[];
    sizes: SizeOption[];
    fits: FitOption[];
    sections: ProductSection[];
  }
  
  export interface RelatedProduct {
    id: string;
    slug: string;
    name: string;
    category: string;
    price: number;
    imageUrl: string;
  }
  
  export interface ProductSelection {
    fabricId: string;
    size: string;
    fit: FitType;
    quantity: number;
  }