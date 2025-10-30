import { renderHook, waitFor } from '@testing-library/react';
import { useProductDetailPage } from '@/pages/products/useProductDetailPage';
import { getProductBySlug } from '@/services/products.service';

jest.mock('react-router-dom', () => ({
  useParams: jest.fn(),
}));

jest.mock('@/services/products.service');

import * as ReactRouterDom from 'react-router-dom';
const mockUseParams = ReactRouterDom.useParams as unknown as jest.Mock;
const mockGetProductBySlug = getProductBySlug as jest.MockedFunction<typeof getProductBySlug>;

describe('useProductDetailPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseParams.mockReturnValue({ category: 'test', slug: 'product' });
  });

  it('returns product data when found', async () => {
    const product = {
      id: '1',
      title: 'Product',
      description: 'desc',
      price: 100,
      condition: 'new' as const,
      images: [],
      stock: 5,
      category: 'Category',
    };
    mockGetProductBySlug.mockResolvedValue(product);

    const { result } = renderHook(() => useProductDetailPage());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.product).toEqual(product);
      expect(result.current.error).toBeNull();
    });
  });

  it('sets error when params are missing', async () => {
    mockUseParams.mockReturnValue({ category: undefined, slug: undefined });

    const { result } = renderHook(() => useProductDetailPage());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe('Categoría o slug no proporcionado');
    });
  });

  it('handles service rejection gracefully', async () => {
    mockGetProductBySlug.mockRejectedValue(new Error('not found'));

    const { result } = renderHook(() => useProductDetailPage());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe('Producto no encontrado');
      expect(result.current.product).toBeNull();
    });
  });
});
