import { Box, Button, Container, List, ListItem, ListItemText, TextField, Typography } from '@mui/material';
import { useCheckoutShippingPage } from './useCheckoutShippingPage';

export const CheckoutShippingPage = (): JSX.Element => {
  const { query, setQuery, suggestions, selectedAddress, setSelectedAddress, quote, loading } =
    useCheckoutShippingPage();

  return (
    <Container maxWidth="sm" sx={{ py: 2 }}>
      <Typography component="h1" variant="h5" sx={{ mb: 2 }}>
        Datos de envío
      </Typography>
      <TextField
        label="Buscar dirección"
        placeholder="Calle y número"
        fullWidth
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        sx={{ mb: 2 }}
      />
      <List dense>
        {suggestions.map((addr) => (
          <ListItem
            key={`${addr.street}-${addr.number}`}
            button
            selected={selectedAddress?.street === addr.street && selectedAddress?.number === addr.number}
            onClick={() => setSelectedAddress(addr)}
          >
            <ListItemText
              primary={`${addr.street} ${addr.number}`}
              secondary={`${addr.city}, ${addr.province}, ${addr.country} (${addr.postalCode})`}
            />
          </ListItem>
        ))}
      </List>
      {selectedAddress && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="subtitle1">Dirección seleccionada</Typography>
          <Typography variant="body2" color="text.secondary">
            {selectedAddress.street} {selectedAddress.number} - {selectedAddress.city} ({selectedAddress.postalCode})
          </Typography>
        </Box>
      )}
      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle1">Cotización</Typography>
        <Typography variant="body2" color="text.secondary">
          {loading ? 'Calculando envío...' : quote ? `Carrier: ${quote.carrier} - Costo: $${quote.cost} - ETA: ${quote.etaDays} días` : 'Selecciona una dirección para cotizar'}
        </Typography>
      </Box>
      <Button variant="contained" color="primary" sx={{ mt: 3 }} disabled={!selectedAddress || loading} href="/cart">
        Continuar
      </Button>
    </Container>
  );
};


