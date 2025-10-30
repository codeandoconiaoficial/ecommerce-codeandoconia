import { renderHook, waitFor } from '@testing-library/react';
import { useCheckoutShippingPage } from '@/pages/checkout/useCheckoutShippingPage';
import * as shippingService from '@/services/shipping.service';
import { useAuthStore, useCartStore } from '@/stores';

describe('useCheckoutShippingPage', () => {
  beforeEach(() => {
    jest.spyOn(shippingService, 'autocompleteAddress').mockResolvedValue([
      {
        street: 'Av. Corrientes',
        number: '1',
        city: 'CABA',
        province: 'CABA',
        country: 'Argentina',
        postalCode: '1000',
      },
    ]);
    jest.spyOn(shippingService, 'quoteShipment').mockResolvedValue({
      carrier: 'CorreoArgentino',
      cost: 2000,
      etaDays: 3,
    });

    const auth = useAuthStore.getState();
    useAuthStore.setState({
      ...auth,
      user: {
        id: '1',
        name: 'U',
        email: 'u@u.com',
        addresses: [
          { street: 'Av. Corrientes', number: '1', city: 'CABA', province: 'CABA', country: 'Argentina', postalCode: '1000' },
        ],
      },
    });

    const cart = useCartStore.getState();
    useCartStore.setState({
      ...cart,
      items: { '1': { productId: '1', title: 'A', price: 1000, qty: 1 } },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('prefills address and quotes shipment, updating shipping cost', async () => {
    const { result } = renderHook(() => useCheckoutShippingPage());

    await waitFor(() => expect(result.current.selectedAddress).not.toBeNull());
    await waitFor(() => expect(result.current.quote?.cost).toBe(2000));
    expect(useCartStore.getState().shippingCost).toBe(2000);
  });
});


