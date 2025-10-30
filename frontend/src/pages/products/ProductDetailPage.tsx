import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  CircularProgress,
  Chip,
  Button,
  Grid,
  CardMedia,
  Paper,
  TextField,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useProductDetailPage } from './useProductDetailPage';
import { formatCurrency } from '@/utils/formatCurrency';
import { useCartStore, useUIStore } from '@/stores';
import { decrementProductStock } from '@/services/products.service';

const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2UwZTBlMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTk5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0bzwvdGV4dD48L3N2Zz4=';

export const ProductDetailPage = (): JSX.Element => {
  const navigate = useNavigate();
  const { product, isLoading, error } = useProductDetailPage();
  const [imageError, setImageError] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const showToast = useUIStore((state) => state.showToast);
  const [currentProduct, setCurrentProduct] = useState(product);
  const [quantity, setQuantity] = useState(1);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (product) {
      setCurrentProduct(product);
      setQuantity(product.stock > 0 ? 1 : 0);
      setImageError(product.images[0]?.url === undefined);
    }
  }, [product]);

  const handleImageError = (): void => {
    if (!imageError) {
      setImageError(true);
    }
  };

  const handleQuantityChange = (value: number) => {
    if (!currentProduct) {
      setQuantity(1);
      return;
    }
    if (currentProduct.stock <= 0) {
      setQuantity(0);
      showToast('Sin stock disponible para este producto', 'warning');
      return;
    }
    const parsedValue = Number.isNaN(value) ? 1 : Math.trunc(value);
    const safeValue = Math.max(1, parsedValue);
    if (safeValue > currentProduct.stock) {
      showToast('No hay suficiente stock disponible', 'warning');
      setQuantity(currentProduct.stock);
      return;
    }
    setQuantity(safeValue);
  };

  const handleAddToCart = async () => {
    if (!currentProduct || isUpdating) {
      return;
    }
    if (currentProduct.stock === 0) {
      showToast('Sin stock disponible para este producto', 'warning');
      return;
    }
    if (quantity > currentProduct.stock) {
      showToast('No hay suficiente stock disponible', 'warning');
      setQuantity(currentProduct.stock);
      return;
    }
    const qty = Math.max(1, Math.min(quantity, currentProduct.stock));
    if (qty <= 0) {
      return;
    }
    try {
      setIsUpdating(true);
      const updatedProduct = await decrementProductStock(currentProduct.id, qty);
      addItem({
        productId: currentProduct.id,
        title: currentProduct.title,
        price: currentProduct.price,
        qty,
      });
      const nextProductState = { ...updatedProduct };
      setCurrentProduct(nextProductState);
      const nextQuantity =
        nextProductState.stock > 0 ? Math.min(quantity, nextProductState.stock) : 0;
      setQuantity(nextQuantity);
    } catch (stockError) {
      console.error('Error updating product stock', stockError);
      showToast('No se pudo actualizar el stock. Intenta nuevamente.', 'error');
    } finally {
      setIsUpdating(false);
    }
  };

  const resolvedImage = imageError
    ? PLACEHOLDER_IMAGE
    : currentProduct?.images[0]?.url || PLACEHOLDER_IMAGE;
  const isOutOfStock = (currentProduct?.stock ?? 0) <= 0;
  const minQuantity = isOutOfStock ? 0 : 1;

  if (isLoading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  if (error || !currentProduct) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box textAlign="center">
          <Typography variant="h5" gutterBottom>
            {error || 'Producto no encontrado'}
          </Typography>
          <Button startIcon={<ArrowBack />} onClick={() => navigate('/products')} sx={{ mt: 2 }}>
            Volver a productos
          </Button>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3, md: 4 }, px: { xs: 2, sm: 3 } }}>
      <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 3 }}>
        Volver
      </Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper elevation={2}>
            <CardMedia
              component="img"
              image={resolvedImage}
              alt={currentProduct.images[0]?.alt || currentProduct.title}
              onError={handleImageError}
              sx={{
                width: '100%',
                height: { xs: 300, sm: 400, md: 500 },
                objectFit: 'cover',
              }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box>
            <Box display="flex" gap={2} alignItems="center" mb={2}>
              <Typography variant="h4" component="h1" sx={{ flexGrow: 1 }}>
                {currentProduct.title}
              </Typography>
              <Chip
                label={currentProduct.condition === 'new' ? 'Nuevo' : 'Usado'}
                color={currentProduct.condition === 'new' ? 'success' : 'default'}
              />
            </Box>

            <Typography variant="h5" color="primary" fontWeight={700} gutterBottom>
              {formatCurrency(currentProduct.price)}
            </Typography>

            <Typography variant="body1" paragraph sx={{ mt: 3, mb: 2 }}>
              {currentProduct.description}
            </Typography>

            <TextField
              type="number"
              label="Cantidad"
              value={quantity}
              onChange={(event) => handleQuantityChange(Number(event.target.value))}
              inputProps={{ min: minQuantity }}
              disabled={isOutOfStock}
              sx={{ maxWidth: 160, mb: 2 }}
            />

            <Box mb={2}>
              <Typography variant="body2" color="text.secondary">
                Stock disponible: {currentProduct.stock} unidades
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Categoría: {currentProduct.category}
              </Typography>
            </Box>

            <Button
              variant="contained"
              color="primary"
              size="large"
              fullWidth
              sx={{ mt: 3 }}
              onClick={handleAddToCart}
              disabled={isUpdating || isOutOfStock}
            >
              Agregar al carrito
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};
