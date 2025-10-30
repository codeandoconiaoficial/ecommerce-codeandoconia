import { useCallback, useEffect, useState } from 'react';
import { useUIStore } from '@/stores';
import type { Product } from '@/types';
import type { ProductFilters } from '@/types';
import { useProductsFilters } from '@/pages/products/useProductsFilters';

type SortValue = ProductFilters['sort'];

interface LocalFiltersState {
  readonly category: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly condition?: Product['condition'];
  readonly sort?: SortValue;
}

const buildLocalState = (
  filters: ReturnType<typeof useProductsFilters>['filters']
): LocalFiltersState => ({
  category: filters.category ?? '',
  minPrice: filters.minPrice,
  maxPrice: filters.maxPrice,
  condition: filters.condition,
  sort: filters.sort,
});

export const useFiltersDrawer = () => {
  const { drawerOpen, closeDrawer } = useUIStore();
  const { filters, handleFilterChange, clearAllFilters } = useProductsFilters();
  const [localFilters, setLocalFilters] = useState<LocalFiltersState>(() =>
    buildLocalState(filters)
  );

  useEffect(() => {
    setLocalFilters(buildLocalState(filters));
  }, [filters]);

  const updateLocalFilter = useCallback(
    <K extends keyof LocalFiltersState>(key: K, value: LocalFiltersState[K]) => {
      setLocalFilters((prev) => ({
        ...prev,
        [key]: value,
      }));
    },
    []
  );

  const applyFilters = useCallback(() => {
    handleFilterChange('category', localFilters.category || undefined);
    handleFilterChange('minPrice', localFilters.minPrice);
    handleFilterChange('maxPrice', localFilters.maxPrice);
    handleFilterChange('condition', localFilters.condition);
    handleFilterChange('sort', localFilters.sort);
    closeDrawer();
  }, [closeDrawer, handleFilterChange, localFilters]);

  const clearFilters = useCallback(() => {
    clearAllFilters();
    setLocalFilters({
      category: '',
      minPrice: undefined,
      maxPrice: undefined,
      condition: undefined,
      sort: undefined,
    });
    closeDrawer();
  }, [clearAllFilters, closeDrawer]);

  return {
    drawerOpen,
    closeDrawer,
    localFilters,
    updateLocalFilter,
    applyFilters,
    clearFilters,
  };
};
