import type { User } from './types';

export const loginWithEmail = async (
  email: string,
  _password: string
): Promise<{ user: User; token: string }> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return {
    user: {
      id: '1',
      name: 'Usuario Test',
      email,
      addresses: [],
    },
    token: 'mock-token-123',
  };
};

export const loginWithGoogle = async (): Promise<{ user: User; token: string }> => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return {
    user: {
      id: '2',
      name: 'Usuario Google',
      email: 'user@gmail.com',
      addresses: [],
    },
    token: 'mock-google-token-456',
  };
};

export const registerWithEmail = async (data: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: User; token: string }> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return {
    user: {
      id: '3',
      name: data.name,
      email: data.email,
      addresses: [],
    },
    token: 'mock-register-token-789',
  };
};

export const requestPasswordReset = async (email: string): Promise<{ ok: true }> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  if (!email) throw new Error('Email requerido');
  return { ok: true };
};
