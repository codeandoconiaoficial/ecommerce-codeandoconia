import { render, screen } from '../test-utils';
import { OrderTimeline } from '@/shared-components/OrderTimeline';

describe('OrderTimeline', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders fallback message when no tracking data is provided', () => {
    render(<OrderTimeline />);

    expect(screen.getByText(/sin eventos de seguimiento aún/i)).toBeInTheDocument();
  });

  it('renders each tracking checkpoint as a step', () => {
    const tracking = [
      { checkpoint: 'Pedido creado', date: '2024-07-15T12:00:00.000Z' },
      { checkpoint: 'Preparando despacho', date: '2024-07-15T13:00:00.000Z' },
      { checkpoint: 'Enviado', date: '2024-07-15T14:00:00.000Z' },
    ] as const;

    jest.spyOn(Date.prototype, 'toLocaleString').mockImplementation(function (this: Date) {
      return `formatted-${this.toISOString()}`;
    });

    render(<OrderTimeline tracking={tracking} />);

    tracking.forEach((event) => {
      expect(screen.getByText(event.checkpoint)).toBeInTheDocument();
      expect(screen.getByText(`formatted-${event.date}`)).toBeInTheDocument();
    });
  });
});
