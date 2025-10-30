import type { PaymentIntent, User } from './types';

export const createPaymentIntentMP = async (_total: number): Promise<PaymentIntent> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    id: 'mp-pref-' + Date.now(),
    method: 'MercadoPago',
    status: 'created',
    redirectUrl: 'https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=mock-pref-id',
  };
};

export const createBankTransferIntent = async (
  _total: number,
  _user: User
): Promise<PaymentIntent> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return {
    id: 'transfer-' + Date.now(),
    method: 'Transferencia',
    status: 'created',
  };
};
