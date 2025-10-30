import { Box, CircularProgress, Container, Typography } from '@mui/material';
import { OrderTimeline } from '@/shared-components/OrderTimeline';
import { useCheckoutTrackingPage } from './useCheckoutTrackingPage';

export const CheckoutTrackingPage = (): JSX.Element => {
  const { orderId, order, loading, error } = useCheckoutTrackingPage();

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
        Seguimiento de tu compra
      </Typography>
      {orderId && (
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 2 }}>
          Pedido: {orderId}
        </Typography>
      )}

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress size={24} />
        </Box>
      )}

      {error && (
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      )}

      {order && (
        <Box>
          <Typography variant="body2" sx={{ mb: 1 }}>
            Estado: {order.status}
          </Typography>
          <OrderTimeline tracking={order.tracking} />
        </Box>
      )}
    </Container>
  );
};
