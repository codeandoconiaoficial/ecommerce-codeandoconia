import { create } from 'zustand';
import type { Product, ProductFilters } from '@/types';

export interface ProductsState {
  products: Product[];
  selectedProduct: Product | null;
  filters: ProductFilters;
  status: 'idle' | 'loading' | 'error';
  error: string | null;
  setProducts: (products: Product[]) => void;
  setSelectedProduct: (product: Product | null) => void;
  setFilters: (filters: ProductFilters) => void;
  setStatus: (status: ProductsState['status']) => void;
  setError: (error: string | null) => void;
}

export const useProductsStore = create<ProductsState>((set) => ({
  products: [],
  selectedProduct: null,
  filters: {},
  status: 'idle',
  error: null,
  setProducts: (products) => set({ products }),
  setSelectedProduct: (selectedProduct) => set({ selectedProduct }),
  setFilters: (filters) => set({ filters }),
  setStatus: (status) => set({ status }),
  setError: (error) => set({ error }),
}));
