import { useCallback, useState } from 'react';
import { requestPasswordReset } from '@/services/auth.service';

interface UseForgotPasswordPage {
  readonly email: string;
  readonly setEmail: (v: string) => void;
  readonly loading: boolean;
  readonly success: boolean;
  readonly error: string | null;
  readonly onSubmit: () => Promise<void>;
}

export const useForgotPasswordPage = (): UseForgotPasswordPage => {
  const [email, setEmail] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [success, setSuccess] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await requestPasswordReset(email);
      setSuccess(true);
    } catch (e) {
      setError('No se pudo enviar el correo de recuperación.');
    } finally {
      setLoading(false);
    }
  }, [email]);

  return { email, setEmail, loading, success, error, onSubmit };
};


