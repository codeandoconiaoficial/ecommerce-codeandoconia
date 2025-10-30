import { Container, Typography, Box, Grid, CircularProgress } from '@mui/material';
import { useHomePage } from './useHomePage';
import { ProductCard } from '@/shared-components';

export const HomePage = (): JSX.Element => {
  const { exclusiveOffers, featuredProducts, isLoading } = useHomePage();

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container
      maxWidth="lg"
      sx={{
        pb: { xs: 10, sm: 12 },
        px: { xs: 2, sm: 3, md: 4 },
      }}
    >
      <Box component="main" sx={{ my: { xs: 2, sm: 3, md: 4 } }}>
        <Typography
          variant="h4"
          component="h1"
          gutterBottom
          sx={{ fontSize: { xs: '1.5rem', sm: '2rem' }, fontWeight: 600 }}
        >
          Ofertas Exclusivas
        </Typography>
        <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: { xs: 3, sm: 4 } }}>
          {exclusiveOffers.map((product) => (
            <Grid item xs={12} sm={6} md={4} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>

        <Typography
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ fontSize: { xs: '1.5rem', sm: '2rem' }, fontWeight: 600, mt: { xs: 3, sm: 4 } }}
        >
          Productos Destacados
        </Typography>
        <Grid container spacing={{ xs: 2, sm: 3 }}>
          {featuredProducts.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};
