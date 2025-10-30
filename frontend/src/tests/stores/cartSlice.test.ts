import { useCartStore } from '@/stores/cartSlice';
import type { CartItem } from '@/types';

describe('cartSlice', () => {
  beforeEach(() => {
    useCartStore.setState({
      items: {},
      subtotal: 0,
      shippingCost: 0,
      total: 0,
    });
  });

  it('initial state is correct', () => {
    const state = useCartStore.getState();
    expect(Object.keys(state.items).length).toBe(0);
    expect(state.subtotal).toBe(0);
    expect(state.total).toBe(0);
  });

  it('addItem adds product to cart', () => {
    const item: CartItem = {
      productId: '1',
      title: 'Test',
      price: 1000,
      qty: 1,
    };

    useCartStore.getState().addItem(item);

    const state = useCartStore.getState();
    expect(state.items['1']).toEqual(item);
    expect(state.subtotal).toBe(1000);
  });

  it('addItem increases qty if product already exists', () => {
    const item: CartItem = {
      productId: '1',
      title: 'Test',
      price: 1000,
      qty: 1,
    };

    useCartStore.getState().addItem(item);
    useCartStore.getState().addItem(item);

    const state = useCartStore.getState();
    expect(state.items['1']?.qty).toBe(2);
    expect(state.subtotal).toBe(2000);
  });

  it('removeItem removes product from cart', () => {
    const item: CartItem = {
      productId: '1',
      title: 'Test',
      price: 1000,
      qty: 1,
    };

    useCartStore.getState().addItem(item);
    useCartStore.getState().removeItem('1');

    const state = useCartStore.getState();
    expect(state.items['1']).toBeUndefined();
  });

  it('setQty updates quantity of existing item', () => {
    const item: CartItem = {
      productId: '1',
      title: 'Test',
      price: 1000,
      qty: 1,
    };

    useCartStore.getState().addItem(item);
    useCartStore.getState().setQty('1', 5);

    const state = useCartStore.getState();
    expect(state.items['1']?.qty).toBe(5);
    expect(state.subtotal).toBe(5000);
  });

  it('clearCart clears all items', () => {
    useCartStore.getState().addItem({
      productId: '1',
      title: 'Test',
      price: 1000,
      qty: 1,
    });
    useCartStore.getState().clearCart();

    const state = useCartStore.getState();
    expect(Object.keys(state.items).length).toBe(0);
    expect(state.subtotal).toBe(0);
  });

  it('setShippingCost updates shipping cost', () => {
    useCartStore.getState().setShippingCost(500);
    expect(useCartStore.getState().shippingCost).toBe(500);
  });
});
