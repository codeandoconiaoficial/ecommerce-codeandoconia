import { useMemo, useCallback } from 'react';
import { useAuthStore, useCartStore } from '@/stores';
import { createOrder } from '@/services/orders.service';
import { createPaymentIntentMP } from '@/services/payment.service';
import type { Address, CartItem, User } from '@/types';

export interface CartViewItem {
  readonly productId: string;
  readonly title: string;
  readonly price: number;
  readonly qty: number;
  readonly total: number;
}

export const useCartPage = () => {
  const itemsRecord = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);
  const shippingCost = useCartStore((state) => state.shippingCost);
  const total = useCartStore((state) => state.total);
  const removeItem = useCartStore((state) => state.removeItem);
  const setQty = useCartStore((state) => state.setQty);
  const clearCart = useCartStore((state) => state.clearCart);
  const setShippingCost = useCartStore((state) => state.setShippingCost);
  const user = useAuthStore((state) => state.user);

  const items = useMemo<CartViewItem[]>(() => {
    return Object.values(itemsRecord).map((item) => ({
      productId: item.productId,
      title: item.title,
      price: item.price,
      qty: item.qty,
      total: item.price * item.qty,
    }));
  }, [itemsRecord]);

  const isEmpty = items.length === 0;

  const updateQty = useCallback(
    (productId: string, qty: number) => {
      const parsedQty = Number.isNaN(qty) ? 1 : Math.max(1, qty);
      setQty(productId, parsedQty);
    },
    [setQty]
  );

  const updateShipping = useCallback(
    (value: number) => {
      setShippingCost(Math.max(0, value));
    },
    [setShippingCost]
  );

  const startCheckout = useCallback(async (): Promise<{ redirectUrl?: string; orderId: string } | null> => {
    const cartItems: CartItem[] = Object.values(itemsRecord);
    if (cartItems.length === 0) return null;

    const currentUser: User =
      user ?? {
        id: 'guest',
        name: 'Invitado',
        email: 'guest@example.com',
        addresses: [],
      };

    const address: Address = currentUser.addresses[0] ?? {
        street: 'Av. Corrientes',
        number: '1',
        city: 'CABA',
        province: 'CABA',
        country: 'Argentina',
        postalCode: '1000',
      };

    const payment = await createPaymentIntentMP(total);
    const order = await createOrder({
      user: currentUser,
      items: cartItems,
      address,
      payment,
      total,
    });

    return { redirectUrl: payment.redirectUrl, orderId: order.id };
  }, [itemsRecord, total, user]);

  return {
    items,
    subtotal,
    shippingCost,
    total,
    isEmpty,
    removeItem,
    updateQty,
    clearCart,
    updateShipping,
    startCheckout,
  };
};
