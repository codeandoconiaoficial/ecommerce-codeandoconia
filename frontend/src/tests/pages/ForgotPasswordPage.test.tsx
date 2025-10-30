import { fireEvent, screen, waitFor } from '@testing-library/react';
import { render } from '../test-utils';
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage';
import * as authService from '@/services/auth.service';

jest.spyOn(authService, 'requestPasswordReset').mockResolvedValue({ ok: true });

describe('ForgotPasswordPage', () => {
  it('envía solicitud de recuperación', async () => {
    render(<ForgotPasswordPage />);
    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'mail@test.com' } });
    fireEvent.click(screen.getByRole('button', { name: /enviar enlace/i }));

    await waitFor(() =>
      expect(
        screen.getByText(/te enviamos un correo con instrucciones/i)
      ).toBeInTheDocument()
    );
  });
});


