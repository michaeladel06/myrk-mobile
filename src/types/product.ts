export type Gender = 'women' | 'men';

export type ProductSize = 'XS' | 'S' | 'M' | 'L' | 'XL';

export type ProductColorName =
  | 'Black'
  | 'White'
  | 'Beige'
  | 'Green'
  | 'Brown'
  | 'Blue';

export interface ProductColorOption {
  name: ProductColorName;
  hex: string;
}

export type SortOption =
  | 'recommended'
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'best_rated';

export interface ProductFilterState {
  minPrice: number | null;
  maxPrice: number | null;
  sizes: ProductSize[];
  colors: ProductColorName[];
  sortBy: SortOption;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  gender: Gender;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: (string | number)[];
  availableSizes: ProductSize[];
  availableColors: ProductColorOption[];
  stock: number;
  isNew: boolean;
  isBestSeller: boolean;
  seasonLabel?: string;
}

export interface CategoryItemData {
  id: string;
  name: string;
  slug: string;
  gender: Gender;
  image: string | number;
}

export interface PromoBannerData {
  id: string;
  label: string;
  title: string;
  description: string;
  ctaText: string;
  image: string | number;
  targetCategory: string;
  gender: Gender;
}
