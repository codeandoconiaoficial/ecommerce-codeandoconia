import { act, fireEvent, screen, waitFor } from '@testing-library/react';
import { ProductDetailPage } from '@/pages/products/ProductDetailPage';
import { render } from '../test-utils';
import { useCartStore, useUIStore } from '@/stores';
import { decrementProductStock } from '@/services/products.service';

const mockNavigate = jest.fn();
const mockUseProductDetailPage = jest.fn();

jest.mock('@/pages/products/useProductDetailPage', () => ({
  useProductDetailPage: () => mockUseProductDetailPage(),
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}));

jest.mock('@/services/products.service', () => ({
  decrementProductStock: jest.fn(),
}));

const product = {
  id: '1',
  title: 'Producto Test',
  description: 'Descripción',
  price: 2500,
  condition: 'new' as const,
  images: [{ id: '1', url: 'https://picsum.photos/seed/test/400/300', alt: 'Producto Test' }],
  stock: 7,
  category: 'Electrónicos',
};

describe('ProductDetailPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    const { addItem, removeItem, setQty, clearCart, computeTotals, setShippingCost } =
      useCartStore.getState();
    useCartStore.setState({
      items: {},
      subtotal: 0,
      shippingCost: 0,
      total: 0,
      addItem,
      removeItem,
      setQty,
      clearCart,
      computeTotals,
      setShippingCost,
    });
    const uiState = useUIStore.getState();
    useUIStore.setState({
      ...uiState,
      toast: { open: false, message: '', severity: 'info' },
      showToast: jest.fn(),
    });
  });

  it('renders loading state', () => {
    mockUseProductDetailPage.mockReturnValue({
      product: null,
      isLoading: true,
      error: null,
    });

    render(<ProductDetailPage />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders error state with navigation button', () => {
    mockUseProductDetailPage.mockReturnValue({
      product: null,
      isLoading: false,
      error: 'Producto no encontrado',
    });

    render(<ProductDetailPage />);

    fireEvent.click(screen.getByRole('button', { name: /volver a productos/i }));

    expect(mockNavigate).toHaveBeenCalledWith('/products');
  });

  it('renders product information and handles back navigation', () => {
    mockUseProductDetailPage.mockReturnValue({
      product,
      isLoading: false,
      error: null,
    });

    render(<ProductDetailPage />);

    expect(screen.getByRole('heading', { name: /producto test/i })).toBeInTheDocument();
    expect(screen.getByText(/agregar al carrito/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^volver$/i }));

    expect(mockNavigate).toHaveBeenCalledWith(-1);
  });

  it('replaces image with placeholder on error', () => {
    mockUseProductDetailPage.mockReturnValue({
      product,
      isLoading: false,
      error: null,
    });

    render(<ProductDetailPage />);

    const image = screen.getByRole('img', { name: /producto test/i }) as HTMLImageElement;
    fireEvent.error(image);

    expect(image.getAttribute('src')).toContain('data:image/svg+xml');
  });

  it('adds product to cart when clicking the CTA', async () => {
    mockUseProductDetailPage.mockReturnValue({
      product,
      isLoading: false,
      error: null,
    });

    const mockDecrement = decrementProductStock as jest.MockedFunction<
      typeof decrementProductStock
    >;
    mockDecrement.mockResolvedValue({ ...product, stock: product.stock - 3 });

    render(<ProductDetailPage />);

    await act(async () => {
      fireEvent.change(screen.getByLabelText(/cantidad/i), { target: { value: '3' } });
    });

    await act(async () => {
      fireEvent.click(screen.getByText(/agregar al carrito/i));
    });

    await waitFor(() => {
      expect(mockDecrement).toHaveBeenCalledWith(product.id, 3);
    });

    const cartState = useCartStore.getState();
    expect(cartState.items[product.id]).toMatchObject({
      productId: product.id,
      qty: 3,
      price: product.price,
    });
    expect(cartState.subtotal).toBe(product.price * 3);
    expect(cartState.total).toBe(cartState.subtotal + cartState.shippingCost);
  });

  it('shows warning toast when desired quantity exceeds stock', async () => {
    mockUseProductDetailPage.mockReturnValue({
      product: { ...product, stock: 2 },
      isLoading: false,
      error: null,
    });

    render(<ProductDetailPage />);

    await act(async () => {
      fireEvent.change(screen.getByLabelText(/cantidad/i), { target: { value: '5' } });
    });

    const showToast = useUIStore.getState().showToast as jest.Mock;
    expect(showToast).toHaveBeenCalledWith('No hay suficiente stock disponible', 'warning');
    expect((screen.getByLabelText(/cantidad/i) as HTMLInputElement).value).toBe('2');
  });

  it('disables purchasing controls when stock is zero', () => {
    mockUseProductDetailPage.mockReturnValue({
      product: { ...product, stock: 0 },
      isLoading: false,
      error: null,
    });

    render(<ProductDetailPage />);

    const addButton = screen.getByRole('button', { name: /agregar al carrito/i });
    const quantityInput = screen.getByLabelText(/cantidad/i) as HTMLInputElement;

    expect(addButton).toBeDisabled();
    expect(quantityInput).toBeDisabled();
    expect(quantityInput.value).toBe('0');
  });

  it('allows consecutive additions until stock is exhausted and then disables the CTA', async () => {
    mockUseProductDetailPage.mockReturnValue({
      product,
      isLoading: false,
      error: null,
    });

    const mockDecrement = decrementProductStock as jest.MockedFunction<
      typeof decrementProductStock
    >;

    let currentStock = product.stock;
    mockDecrement.mockImplementation(async (_id, qty) => {
      if (qty > currentStock) {
        throw new Error('Insufficient stock');
      }
      currentStock -= qty;
      return { ...product, stock: currentStock };
    });

    render(<ProductDetailPage />);

    const quantityInput = screen.getByLabelText(/cantidad/i) as HTMLInputElement;
    const addButton = screen.getByRole('button', { name: /agregar al carrito/i });

    await act(async () => {
      fireEvent.change(quantityInput, { target: { value: '3' } });
    });
    expect(quantityInput.value).toBe('3');

    await act(async () => {
      fireEvent.click(addButton);
    });
    await waitFor(() => expect(mockDecrement).toHaveBeenCalledTimes(1));
    expect(useCartStore.getState().items[product.id].qty).toBe(3);
    expect(quantityInput.value).toBe('3');

    await act(async () => {
      fireEvent.click(addButton);
    });
    await waitFor(() => expect(mockDecrement).toHaveBeenCalledTimes(2));
    expect(useCartStore.getState().items[product.id].qty).toBe(6);
    expect(quantityInput.value).toBe('1');

    await act(async () => {
      fireEvent.click(addButton);
    });
    await waitFor(() => expect(mockDecrement).toHaveBeenCalledTimes(3));
    expect(useCartStore.getState().items[product.id].qty).toBe(7);
    expect(quantityInput.value).toBe('0');
    expect(addButton).toBeDisabled();
  });
});
