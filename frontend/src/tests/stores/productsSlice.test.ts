import { useProductsStore } from '@/stores/productsSlice';
import type { Product } from '@/types';

describe('productsSlice', () => {
  beforeEach(() => {
    useProductsStore.setState({
      products: [],
      selectedProduct: null,
      filters: {},
      status: 'idle',
      error: null,
    });
  });

  it('initial state is correct', () => {
    const state = useProductsStore.getState();
    expect(state.products).toEqual([]);
    expect(state.selectedProduct).toBeNull();
    expect(state.status).toBe('idle');
    expect(state.error).toBeNull();
  });

  it('setProducts updates products', () => {
    const mockProducts: Product[] = [
      {
        id: '1',
        title: 'Test',
        description: 'Test desc',
        price: 1000,
        condition: 'new',
        images: [],
        stock: 10,
        category: 'Test',
      },
    ];
    useProductsStore.getState().setProducts(mockProducts);
    expect(useProductsStore.getState().products).toEqual(mockProducts);
  });

  it('setSelectedProduct updates selectedProduct', () => {
    const mockProduct: Product = {
      id: '1',
      title: 'Test',
      description: 'Test desc',
      price: 1000,
      condition: 'new',
      images: [],
      stock: 10,
      category: 'Test',
    };
    useProductsStore.getState().setSelectedProduct(mockProduct);
    expect(useProductsStore.getState().selectedProduct).toEqual(mockProduct);
  });

  it('setFilters updates filters', () => {
    const filters = { category: 'Electrónicos', minPrice: 1000 };
    useProductsStore.getState().setFilters(filters);
    expect(useProductsStore.getState().filters).toEqual(filters);
  });

  it('setStatus updates status', () => {
    useProductsStore.getState().setStatus('loading');
    expect(useProductsStore.getState().status).toBe('loading');
  });

  it('setError updates error', () => {
    useProductsStore.getState().setError('Test error');
    expect(useProductsStore.getState().error).toBe('Test error');
  });
});
