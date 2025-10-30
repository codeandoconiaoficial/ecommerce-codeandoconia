import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BottomNav } from '@/shared-components/BottomNav';
import { render } from '../test-utils';

const mockUseNavigate = jest.fn();
const mockUseLocation = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockUseNavigate,
  useLocation: () => mockUseLocation(),
}));

describe('BottomNav', () => {
  beforeEach(() => {
    mockUseNavigate.mockClear();
    mockUseLocation.mockReturnValue({ pathname: '/' });
  });

  it('renders all navigation buttons', () => {
    render(<BottomNav />);
    expect(screen.getByText('Inicio')).toBeInTheDocument();
    expect(screen.getByText('Productos')).toBeInTheDocument();
    expect(screen.getByText('Carrito')).toBeInTheDocument();
    expect(screen.getByText('Perfil')).toBeInTheDocument();
  });

  it('navigates to home when inicio is clicked', async () => {
    const user = userEvent.setup();
    render(<BottomNav />);
    const inicioButton = screen.getByText('Inicio');
    await user.click(inicioButton);
    expect(mockUseNavigate).toHaveBeenCalledWith('/');
  });

  it('navigates to products when productos is clicked', async () => {
    const user = userEvent.setup();
    render(<BottomNav />);
    const productosButton = screen.getByText('Productos');
    await user.click(productosButton);
    expect(mockUseNavigate).toHaveBeenCalledWith('/products');
  });

  it('navigates to cart when carrito is clicked', async () => {
    const user = userEvent.setup();
    render(<BottomNav />);
    const carritoButton = screen.getByText('Carrito');
    await user.click(carritoButton);
    expect(mockUseNavigate).toHaveBeenCalledWith('/cart');
  });

  it('navigates to login when perfil is clicked', async () => {
    const user = userEvent.setup();
    render(<BottomNav />);
    const perfilButton = screen.getByText('Perfil');
    await user.click(perfilButton);
    expect(mockUseNavigate).toHaveBeenCalledWith('/auth/login');
  });

  it('sets correct active state for home', () => {
    mockUseLocation.mockReturnValue({ pathname: '/' });
    render(<BottomNav />);
    const inicioButton = screen.getByText('Inicio');
    expect(inicioButton.closest('button')).toHaveClass('Mui-selected');
  });

  it('sets correct active state for products', () => {
    mockUseLocation.mockReturnValue({ pathname: '/products/123' });
    render(<BottomNav />);
    const productosButton = screen.getByText('Productos');
    expect(productosButton.closest('button')).toHaveClass('Mui-selected');
  });

  it('sets correct active state for cart', () => {
    mockUseLocation.mockReturnValue({ pathname: '/cart' });
    render(<BottomNav />);
    const carritoButton = screen.getByText('Carrito');
    expect(carritoButton.closest('button')).toHaveClass('Mui-selected');
  });

  it('sets correct active state for auth', () => {
    mockUseLocation.mockReturnValue({ pathname: '/auth/login' });
    render(<BottomNav />);
    const perfilButton = screen.getByText('Perfil');
    expect(perfilButton.closest('button')).toHaveClass('Mui-selected');
  });
});
