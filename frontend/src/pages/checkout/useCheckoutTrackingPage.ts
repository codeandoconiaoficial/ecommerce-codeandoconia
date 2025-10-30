import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import type { Order, ID } from '@/types';
import { getOrderById } from '@/services/orders.service';

interface UseCheckoutTrackingPage {
  readonly orderId: ID | undefined;
  readonly order: Order | null;
  readonly loading: boolean;
  readonly error: string | null;
}

export const useCheckoutTrackingPage = (): UseCheckoutTrackingPage => {
  const params = useParams();
  const orderId = useMemo(() => params.orderId as ID | undefined, [params.orderId]);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const fetchOrder = async (): Promise<void> => {
      if (!orderId) return;
      setLoading(true);
      setError(null);
      try {
        const data = await getOrderById(orderId);
        if (active) setOrder(data);
      } catch (e) {
        if (active) setError('No se pudo obtener el seguimiento del pedido.');
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchOrder();
    return () => {
      active = false;
    };
  }, [orderId]);

  return { orderId, order, loading, error };
};
