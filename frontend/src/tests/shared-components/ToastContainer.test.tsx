import { render } from '@testing-library/react';
import { ToastContainer } from '@/shared-components/ToastContainer';
import { useUIStore } from '@/stores';

type ToastMock = Record<'success' | 'error' | 'info' | 'warn', jest.Mock>;

jest.mock('react-toastify', () => {
  const toastMock: ToastMock = {
    success: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
  };

  return {
    ToastContainer: () => <div data-testid="toast-root" />,
    toast: toastMock,
  };
});

const { toast: toastMock } = jest.requireMock('react-toastify') as { toast: ToastMock };

describe('ToastContainer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    Object.values(toastMock).forEach((fn) => fn.mockClear());
    useUIStore.setState((state) => ({
      ...state,
      toast: { open: false, message: '', severity: 'info' },
      hideToast: jest.fn(),
    }));
  });

  it('emits toast with matching severity', () => {
    const hideToast = jest.fn();
    useUIStore.setState((state) => ({
      ...state,
      toast: { open: true, message: 'Stock insuficiente', severity: 'warning' },
      hideToast,
    }));

    render(<ToastContainer />);

    expect(toastMock.warn).toHaveBeenCalledWith('Stock insuficiente');
    expect(hideToast).toHaveBeenCalled();
  });

  it('falls back to info when severity is not mapped', () => {
    const hideToast = jest.fn();
    useUIStore.setState((state) => ({
      ...state,
      toast: { open: true, message: 'Mensaje informativo', severity: 'info' },
      hideToast,
    }));

    render(<ToastContainer />);

    expect(toastMock.info).toHaveBeenCalledWith('Mensaje informativo');
    expect(hideToast).toHaveBeenCalled();
  });
});
