import { useAuthStore } from '@/stores/authSlice';
import type { User } from '@/types';

describe('authSlice', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, token: null, isLoading: false });
  });

  it('initial state is correct', () => {
    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(state.isLoading).toBe(false);
  });

  it('login updates state correctly', () => {
    const mockUser: User = {
      id: '1',
      name: 'Test',
      email: 'test@test.com',
      addresses: [],
    };
    const mockToken = 'test-token';

    useAuthStore.getState().login(mockUser, mockToken);

    const state = useAuthStore.getState();
    expect(state.user).toEqual(mockUser);
    expect(state.token).toBe(mockToken);
  });

  it('logout clears state', () => {
    const mockUser: User = {
      id: '1',
      name: 'Test',
      email: 'test@test.com',
      addresses: [],
    };
    useAuthStore.getState().login(mockUser, 'token');
    useAuthStore.getState().logout();

    const state = useAuthStore.getState();
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
  });

  it('setLoading updates loading state', () => {
    useAuthStore.getState().setLoading(true);
    expect(useAuthStore.getState().isLoading).toBe(true);

    useAuthStore.getState().setLoading(false);
    expect(useAuthStore.getState().isLoading).toBe(false);
  });
});
