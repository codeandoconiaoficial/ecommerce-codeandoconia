import { renderHook, waitFor } from '@testing-library/react';
import { useProductsListPage } from '@/pages/products/useProductsListPage';
import { useProductsStore } from '@/stores/productsSlice';
import { getProducts } from '@/services/products.service';

jest.mock('@/services/products.service');

const mockSetSearchParams = jest.fn();
const mockSearchParams = new URLSearchParams();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useSearchParams: () => [mockSearchParams, mockSetSearchParams],
}));

const mockGetProducts = getProducts as jest.MockedFunction<typeof getProducts>;

describe('useProductsListPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSetSearchParams.mockClear();
    Array.from(mockSearchParams.keys()).forEach((key) => {
      mockSearchParams.delete(key);
    });
    useProductsStore.setState({
      products: [],
      status: 'idle',
      error: null,
    });
    mockGetProducts.mockResolvedValue([]);
  });

  it('returns initial state', async () => {
    const { result } = renderHook(() => useProductsListPage());

    expect(result.current.products).toEqual([]);
    expect(result.current.filters).toEqual({
      category: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      condition: undefined,
      sort: undefined,
      search: undefined,
    });
    expect(typeof result.current.handleFilterChange).toBe('function');

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('loads products on mount', async () => {
    const mockProducts = [
      {
        id: '1',
        title: 'Test',
        description: 'Desc',
        price: 1000,
        condition: 'new' as const,
        images: [],
        stock: 10,
        category: 'Test',
      },
    ];
    mockGetProducts.mockResolvedValue(mockProducts);

    renderHook(() => useProductsListPage());

    await waitFor(() => {
      expect(mockGetProducts).toHaveBeenCalled();
      expect(useProductsStore.getState().products).toEqual(mockProducts);
      expect(useProductsStore.getState().status).toBe('idle');
    });
  });

  it('handles error when loading products fails', async () => {
    mockGetProducts.mockRejectedValue(new Error('Failed'));
    const consoleError = jest.spyOn(console, 'error').mockImplementation();

    renderHook(() => useProductsListPage());

    await waitFor(() => {
      expect(useProductsStore.getState().status).toBe('error');
    });

    consoleError.mockRestore();
  });

  it('updates products store status to loading', async () => {
    mockGetProducts.mockImplementation(
      () => new Promise((resolve) => setTimeout(() => resolve([]), 100))
    );

    renderHook(() => useProductsListPage());

    expect(useProductsStore.getState().status).toBe('loading');
    await waitFor(() => {
      expect(useProductsStore.getState().status).toBe('idle');
    });
  });

  it('handles filter change correctly', () => {
    const { result } = renderHook(() => useProductsListPage());

    result.current.handleFilterChange('category', 'Electrónicos');

    expect(mockSetSearchParams).toHaveBeenCalled();
  });

  it('removes filter when value is undefined', () => {
    const { result } = renderHook(() => useProductsListPage());

    result.current.handleFilterChange('category', undefined);

    expect(mockSetSearchParams).toHaveBeenCalled();
  });

  it('removes filter when value is empty string', () => {
    const { result } = renderHook(() => useProductsListPage());

    result.current.handleFilterChange('category', '');

    expect(mockSetSearchParams).toHaveBeenCalled();
  });

  it('parses filters from URL params correctly', () => {
    mockSearchParams.set('category', 'Electrónicos');
    mockSearchParams.set('minPrice', '100');
    mockSearchParams.set('maxPrice', '500');
    mockSearchParams.set('condition', 'new');
    mockSearchParams.set('sort', 'priceAsc');
    mockSearchParams.set('search', 'test');

    const { result } = renderHook(() => useProductsListPage());

    expect(result.current.filters.category).toBe('Electrónicos');
    expect(result.current.filters.minPrice).toBe(100);
    expect(result.current.filters.maxPrice).toBe(500);
    expect(result.current.filters.condition).toBe('new');
    expect(result.current.filters.sort).toBe('priceAsc');
    expect(result.current.filters.search).toBe('test');
  });
});
