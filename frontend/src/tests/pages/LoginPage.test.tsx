import { fireEvent, screen, waitFor } from '@testing-library/react';
import { render } from '../test-utils';
import { LoginPage } from '@/pages/auth/LoginPage';
import * as authService from '@/services/auth.service';
import { useAuthStore } from '@/stores';

jest.mock('@/services/auth.service');

describe('LoginPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    const { login, logout, setLoading } = useAuthStore.getState();
    useAuthStore.setState({ user: null, token: null, isLoading: false, login, logout, setLoading });
    sessionStorage.clear();
  });

  it('logs in with email and password', async () => {
    (authService.loginWithEmail as jest.Mock).mockResolvedValue({
      user: { id: '1', name: 'Usuario Test', email: 'test@mail.com', addresses: [] },
      token: 'tok',
    });

    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'test@mail.com' } });
    fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: /entrar/i }));

    await waitFor(() => expect(useAuthStore.getState().user?.email).toBe('test@mail.com'));
  });

  it('persists session when remember me is checked', async () => {
    (authService.loginWithEmail as jest.Mock).mockResolvedValue({
      user: { id: '1', name: 'Usuario Test', email: 'remember@mail.com', addresses: [] },
      token: 'tok',
    });

    render(<LoginPage />);

    fireEvent.change(screen.getByLabelText(/email/i), { target: { value: 'remember@mail.com' } });
    fireEvent.change(screen.getByLabelText(/contraseña/i), { target: { value: '123456' } });
    fireEvent.click(screen.getByLabelText(/recordar sesión/i));
    fireEvent.click(screen.getByRole('button', { name: /entrar/i }));

    await waitFor(() => expect(sessionStorage.getItem('auth')).toContain('remember@mail.com'));
  });

  it('logs in with Google', async () => {
    (authService.loginWithGoogle as jest.Mock).mockResolvedValue({
      user: { id: '2', name: 'Usuario Google', email: 'user@gmail.com', addresses: [] },
      token: 'tok2',
    });

    render(<LoginPage />);

    fireEvent.click(screen.getByRole('button', { name: /continuar con google/i }));

    await waitFor(() => expect(useAuthStore.getState().user?.email).toBe('user@gmail.com'));
  });

  it('has link to forgot password', () => {
    render(<LoginPage />);
    expect(screen.getByRole('link', { name: /¿olvidaste tu contraseña\?/i })).toHaveAttribute(
      'href',
      '/forgot-password'
    );
  });
});


