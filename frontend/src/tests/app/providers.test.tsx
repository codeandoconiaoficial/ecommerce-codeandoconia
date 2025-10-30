import { render, screen } from '@testing-library/react';
import { Providers } from '@/app/providers';

describe('Providers', () => {
  it('renders children within router and theme context', () => {
    render(
      <Providers>
        <div data-testid="content">Hola</div>
      </Providers>
    );

    expect(screen.getByTestId('content')).toHaveTextContent('Hola');
  });
});
