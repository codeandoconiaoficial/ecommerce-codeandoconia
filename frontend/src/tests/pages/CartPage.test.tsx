import { fireEvent, screen, waitFor } from '@testing-library/react';
import { CartPage } from '@/pages/cart/CartPage';
import { render } from '../test-utils';
import { useCartStore } from '@/stores';

const resetCartStore = () => {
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
};

describe('CartPage', () => {
  beforeEach(() => {
    resetCartStore();
  });

  afterEach(() => {
    resetCartStore();
  });

  it('renders empty cart message when there are no items', () => {
    render(<CartPage />);
    expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
  });

  it('renders items and updates totals when quantity changes', async () => {
    useCartStore.setState((state) => ({
      ...state,
      items: {
        '1': { productId: '1', title: 'Producto A', price: 1000, qty: 1 },
      },
      subtotal: 1000,
      shippingCost: 0,
      total: 1000,
    }));

    render(<CartPage />);

    expect(screen.getByText(/producto a/i)).toBeInTheDocument();

    const qtyField = screen.getByLabelText(/cantidad/i) as HTMLInputElement;
    fireEvent.change(qtyField, { target: { value: '3' } });

    await waitFor(() => {
      expect(useCartStore.getState().items['1']?.qty).toBe(3);
    });

    expect((screen.getByLabelText(/cantidad/i) as HTMLInputElement).value).toBe('3');
    expect(useCartStore.getState().total).toBe(3000);
  });

  it('allows removing items', async () => {
    useCartStore.setState((state) => ({
      ...state,
      items: {
        '1': { productId: '1', title: 'Producto A', price: 1000, qty: 1 },
      },
      subtotal: 1000,
      shippingCost: 0,
      total: 1000,
    }));

    render(<CartPage />);

    fireEvent.click(screen.getByLabelText(/eliminar producto a/i));

    await waitFor(() => {
      expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
    });

    resetCartStore();
  });

  it('allows clearing the cart', async () => {
    useCartStore.setState((state) => ({
      ...state,
      items: {
        '1': { productId: '1', title: 'Producto A', price: 1000, qty: 1 },
        '2': { productId: '2', title: 'Producto B', price: 500, qty: 2 },
      },
      subtotal: 2000,
      shippingCost: 0,
      total: 2000,
    }));

    render(<CartPage />);
    fireEvent.click(screen.getByRole('button', { name: /vaciar carrito/i }));

    await waitFor(() => {
      expect(screen.getByText(/tu carrito está vacío/i)).toBeInTheDocument();
    });
  });

  it('updates shipping cost and reflects total', async () => {
    useCartStore.setState((state) => ({
      ...state,
      items: {
        '1': { productId: '1', title: 'Producto A', price: 1000, qty: 1 },
      },
      subtotal: 1000,
      shippingCost: 0,
      total: 1000,
    }));

    render(<CartPage />);

    const shippingField = screen.getByLabelText(/costo de envío/i);
    fireEvent.change(shippingField, { target: { value: '250' } });

    await waitFor(() => {
      expect(useCartStore.getState().total).toBe(1250);
    });

    const state = useCartStore.getState();
    expect(state.shippingCost).toBe(250);
    expect(state.total).toBe(1250);
  });
});
