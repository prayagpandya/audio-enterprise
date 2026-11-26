import defaultProductsData from './defaultProducts.json';
import type { Product } from '../types';

export const products: Product[] = defaultProductsData as unknown as Product[];

/** Products shown in the "Sale Is Live" rail. */
export const saleProducts = products.filter((p) => p.tags && p.tags.includes('sale'));

export const topPickTabs = [
  { id: 'new', label: 'New Launches' },
  { id: 'bestseller', label: 'Best Sellers' },
  { id: 'popular', label: 'Popular' },
  { id: 'professional', label: 'Professional Setup' },
  { id: 'budget', label: 'Budget Friendly' }
] as const;
