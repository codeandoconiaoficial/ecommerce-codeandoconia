import { screen, fireEvent } from '@testing-library/react';
import { ProductCard } from '@/shared-components/ProductCard';
import { render } from '../test-utils';
import type { Product } from '@/types';

const mockUseNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockUseNavigate,
}));

const mockProduct: Product = {
  id: '1',
  title: 'Test Product',
  description: 'Test Description',
  price: 1000,
  condition: 'new',
  images: [{ id: 'img1', url: '/test.jpg', alt: 'Test' }],
  stock: 10,
  category: 'Test',
};

describe('ProductCard', () => {
  beforeEach(() => {
    mockUseNavigate.mockClear();
  });

  it('renders product title', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Product')).toBeInTheDocument();
  });

  it('renders product description', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  it('renders price', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText(/\$.*1.000/)).toBeInTheDocument();
  });

  it('renders condition badge for new product', () => {
    render(<ProductCard product={mockProduct} />);
    expect(screen.getByText('Nuevo')).toBeInTheDocument();
  });

  it('renders condition badge for used product', () => {
    const usedProduct = { ...mockProduct, condition: 'used' as const };
    render(<ProductCard product={usedProduct} />);
    expect(screen.getByText('Usado')).toBeInTheDocument();
  });

  it('renders product image', () => {
    render(<ProductCard product={mockProduct} />);
    const image = screen.getByAltText('Test');
    expect(image).toBeInTheDocument();
  });

  it('uses placeholder image when no images provided', () => {
    const productWithoutImages = { ...mockProduct, images: [] };
    render(<ProductCard product={productWithoutImages} />);
    const image = screen.getByAltText('Test Product');
    expect(image).toHaveAttribute('src', expect.stringContaining('data:image/svg+xml'));
  });

  it('navigates to product detail when card is clicked', () => {
    render(<ProductCard product={mockProduct} />);
    const card = screen.getByText('Test Product').closest('div')?.parentElement;
    if (card) {
      fireEvent.click(card);
      expect(mockUseNavigate).toHaveBeenCalledWith('/products/test/test-product');
    }
  });

  it('handles image error and replaces with placeholder', () => {
    render(<ProductCard product={mockProduct} />);
    const image = screen.getByAltText('Test') as HTMLImageElement;

    fireEvent.error(image);

    expect(image.src).toContain('data:image/svg+xml');
  });

  it('uses product title as alt text when image alt is not provided', () => {
    const productWithoutAlt = {
      ...mockProduct,
      images: [{ id: 'img1', url: '/test.jpg', alt: '' }],
    };
    render(<ProductCard product={productWithoutAlt} />);
    const image = screen.getByAltText('Test Product');
    expect(image).toBeInTheDocument();
  });
});
