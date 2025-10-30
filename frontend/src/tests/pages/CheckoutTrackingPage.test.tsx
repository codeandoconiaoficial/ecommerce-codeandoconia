import { render, screen } from '../test-utils';
import { CheckoutTrackingPage } from '@/pages/checkout/CheckoutTrackingPage';
import { useCheckoutTrackingPage } from '@/pages/checkout/useCheckoutTrackingPage';

jest.mock('@/pages/checkout/useCheckoutTrackingPage', () => ({
  useCheckoutTrackingPage: jest.fn(),
}));

const useCheckoutTrackingPageMock = useCheckoutTrackingPage as jest.MockedFunction<
  typeof useCheckoutTrackingPage
>;

describe('CheckoutTrackingPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows loader while fetching order data', () => {
    useCheckoutTrackingPageMock.mockReturnValue({
      orderId: 'order-1',
      order: null,
      loading: true,
      error: null,
    });

    render(<CheckoutTrackingPage />);

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders error message when present', () => {
    useCheckoutTrackingPageMock.mockReturnValue({
      orderId: 'order-2',
      order: null,
      loading: false,
      error: 'No se pudo obtener el seguimiento del pedido.',
    });

    render(<CheckoutTrackingPage />);

    expect(screen.getByText(/no se pudo obtener el seguimiento del pedido/i)).toBeInTheDocument();
  });

  it('shows order information and timeline when data is available', () => {
    useCheckoutTrackingPageMock.mockReturnValue({
      orderId: 'order-3',
      loading: false,
      error: null,
      order: {
        id: 'order-3',
        status: 'shipped',
        userId: 'user-1',
        items: [],
        address: {
          street: 'Test',
          number: '1',
          city: 'City',
          province: 'BA',
          country: 'Argentina',
          postalCode: '0000',
        },
        total: 100,
        payment: {
          id: 'pm-1',
          method: 'MercadoPago',
          status: 'approved',
        },
        tracking: [{ checkpoint: 'Pedido creado', date: '2024-07-15T12:00:00.000Z' }],
      },
    });

    render(<CheckoutTrackingPage />);

    expect(screen.getByText(/pedido: order-3/i)).toBeInTheDocument();
    expect(screen.getByText(/estado: shipped/i)).toBeInTheDocument();
    expect(screen.getByText(/pedido creado/i)).toBeInTheDocument();
  });

  it('omits order identifier when it is not provided', () => {
    useCheckoutTrackingPageMock.mockReturnValue({
      orderId: undefined,
      order: null,
      loading: false,
      error: null,
    });

    render(<CheckoutTrackingPage />);

    expect(screen.queryByText(/pedido:/i)).not.toBeInTheDocument();
  });
});
