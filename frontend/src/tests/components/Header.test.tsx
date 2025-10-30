import { screen, fireEvent } from '@testing-library/react';
import { Header } from '@/shared-components/Header';
import { useCartStore } from '@/stores';
import { render } from '../test-utils';

const mockUseNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockUseNavigate,
}));

describe('Header', () => {
  beforeEach(() => {
    mockUseNavigate.mockClear();
    useCartStore.setState({
      items: {},
      subtotal: 0,
      shippingCost: 0,
      total: 0,
    });
  });

  it('renders header with title', () => {
    render(<Header />);
    expect(screen.getByText('E-commerce')).toBeInTheDocument();
  });

  it('navigates to home when title is clicked', () => {
    render(<Header />);
    const title = screen.getByText('E-commerce');
    fireEvent.click(title);
    expect(mockUseNavigate).toHaveBeenCalledWith('/');
  });

  it('shows cart count badge when items exist', () => {
    useCartStore.setState({
      items: {
        '1': {
          productId: '1',
          title: 'Test',
          price: 1000,
          qty: 1,
        },
      },
      subtotal: 1000,
      shippingCost: 0,
      total: 1000,
    });
    render(<Header />);
    expect(screen.getByText('1')).toBeInTheDocument();
  });

  it('renders navigation buttons', () => {
    render(<Header />);
    const buttons = screen.getAllByRole('button');
    expect(buttons.length).toBeGreaterThan(0);
  });

  it('navigates to products when menu button is clicked', () => {
    render(<Header />);
    const menuButton = screen.getByLabelText('Menú');
    fireEvent.click(menuButton);
    expect(mockUseNavigate).toHaveBeenCalledWith('/products');
  });

  it('navigates to cart when cart button is clicked', () => {
    render(<Header />);
    const cartButton = screen.getByLabelText('Carrito');
    fireEvent.click(cartButton);
    expect(mockUseNavigate).toHaveBeenCalledWith('/cart');
  });
});
