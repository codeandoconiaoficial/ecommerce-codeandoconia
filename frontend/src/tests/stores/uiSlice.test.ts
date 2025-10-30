import { useUIStore } from '@/stores/uiSlice';

describe('uiSlice', () => {
  beforeEach(() => {
    useUIStore.setState({
      drawerOpen: false,
      loading: false,
      toast: { open: false, message: '', severity: 'info' },
    });
  });

  it('initial state is correct', () => {
    const state = useUIStore.getState();
    expect(state.drawerOpen).toBe(false);
    expect(state.loading).toBe(false);
    expect(state.toast.open).toBe(false);
  });

  it('openDrawer sets drawerOpen to true', () => {
    useUIStore.getState().openDrawer();
    expect(useUIStore.getState().drawerOpen).toBe(true);
  });

  it('closeDrawer sets drawerOpen to false', () => {
    useUIStore.getState().openDrawer();
    useUIStore.getState().closeDrawer();
    expect(useUIStore.getState().drawerOpen).toBe(false);
  });

  it('setLoading updates loading state', () => {
    useUIStore.getState().setLoading(true);
    expect(useUIStore.getState().loading).toBe(true);

    useUIStore.getState().setLoading(false);
    expect(useUIStore.getState().loading).toBe(false);
  });

  it('showToast sets toast state', () => {
    useUIStore.getState().showToast('Test message', 'success');
    const state = useUIStore.getState();
    expect(state.toast.open).toBe(true);
    expect(state.toast.message).toBe('Test message');
    expect(state.toast.severity).toBe('success');
  });

  it('hideToast clears toast state', () => {
    useUIStore.getState().showToast('Test', 'error');
    useUIStore.getState().hideToast();
    const state = useUIStore.getState();
    expect(state.toast.open).toBe(false);
    expect(state.toast.message).toBe('');
    expect(state.toast.severity).toBe('info');
  });
});
