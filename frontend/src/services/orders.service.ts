import type { Order, ID, User, CartItem, Address, PaymentIntent } from './types';

export const createOrder = async (payload: {
  user: User;
  items: CartItem[];
  address: Address;
  payment: PaymentIntent;
  total: number;
}): Promise<Order> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    id: 'order-' + Date.now(),
    userId: payload.user.id,
    items: payload.items,
    address: payload.address,
    total: payload.total,
    payment: payload.payment,
    status: 'created',
    tracking: [
      { checkpoint: 'Pedido creado', date: new Date().toISOString() },
      { checkpoint: 'Pago confirmado', date: new Date().toISOString() },
    ],
  };
};

export const getOrderById = async (_id: ID): Promise<Order> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  const now = new Date();
  const minutesAgo = (m: number) => new Date(now.getTime() - m * 60000).toISOString();

  return {
    id: _id,
    userId: 'user-1',
    items: [
      { productId: 'p-1', title: 'Producto 1', price: 10000, qty: 1 },
      { productId: 'p-2', title: 'Producto 2', price: 25000, qty: 2 },
    ],
    address: {
      street: 'Av. Siempre Viva',
      number: '742',
      city: 'Springfield',
      province: 'BA',
      country: 'Argentina',
      postalCode: '0000',
    },
    total: 60000,
    payment: {
      id: 'pm-' + _id,
      method: 'MercadoPago',
      status: 'approved',
      redirectUrl: 'https://www.mercadopago.com.ar/mock/' + _id,
    },
    status: 'shipped',
    tracking: [
      { checkpoint: 'Pedido creado', date: minutesAgo(120) },
      { checkpoint: 'Pago confirmado', date: minutesAgo(90) },
      { checkpoint: 'Preparando despacho', date: minutesAgo(45) },
      { checkpoint: 'Enviado', date: minutesAgo(15) },
    ],
  };
};
