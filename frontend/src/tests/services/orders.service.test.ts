import * as ordersService from '@/services/orders.service';
import type { User, CartItem, PaymentIntent } from '@/types';

describe('orders.service', () => {
  const mockUser: User = {
    id: '1',
    name: 'Test User',
    email: 'test@test.com',
    addresses: [],
  };

  const mockItems: CartItem[] = [{ productId: '1', title: 'Product 1', price: 1000, qty: 2 }];

  const mockAddress = {
    street: 'Test St',
    number: '123',
    city: 'Buenos Aires',
    province: 'CABA',
    country: 'Argentina',
    postalCode: '1010',
  };

  const mockPayment: PaymentIntent = {
    id: 'payment-1',
    method: 'MercadoPago',
    status: 'created',
  };

  describe('createOrder', () => {
    it('creates order successfully', async () => {
      const result = await ordersService.createOrder({
        user: mockUser,
        items: mockItems,
        address: mockAddress,
        payment: mockPayment,
        total: 2000,
      });

      expect(result.id).toBeDefined();
      expect(result.userId).toBe(mockUser.id);
      expect(result.items).toEqual(mockItems);
      expect(result.address).toEqual(mockAddress);
      expect(result.payment).toEqual(mockPayment);
      expect(result.status).toBe('created');
      expect(result.tracking).toBeDefined();
    });
  });

  describe('getOrderById', () => {
    it('returns order with expected tracking information', async () => {
      const result = await ordersService.getOrderById('order-123');

      expect(result.id).toBe('order-123');
      expect(result.tracking).toHaveLength(4);
      expect(result.payment.redirectUrl).toContain('order-123');
    });

    it('produces tracking timestamps in chronological order', async () => {
      const result = await ordersService.getOrderById('order-456');

      const timestamps = result.tracking?.map((event) => new Date(event.date).getTime()) ?? [];
      const sorted = [...timestamps].sort((a, b) => a - b);

      expect(timestamps).toEqual(sorted);
    });
  });
});
