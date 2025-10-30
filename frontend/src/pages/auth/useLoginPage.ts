import { useCallback, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { loginWithEmail, loginWithGoogle } from '@/services/auth.service';
import { useAuthStore } from '@/stores';

interface UseLoginPage {
  readonly email: string;
  readonly password: string;
  readonly remember: boolean;
  readonly setEmail: (v: string) => void;
  readonly setPassword: (v: string) => void;
  readonly setRemember: (v: boolean) => void;
  readonly loading: boolean;
  readonly error: string | null;
  readonly onSubmitEmail: () => Promise<void>;
  readonly onGoogle: () => Promise<void>;
}

export const useLoginPage = (): UseLoginPage => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [remember, setRemember] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = (location.state as { from?: string } | null)?.from ?? '/checkout/shipping';

  const handleSuccess = useCallback(
    (user: { name: string; email: string; id: string }, token: string) => {
      login(user as never, token);
      if (remember) sessionStorage.setItem('auth', JSON.stringify({ user, token }));
      navigate(redirectTo);
    },
    [login, navigate, redirectTo, remember]
  );

  const onSubmitEmail = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { user, token } = await loginWithEmail(email, password);
      handleSuccess(user, token);
    } catch (e) {
      setError('No se pudo iniciar sesión.');
    } finally {
      setLoading(false);
    }
  }, [email, password, handleSuccess]);

  const onGoogle = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { user, token } = await loginWithGoogle();
      handleSuccess(user, token);
    } catch (e) {
      setError('No se pudo iniciar sesión con Google.');
    } finally {
      setLoading(false);
    }
  }, [handleSuccess]);

  return {
    email,
    password,
    remember,
    setEmail,
    setPassword,
    setRemember,
    loading,
    error,
    onSubmitEmail,
    onGoogle,
  };
};


