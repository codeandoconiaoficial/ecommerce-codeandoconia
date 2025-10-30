import { screen, waitFor } from '@testing-library/react';
import { HomePage } from '@/pages/home/HomePage';
import { render } from '../test-utils';

describe('HomePage', () => {
  it('renders loading state initially', () => {
    render(<HomePage />);
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  it('renders exclusive offers section after loading', async () => {
    render(<HomePage />);
    await waitFor(() => {
      expect(screen.getByText('Ofertas Exclusivas')).toBeInTheDocument();
    });
  });

  it('renders featured products section after loading', async () => {
    render(<HomePage />);
    await waitFor(() => {
      expect(screen.getByText('Productos Destacados')).toBeInTheDocument();
    });
  });
});
