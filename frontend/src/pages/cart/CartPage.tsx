import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material';
import { Delete } from '@mui/icons-material';
import { formatCurrency } from '@/utils/formatCurrency';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores';
import { useCartPage } from './useCartPage';
import type { ChangeEvent } from 'react';

export const CartPage = (): JSX.Element => {
  const navigate = useNavigate();
  const user = useAuthStore((s) => s.user);
  const {
    items,
    subtotal,
    shippingCost,
    total,
    isEmpty,
    removeItem,
    updateQty,
    clearCart,
    updateShipping,
  } = useCartPage();

  if (isEmpty) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Typography variant="h4" align="center" gutterBottom>
          Tu carrito está vacío
        </Typography>
        <Typography variant="body1" color="text.secondary" align="center">
          Agrega productos para continuar con tu compra.
        </Typography>
      </Container>
    );
  }

  const handleQtyChange = (productId: string) => (event: ChangeEvent<HTMLInputElement>) => {
    updateQty(productId, Number(event.target.value));
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5" component="h1">
                  Carrito
                </Typography>
                <Button color="secondary" onClick={clearCart}>
                  Vaciar carrito
                </Button>
              </Box>
              <List disablePadding>
                {items.map((item) => (
                  <ListItem key={item.productId} sx={{ alignItems: 'flex-start' }}>
                    <ListItemText
                      primary={
                        <Box display="flex" justifyContent="space-between" alignItems="center">
                          <Typography variant="subtitle1" fontWeight={600}>
                            {item.title}
                          </Typography>
                          <Typography variant="subtitle1" color="primary">
                            {formatCurrency(item.total)}
                          </Typography>
                        </Box>
                      }
                      secondary={
                        <Box mt={1} display="flex" gap={2} alignItems="center">
                          <Typography variant="body2" color="text.secondary">
                            Precio: {formatCurrency(item.price)}
                          </Typography>
                          <TextField
                            type="number"
                            label="Cantidad"
                            size="small"
                            value={item.qty}
                            onChange={handleQtyChange(item.productId)}
                            inputProps={{ min: 1 }}
                          />
                        </Box>
                      }
                    />
                    <ListItemSecondaryAction>
                      <IconButton
                        edge="end"
                        aria-label={`Eliminar ${item.title}`}
                        onClick={() => removeItem(item.productId)}
                      >
                        <Delete />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Typography variant="h6">Resumen</Typography>
              <Box display="flex" justifyContent="space-between">
                <Typography color="text.secondary">Subtotal</Typography>
                <Typography>{formatCurrency(subtotal)}</Typography>
              </Box>
              <TextField
                label="Costo de envío"
                type="number"
                value={shippingCost}
                onChange={(event) => updateShipping(Number(event.target.value))}
                inputProps={{ min: 0 }}
              />
              <Divider />
              <Box display="flex" justifyContent="space-between">
                <Typography variant="subtitle1" fontWeight={700}>
                  Total
                </Typography>
                <Typography variant="subtitle1" fontWeight={700} color="primary">
                  {formatCurrency(total)}
                </Typography>
              </Box>
              <Button
                variant="contained"
                color="primary"
                size="large"
                onClick={async () => {
                  if (!user) {
                    navigate('/login');
                    return;
                  }
                  navigate('/checkout/shipping');
                }}
              >
                Proceder al pago
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};
