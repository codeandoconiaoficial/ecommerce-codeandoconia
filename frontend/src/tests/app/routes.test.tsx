import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '@/app/routes';

jest.mock('@/pages/home/HomePage', () => ({
  HomePage: () => <h1>Home Mock</h1>,
}));

jest.mock('@/pages/products/ProductsListPage', () => ({
  ProductsListPage: () => <h1>Products Mock</h1>,
}));

jest.mock('@/pages/products/ProductDetailPage', () => ({
  ProductDetailPage: () => <h1>Product Detail Mock</h1>,
}));

jest.mock('@/pages/cart/CartPage', () => ({
  CartPage: () => <h1>Cart Mock</h1>,
}));

describe('AppRoutes', () => {
  it('renders home route by default', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /home mock/i })).toBeInTheDocument();
  });

  it('renders products list route', () => {
    render(
      <MemoryRouter initialEntries={['/products']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /products mock/i })).toBeInTheDocument();
  });

  it('renders cart route', () => {
    render(
      <MemoryRouter initialEntries={['/cart']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /cart mock/i })).toBeInTheDocument();
  });
});
