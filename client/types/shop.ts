export interface Product {
    id: string;
    slug: string;
    category: string;
    name: string;
    image: string;
    originalPrice: number;
    salePrice: number;
    isFavorite?: boolean;
  }
  
  export interface CategoryOption {
    id: string;
    label: string;
    count: number;
  }
  
  export interface FilterState {
    category: string;
    priceMin: number;
    priceMax: number;
    sizes: string[];
    colors: string[];
  }
  
  export interface SizeOption {
    id: string;
    label: string;
  }
  
  export interface ColorOption {
    id: string;
    hex: string;
    label: string;
  }