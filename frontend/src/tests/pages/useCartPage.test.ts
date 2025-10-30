import { renderHook, act } from '@testing-library/react';
import { useCartPage } from '@/pages/cart/useCartPage';
import { useCartStore } from '@/stores';
import * as paymentService from '@/services/payment.service';
import * as ordersService from '@/services/orders.service';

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

describe('useCartPage', () => {
  beforeEach(() => {
    resetCartStore();
    useCartStore.setState((state) => ({
      ...state,
      items: {
        '1': { productId: '1', title: 'Producto A', price: 1000, qty: 2 },
        '2': { productId: '2', title: 'Producto B', price: 500, qty: 1 },
      },
      subtotal: 2500,
      shippingCost: 300,
      total: 2800,
    }));
  });

  afterEach(() => {
    resetCartStore();
  });

  it('transforms items from store into view model', () => {
    const { result } = renderHook(() => useCartPage());

    expect(result.current.items).toHaveLength(2);
    expect(result.current.items[0]).toMatchObject({
      productId: '1',
      title: 'Producto A',
      total: 2000,
    });
    expect(result.current.subtotal).toBe(2500);
    expect(result.current.total).toBe(2800);
    expect(result.current.isEmpty).toBe(false);
  });

  it('updates quantity enforcing minimum of 1', () => {
    const { result } = renderHook(() => useCartPage());

    act(() => result.current.updateQty('1', 5));
    expect(useCartStore.getState().items['1']?.qty).toBe(5);

    act(() => result.current.updateQty('1', 0));
    expect(useCartStore.getState().items['1']?.qty).toBe(1);
  });

  it('updates shipping cost and recomputes total', () => {
    const { result } = renderHook(() => useCartPage());

    act(() => result.current.updateShipping(450));
    expect(useCartStore.getState().shippingCost).toBe(450);
    expect(useCartStore.getState().total).toBe(
      useCartStore.getState().subtotal + useCartStore.getState().shippingCost
    );
  });

  it('removes items and clears cart', () => {
    const { result } = renderHook(() => useCartPage());

    act(() => result.current.removeItem('1'));
    expect(useCartStore.getState().items['1']).toBeUndefined();

    act(() => result.current.clearCart());
    expect(Object.keys(useCartStore.getState().items)).toHaveLength(0);
    expect(useCartStore.getState().total).toBe(0);
  });

  it('startCheckout returns redirectUrl and orderId', async () => {
    jest.spyOn(paymentService, 'createPaymentIntentMP').mockResolvedValue({
      id: 'pm-1',
      method: 'MercadoPago',
      status: 'created',
      redirectUrl: 'https://mp/redirect',
    });
    jest.spyOn(ordersService, 'createOrder').mockResolvedValue({
      id: 'order-1',
      userId: 'u1',
      items: Object.values(useCartStore.getState().items),
      address: {
        street: 'S',
        number: '1',
        city: 'C',
        province: 'P',
        country: 'AR',
        postalCode: '0000',
      },
      total: useCartStore.getState().total,
      payment: { id: 'pm-1', method: 'MercadoPago', status: 'created' },
      status: 'created',
      tracking: [],
    });

    const { result } = renderHook(() => useCartPage());
    const res = await result.current.startCheckout();
    expect(res).toEqual({ redirectUrl: 'https://mp/redirect', orderId: 'order-1' });
  });
});
