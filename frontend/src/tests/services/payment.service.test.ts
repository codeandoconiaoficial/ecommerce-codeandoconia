import * as paymentService from '@/services/payment.service';
import type { User } from '@/types';

describe('payment.service', () => {
  const mockUser: User = {
    id: '1',
    name: 'Test User',
    email: 'test@test.com',
    addresses: [],
  };

  describe('createPaymentIntentMP', () => {
    it('creates payment intent for MercadoPago', async () => {
      const result = await paymentService.createPaymentIntentMP(15999.99);
      expect(result.method).toBe('MercadoPago');
      expect(result.id).toBeDefined();
      expect(result.redirectUrl).toBeDefined();
    });
  });

  describe('createBankTransferIntent', () => {
    it('creates bank transfer intent', async () => {
      const result = await paymentService.createBankTransferIntent(15999.99, mockUser);
      expect(result.method).toBe('Transferencia');
      expect(result.id).toBeDefined();
    });
  });
});
