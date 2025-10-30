import * as shippingService from '@/services/shipping.service';
import type { CartItem } from '@/types';

describe('shipping.service', () => {
  describe('autocompleteAddress', () => {
    it('returns empty array for short query', async () => {
      const result = await shippingService.autocompleteAddress('ab');
      expect(result).toEqual([]);
    });

    it('returns addresses for valid query', async () => {
      const result = await shippingService.autocompleteAddress('Av. Corrientes');
      expect(result.length).toBeGreaterThan(0);
      expect(result[0]).toHaveProperty('street');
      expect(result[0]).toHaveProperty('city');
    });
  });

  describe('quoteShipment', () => {
    it('calculates shipment quote', async () => {
      const address = {
        street: 'Test St',
        number: '123',
        city: 'Buenos Aires',
        province: 'CABA',
        country: 'Argentina',
        postalCode: '1010',
      };
      const items: CartItem[] = [{ productId: '1', title: 'Test', price: 1000, qty: 2 }];

      const quote = await shippingService.quoteShipment(address, items);
      expect(quote).toHaveProperty('carrier');
      expect(quote).toHaveProperty('cost');
      expect(quote).toHaveProperty('etaDays');
      expect(quote.carrier).toBe('CorreoArgentino');
    });
  });
});
