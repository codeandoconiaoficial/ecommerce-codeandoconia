import { create } from 'zustand';
import type { CartItem } from '@/types';

export interface CartState {
  items: Record<string, CartItem>;
  subtotal: number;
  shippingCost: number;
  total: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  computeTotals: () => void;
  setShippingCost: (cost: number) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: {},
  subtotal: 0,
  shippingCost: 0,
  total: 0,
  addItem: (item) => {
    const items = get().items;
    const existingItem = items[item.productId];
    const newQty = existingItem ? existingItem.qty + item.qty : item.qty;
    set({
      items: {
        ...items,
        [item.productId]: { ...item, qty: newQty },
      },
    });
    get().computeTotals();
  },
  removeItem: (productId) => {
    const items = { ...get().items };
    delete items[productId];
    set({ items });
    get().computeTotals();
  },
  setQty: (productId, qty) => {
    const items = { ...get().items };
    if (items[productId]) {
      items[productId] = { ...items[productId], qty };
      set({ items });
      get().computeTotals();
    }
  },
  clearCart: () => set({ items: {}, subtotal: 0, shippingCost: 0, total: 0 }),
  computeTotals: () => {
    const items = get().items;
    const subtotal = Object.values(items).reduce((acc, item) => acc + item.price * item.qty, 0);
    const shippingCost = get().shippingCost;
    const total = subtotal + shippingCost;
    set({ subtotal, total });
  },
  setShippingCost: (cost) => {
    set({ shippingCost: cost });
    get().computeTotals();
  },
}));
