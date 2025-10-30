import { fireEvent, screen, waitFor } from '@testing-library/react';
import { render } from '../test-utils';
import { CheckoutShippingPage } from '@/pages/checkout/CheckoutShippingPage';
import * as shippingService from '@/services/shipping.service';

describe('CheckoutShippingPage', () => {
  it('busca direcciones y permite seleccionar una', async () => {
    jest.spyOn(shippingService, 'autocompleteAddress').mockResolvedValue([
      { street: 'Av. Corrientes', number: '1', city: 'CABA', province: 'CABA', country: 'Argentina', postalCode: '1000' },
    ]);
    jest.spyOn(shippingService, 'quoteShipment').mockResolvedValue({
      carrier: 'CorreoArgentino',
      cost: 1500,
      etaDays: 5,
    });

    render(<CheckoutShippingPage />);

    fireEvent.change(screen.getByLabelText(/buscar dirección/i), { target: { value: 'Av.' } });

    await waitFor(() => expect(screen.getByText(/av\. corrientes 1/i)).toBeInTheDocument());

    fireEvent.click(screen.getByText(/av\. corrientes 1/i));

    await waitFor(() => expect(screen.getByText(/carrier: correoargentino/i)).toBeInTheDocument());
  });
});


