import { AppBar, Toolbar, Typography, IconButton, Badge, Box } from '@mui/material';
import { ShoppingCart, Menu } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/stores';

export const Header = (): JSX.Element => {
  const navigate = useNavigate();
  const items = useCartStore((state) => Object.keys(state.items).length);

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ px: { xs: 2, sm: 3 } }}>
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            fontSize: { xs: '1rem', sm: '1.25rem' },
            fontWeight: 600,
            cursor: 'pointer',
          }}
          onClick={() => navigate('/')}
        >
          E-commerce
        </Typography>
        <Box sx={{ display: 'flex', gap: { xs: 0.5, sm: 1 } }}>
          <IconButton color="inherit" onClick={() => navigate('/products')} aria-label="Menú">
            <Menu />
          </IconButton>
          <IconButton color="inherit" onClick={() => navigate('/cart')} aria-label="Carrito">
            <Badge badgeContent={items} color="error">
              <ShoppingCart />
            </Badge>
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
