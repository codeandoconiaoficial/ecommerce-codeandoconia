import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Product } from '@/types';
import { getProductBySlug } from '@/services/products.service';

export const useProductDetailPage = () => {
  const { category, slug } = useParams<{ category: string; slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProduct = async () => {
      if (!category || !slug) {
        setError('Categoría o slug no proporcionado');
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError(null);
        const productData = await getProductBySlug(category, slug);
        setProduct(productData);
      } catch (err) {
        setError('Producto no encontrado');
      } finally {
        setIsLoading(false);
      }
    };

    loadProduct();
  }, [category, slug]);

  return { product, isLoading, error };
};
