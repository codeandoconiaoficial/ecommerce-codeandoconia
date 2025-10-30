import { useEffect, useCallback, useState } from 'react';
import { useProductsStore, useUIStore } from '@/stores';
import { getProducts } from '@/services/products.service';
import { useInfiniteScroll } from '@/shared-hooks/useInfiniteScroll';
import { useDebouncedSearch } from '@/shared-hooks/useDebouncedSearch';
import type { Product } from '@/types';
import { useProductsFilters } from './useProductsFilters';

const PRODUCTS_PER_PAGE = 10;

export const useProductsListPage = () => {
  const { setProducts, setStatus } = useProductsStore();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);

  const { filters, handleFilterChange, clearAllFilters } = useProductsFilters();

  const products = useProductsStore((state) => state.products);
  const isLoading = useProductsStore((state) => state.status === 'loading');

  const { localSearch, handleSearchChange } = useDebouncedSearch({
    initialValue: filters.search || '',
    onSearch: (value) => handleFilterChange('search', value),
  });

  const loadProducts = useCallback(
    async (page: number, append: boolean = false) => {
      try {
        setStatus('loading');
        const offset = page * PRODUCTS_PER_PAGE;
        const result = await getProducts({
          ...filters,
          limit: PRODUCTS_PER_PAGE,
          offset,
        });

        if (append) {
          const newProducts = [...allProducts, ...result];
          setAllProducts(newProducts);
          setProducts(newProducts);
        } else {
          setAllProducts(result);
          setProducts(result);
        }

        setHasMore(result.length === PRODUCTS_PER_PAGE);
        setStatus('idle');
      } catch (error) {
        console.error('Error loading products:', error);
        setStatus('error');
      }
    },
    [filters, allProducts, setProducts, setStatus]
  );

  useEffect(() => {
    setCurrentPage(0);
    setAllProducts([]);
    setHasMore(true);
    loadProducts(0, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const loadMore = useCallback(() => {
    if (!isLoading && hasMore) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      loadProducts(nextPage, true);
    }
  }, [isLoading, hasMore, currentPage, loadProducts]);

  const observerTarget = useInfiniteScroll({
    hasMore,
    isLoading,
    onLoadMore: loadMore,
  });

  const { openDrawer } = useUIStore();

  const openFilters = useCallback(() => {
    openDrawer();
  }, [openDrawer]);

  return {
    products,
    isLoading,
    filters,
    handleFilterChange,
    clearAllFilters,
    hasMore,
    localSearch,
    handleSearchChange,
    openFilters,
    observerTarget,
  };
};
