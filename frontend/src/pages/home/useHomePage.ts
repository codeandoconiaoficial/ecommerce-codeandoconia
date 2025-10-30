import { useEffect, useState } from 'react';
import { useProductsStore } from '@/stores';
import { getProducts } from '@/services/products.service';
import { mockExclusiveOffers } from '@/services/__mocks__/products.mock';
import type { Product } from '@/types';

export const useHomePage = () => {
  const { setProducts, setStatus } = useProductsStore();
  const [exclusiveOffers] = useState<Product[]>(mockExclusiveOffers);
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        setIsLoading(true);
        setStatus('loading');
        const products = await getProducts({ category: 'Electrónicos' });
        setFeaturedProducts(products.slice(0, 4));
        setProducts(products);
        setStatus('idle');
      } catch (error) {
        console.error('Error loading featured products:', error);
        setStatus('error');
      } finally {
        setIsLoading(false);
      }
    };

    loadFeatured();
  }, [setProducts, setStatus]);

  return {
    exclusiveOffers,
    featuredProducts,
    isLoading,
  };
};
