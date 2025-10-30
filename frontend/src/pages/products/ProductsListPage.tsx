import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  IconButton,
  CircularProgress,
} from '@mui/material';
import { FilterList, Search } from '@mui/icons-material';
import { useProductsListPage } from './useProductsListPage';
import { ProductCard } from '@/shared-components';

export const ProductsListPage = (): JSX.Element => {
  const {
    products,
    isLoading,
    hasMore,
    localSearch,
    handleSearchChange,
    openFilters,
    observerTarget,
  } = useProductsListPage();

  return (
    <Container maxWidth="lg" sx={{ pb: { xs: 10, sm: 12 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Box component="main" sx={{ my: { xs: 2, sm: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography
            variant="h4"
            component="h1"
            sx={{ fontSize: { xs: '1.5rem', sm: '2rem' }, fontWeight: 600 }}
          >
            Productos
          </Typography>
          <IconButton onClick={openFilters} aria-label="Filtros">
            <FilterList />
          </IconButton>
        </Box>

        <Box component="form" onSubmit={(e) => e.preventDefault()}>
          <TextField
            fullWidth
            placeholder="Buscar productos... (mínimo 3 letras)"
            value={localSearch}
            onChange={(e) => handleSearchChange(e.target.value)}
            sx={{ mb: 3 }}
            InputProps={{
              startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />,
            }}
            helperText={
              localSearch.length > 0 && localSearch.length < 3
                ? 'Mínimo 3 caracteres para buscar'
                : ''
            }
          />
        </Box>

        {products.length === 0 && !isLoading ? (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              No se encontraron productos
            </Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <ProductCard product={product} />
                </Grid>
              ))}
            </Grid>
            <Box
              ref={observerTarget}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                py: 4,
                minHeight: isLoading || hasMore ? 100 : 0,
              }}
            >
              {isLoading && <CircularProgress />}
              {!hasMore && products.length > 0 && (
                <Typography variant="body2" color="text.secondary">
                  No hay más productos
                </Typography>
              )}
            </Box>
          </>
        )}
      </Box>
    </Container>
  );
};
