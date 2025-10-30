import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@/pages/home/HomePage';
import { ProductsListPage } from '@/pages/products/ProductsListPage';
import { ProductDetailPage } from '@/pages/products/ProductDetailPage';
import { CartPage } from '@/pages/cart/CartPage';
import { CheckoutTrackingPage } from '@/pages/checkout/CheckoutTrackingPage';
import { CheckoutShippingPage } from '@/pages/checkout/CheckoutShippingPage';
import { Header, BottomNav, FiltersDrawer, ToastContainer } from '@/shared-components';
import { Box } from '@mui/material';
import { LoginPage } from '@/pages/auth/LoginPage';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';

export const AppRoutes = (): JSX.Element => {
  return (
    <>
      <Header />
      <Box component="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsListPage />} />
          <Route path="/products/:category/:slug" element={<ProductDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/checkout/shipping" element={<CheckoutShippingPage />} />
          <Route path="/checkout/track/:orderId" element={<CheckoutTrackingPage />} />
        </Routes>
      </Box>
      <BottomNav />
      <FiltersDrawer />
      <ToastContainer />
    </>
  );
};
