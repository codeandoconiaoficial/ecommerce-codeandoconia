import { buildTransferMessage, buildWhatsAppLink } from '../../utils/whatsappLink';
import type { User } from '@/types';

describe('whatsappLink', () => {
  const mockUser: User = {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan@example.com',
    addresses: [],
  };

  describe('buildTransferMessage', () => {
    it('generates message with user info and total', () => {
      const total = 15999.99;
      const message = buildTransferMessage(mockUser, total);
      expect(message).toContain('Juan Pérez');
      expect(message).toContain('juan@example.com');
      expect(message).toContain('15999.99');
    });
  });

  describe('buildWhatsAppLink', () => {
    it('generates valid WhatsApp link', () => {
      const phone = '5491112345678';
      const message = 'Test message';
      const link = buildWhatsAppLink(phone, message);
      expect(link).toContain('wa.me');
      expect(link).toContain(phone);
      expect(link).toContain(encodeURIComponent(message));
    });
  });
});
