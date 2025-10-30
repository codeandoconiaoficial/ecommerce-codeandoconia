import type { Product, ID, ProductFilters } from './types';
import { mockProducts } from './__mocks__/products.mock';
import { generateSlug } from '@/utils/generateSlug';

export const getProducts = async (params: ProductFilters): Promise<Product[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  let filtered = [...mockProducts];

  if (params.category) {
    filtered = filtered.filter((p) => p.category === params.category);
  }

  if (params.minPrice) {
    filtered = filtered.filter((p) => p.price >= params.minPrice!);
  }

  if (params.maxPrice) {
    filtered = filtered.filter((p) => p.price <= params.maxPrice!);
  }

  if (params.condition) {
    filtered = filtered.filter((p) => p.condition === params.condition);
  }

  if (params.search) {
    const searchLower = params.search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    );
  }

  if (params.sort === 'priceAsc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (params.sort === 'priceDesc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (params.sort === 'titleAsc') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  }

  const offset = params.offset || 0;
  const limit = params.limit || filtered.length;
  const paginated = filtered.slice(offset, offset + limit);

  return paginated;
};

export const getProductById = async (id: ID): Promise<Product> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const product = mockProducts.find((p) => p.id === id);
  if (!product) throw new Error('Product not found');
  return product;
};

export const getProductBySlug = async (categorySlug: string, slug: string): Promise<Product> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const product = mockProducts.find(
    (p) => generateSlug(p.category) === categorySlug && generateSlug(p.title) === slug
  );
  if (!product) throw new Error('Product not found');
  return product;
};

const findProductById = (id: ID): Product => {
  const product = mockProducts.find((p) => p.id === id);
  if (!product) {
    throw new Error('Product not found');
  }
  return product;
};

export const decrementProductStock = async (id: ID, qty: number): Promise<Product> => {
  await new Promise((resolve) => setTimeout(resolve, 200));
  if (qty <= 0) {
    throw new Error('Quantity must be greater than zero');
  }
  const product = findProductById(id);
  if (product.stock < qty) {
    throw new Error('Insufficient stock');
  }
  product.stock -= qty;
  return product;
};

export const setProductStock = async (id: ID, stock: number): Promise<Product> => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const product = findProductById(id);
  product.stock = Math.max(0, stock);
  return product;
};
