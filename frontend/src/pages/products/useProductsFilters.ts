import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { ProductFilters } from '@/types';

const FILTER_KEYS = ['category', 'minPrice', 'maxPrice', 'condition', 'sort', 'search'] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

interface ProductsFiltersState {
  readonly category?: string;
  readonly minPrice?: number;
  readonly maxPrice?: number;
  readonly condition?: ProductFilters['condition'];
  readonly sort?: ProductFilters['sort'];
  readonly search?: string;
}

const parseFilters = (searchParams: URLSearchParams): ProductsFiltersState => {
  const category = searchParams.get('category') || undefined;
  const minPriceValue = searchParams.get('minPrice');
  const maxPriceValue = searchParams.get('maxPrice');
  const condition = (searchParams.get('condition') as ProductFilters['condition']) || undefined;
  const sort = (searchParams.get('sort') as ProductFilters['sort']) || undefined;
  const search = searchParams.get('search') || undefined;

  const minPrice = minPriceValue ? Number(minPriceValue) : undefined;
  const maxPrice = maxPriceValue ? Number(maxPriceValue) : undefined;

  return {
    category,
    minPrice,
    maxPrice,
    condition,
    sort,
    search,
  };
};

export const useProductsFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const handleFilterChange = useCallback(
    (key: FilterKey, value: string | number | undefined) => {
      const nextParams = new URLSearchParams(searchParams);

      if (value === undefined || value === '') {
        nextParams.delete(key);
      } else {
        nextParams.set(key, String(value));
      }

      setSearchParams(nextParams);
    },
    [searchParams, setSearchParams]
  );

  const clearAllFilters = useCallback(() => {
    const nextParams = new URLSearchParams(searchParams);
    FILTER_KEYS.forEach((key) => nextParams.delete(key));
    setSearchParams(nextParams);
  }, [searchParams, setSearchParams]);

  return {
    filters,
    handleFilterChange,
    clearAllFilters,
  };
};
