import { BottomNavigation, BottomNavigationAction, Paper, Box } from '@mui/material';
import { Home, ShoppingBag, ShoppingCart, Person } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';

export const BottomNav = (): JSX.Element => {
  const navigate = useNavigate();
  const location = useLocation();
  const [value, setValue] = useState(0);

  useEffect(() => {
    const path = location.pathname;
    if (path === '/') setValue(0);
    else if (path.includes('/products')) setValue(1);
    else if (path === '/cart') setValue(2);
    else if (path.includes('/auth') || path.includes('/profile')) setValue(3);
    else setValue(-1);
  }, [location.pathname]);

  return (
    <>
      <Paper
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          display: { xs: 'block', md: 'none' },
        }}
      >
        <BottomNavigation
          value={value}
          onChange={(_, newValue) => {
            setValue(newValue);
            if (newValue === 0) navigate('/');
            else if (newValue === 1) navigate('/products');
            else if (newValue === 2) navigate('/cart');
            else if (newValue === 3) navigate('/auth/login');
          }}
        >
          <BottomNavigationAction label="Inicio" icon={<Home />} />
          <BottomNavigationAction label="Productos" icon={<ShoppingBag />} />
          <BottomNavigationAction label="Carrito" icon={<ShoppingCart />} />
          <BottomNavigationAction label="Perfil" icon={<Person />} />
        </BottomNavigation>
      </Paper>
      <Box
        sx={{
          display: { xs: 'block', md: 'none' },
          height: 70,
        }}
      />
    </>
  );
};
