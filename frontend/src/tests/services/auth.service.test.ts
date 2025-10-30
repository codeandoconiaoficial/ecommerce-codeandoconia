import * as authService from '@/services/auth.service';

describe('auth.service', () => {
  describe('loginWithEmail', () => {
    it('returns user and token', async () => {
      const result = await authService.loginWithEmail('test@test.com', 'password');
      expect(result.user).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user.email).toBe('test@test.com');
    });
  });

  describe('loginWithGoogle', () => {
    it('returns user and token', async () => {
      const result = await authService.loginWithGoogle();
      expect(result.user).toBeDefined();
      expect(result.token).toBeDefined();
    });
  });

  describe('registerWithEmail', () => {
    it('returns user and token', async () => {
      const result = await authService.registerWithEmail({
        name: 'Test User',
        email: 'test@test.com',
        password: 'password',
      });
      expect(result.user).toBeDefined();
      expect(result.token).toBeDefined();
      expect(result.user.name).toBe('Test User');
    });
  });
});
