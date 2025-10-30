import type { Address, ShipmentQuote, CartItem } from './types';

export const autocompleteAddress = async (query: string): Promise<Address[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (!query || query.length < 3) return [];
  return [
    {
      street: 'Av. Corrientes',
      number: '1234',
      city: 'Buenos Aires',
      province: 'CABA',
      country: 'Argentina',
      postalCode: '1010',
    },
  ];
};

export const quoteShipment = async (
  _address: Address,
  items: CartItem[]
): Promise<ShipmentQuote> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  const totalItems = items.reduce((acc, item) => acc + item.qty, 0);
  const baseCost = 1500;
  const additionalCost = totalItems * 200;
  return {
    carrier: 'CorreoArgentino',
    cost: baseCost + additionalCost,
    etaDays: 5,
  };
};
