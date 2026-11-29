export type ProductCategory =
  | "Electronics"
  | "Fashion"
  | "Home & Living"
  | "Beauty"
  | "Watches";

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  badge: string;
  image: string;

  // Product details
  description?: string;
  highlights?: string[];
  specifications?: {
    label: string;
    value: string;
  }[];
  gallery?: string[];
}
