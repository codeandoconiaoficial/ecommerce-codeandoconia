import { renderHook, act } from '@testing-library/react';
import { useFiltersDrawer } from '@/shared-components/useFiltersDrawer';

const mockUseUIStore = jest.fn();
const mockUseProductsFilters = jest.fn();

jest.mock('@/stores', () => ({
  useUIStore: (...args: unknown[]) => mockUseUIStore(...args),
}));

jest.mock('@/pages/products/useProductsFilters', () => ({
  useProductsFilters: (...args: unknown[]) => mockUseProductsFilters(...args),
}));

describe('useFiltersDrawer', () => {
  const closeDrawer = jest.fn();
  const handleFilterChange = jest.fn();
  const clearAllFilters = jest.fn();

  const baseFilters = {
    category: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    condition: undefined,
    sort: undefined,
    search: undefined,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    let filtersRef = { ...baseFilters };

    mockUseUIStore.mockReturnValue({
      drawerOpen: true,
      closeDrawer,
    });

    mockUseProductsFilters.mockImplementation(() => ({
      filters: filtersRef,
      handleFilterChange,
      clearAllFilters: () => {
        clearAllFilters();
        filtersRef = { ...baseFilters };
      },
    }));
  });

  it('exposes drawer state and syncs with filters', () => {
    const { result, rerender } = renderHook(() => useFiltersDrawer());

    expect(result.current.drawerOpen).toBe(true);
    expect(result.current.localFilters.category).toBe('');

    act(() => {
      result.current.updateLocalFilter('category', 'Electrónicos');
      result.current.updateLocalFilter('minPrice', 5000);
    });

    expect(result.current.localFilters.category).toBe('Electrónicos');
    expect(result.current.localFilters.minPrice).toBe(5000);

    mockUseProductsFilters.mockReturnValue({
      filters: { ...baseFilters, category: 'Ofertas', minPrice: 1000 },
      handleFilterChange,
      clearAllFilters,
    });

    rerender();

    expect(result.current.localFilters.category).toBe('Ofertas');
    expect(result.current.localFilters.minPrice).toBe(1000);
  });

  it('applies filters using handleFilterChange and closes drawer', () => {
    const { result } = renderHook(() => useFiltersDrawer());

    act(() => {
      result.current.updateLocalFilter('category', 'Hogar');
      result.current.updateLocalFilter('maxPrice', 8000);
      result.current.updateLocalFilter('condition', 'new');
      result.current.updateLocalFilter('sort', 'priceDesc');
    });

    expect(result.current.localFilters.category).toBe('Hogar');
    expect(result.current.localFilters.maxPrice).toBe(8000);

    act(() => {
      result.current.applyFilters();
    });

    expect(handleFilterChange).toHaveBeenCalledWith('category', 'Hogar');
    expect(handleFilterChange).toHaveBeenCalledWith('maxPrice', 8000);
    expect(handleFilterChange).toHaveBeenCalledWith('condition', 'new');
    expect(handleFilterChange).toHaveBeenCalledWith('sort', 'priceDesc');
    expect(closeDrawer).toHaveBeenCalled();
  });

  it('clears filters, resets local state and closes drawer', () => {
    const { result } = renderHook(() => useFiltersDrawer());

    act(() => {
      result.current.updateLocalFilter('category', 'Smartphones');
      result.current.updateLocalFilter('minPrice', 1000);
      result.current.clearFilters();
    });

    expect(clearAllFilters).toHaveBeenCalled();
    expect(result.current.localFilters.category).toBe('');
    expect(result.current.localFilters.minPrice).toBeUndefined();
    expect(closeDrawer).toHaveBeenCalled();
  });
});
