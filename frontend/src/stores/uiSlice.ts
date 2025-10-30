import { create } from 'zustand';
import type { ToastState, ToastSeverity } from '@/types';

export interface UIState {
  drawerOpen: boolean;
  loading: boolean;
  toast: ToastState;
  openDrawer: () => void;
  closeDrawer: () => void;
  setLoading: (loading: boolean) => void;
  showToast: (message: string, severity: ToastSeverity) => void;
  hideToast: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  drawerOpen: false,
  loading: false,
  toast: { open: false, message: '', severity: 'info' },
  openDrawer: () => set({ drawerOpen: true }),
  closeDrawer: () => set({ drawerOpen: false }),
  setLoading: (loading) => set({ loading }),
  showToast: (message, severity) => set({ toast: { open: true, message, severity } }),
  hideToast: () => set({ toast: { open: false, message: '', severity: 'info' } }),
}));
