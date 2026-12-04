export type ProductCategory = 'Clothing' | 'Bags' | 'Shoes' | 'Accessories';

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  filter?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  editorialNote: string;
  materials: string;
  images: ProductImage[];
  sizes: string[];
  colors: ProductColor[];
  inStock: boolean;
  stockCount: number;
  isNewArrival: boolean;
  isBestseller: boolean;
  createdAt: string;
}

export interface CategoryInfo {
  id: string;
  slug: ProductCategory;
  name: string;
  subtitle: string;
  image: string;
  objectPosition?: string;
}
