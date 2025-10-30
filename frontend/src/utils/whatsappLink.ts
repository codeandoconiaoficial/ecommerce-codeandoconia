import type { User } from '@/types';

export const buildTransferMessage = (user: User, total: number): string => {
  return `Hola, soy ${user.name} (${user.email}). Quiero realizar una transferencia bancaria por un monto de $${total.toFixed(2)} ARS. ¿Podrías proporcionarme los datos bancarios?`;
};

export const buildWhatsAppLink = (phoneE164: string, message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneE164}?text=${encodedMessage}`;
};
