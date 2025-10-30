import { render, screen } from '@testing-library/react';
import { App } from '@/app/App';

describe('App', () => {
  it('renders application layout with header and bottom navigation', () => {
    render(<App />);

    expect(screen.getByText(/e-commerce/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/carrito/i)).toBeInTheDocument();
  });
});
