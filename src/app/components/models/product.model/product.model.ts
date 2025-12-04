// src/app/models/product.model/product.model.ts
export type ProductCategory = 'bread' | 'viennoiserie' | 'patisserie' | 'sandwich';

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  imageUrl: string;
  description: string;
  price: number;
  isAvailable: boolean;
}
