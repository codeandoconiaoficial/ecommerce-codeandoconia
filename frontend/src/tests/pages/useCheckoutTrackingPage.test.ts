import { renderHook, waitFor } from '@testing-library/react';
import { useCheckoutTrackingPage } from '@/pages/checkout/useCheckoutTrackingPage';
import { getOrderById } from '@/services/orders.service';
import type { Order } from '@/types';

jest.mock('react-router-dom', () => ({
  useParams: jest.fn(),
}));

jest.mock('@/services/orders.service', () => ({
  getOrderById: jest.fn(),
}));

import * as ReactRouterDom from 'react-router-dom';
const useParamsMock = ReactRouterDom.useParams as unknown as jest.Mock;
const getOrderByIdMock = getOrderById as jest.MockedFunction<typeof getOrderById>;

describe('useCheckoutTrackingPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns default state when orderId param is missing', async () => {
    useParamsMock.mockReturnValue({});

    const { result } = renderHook(() => useCheckoutTrackingPage());

    expect(result.current.orderId).toBeUndefined();
    expect(result.current.order).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(getOrderByIdMock).not.toHaveBeenCalled();
  });

  it('fetches order data when orderId is present', async () => {
    const order: Order = {
      id: 'order-10',
      userId: 'user-1',
      items: [],
      address: {
        street: 'Calle Falsa',
        number: '123',
        city: 'Springfield',
        province: 'BA',
        country: 'Argentina',
        postalCode: '0000',
      },
      total: 1000,
      payment: {
        id: 'pm-1',
        method: 'MercadoPago',
        status: 'approved',
      },
      status: 'shipped',
      tracking: [],
    };

    useParamsMock.mockReturnValue({ orderId: order.id });
    getOrderByIdMock.mockResolvedValue(order);

    const { result } = renderHook(() => useCheckoutTrackingPage());

    await waitFor(() => expect(result.current.order).toEqual(order));

    expect(getOrderByIdMock).toHaveBeenCalledWith(order.id);
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  it('sets error when fetching order fails', async () => {
    useParamsMock.mockReturnValue({ orderId: 'order-error' });
    getOrderByIdMock.mockRejectedValue(new Error('boom'));

    const { result } = renderHook(() => useCheckoutTrackingPage());

    await waitFor(() =>
      expect(result.current.error).toBe('No se pudo obtener el seguimiento del pedido.')
    );

    expect(result.current.order).toBeNull();
    expect(result.current.loading).toBe(false);
  });
});
