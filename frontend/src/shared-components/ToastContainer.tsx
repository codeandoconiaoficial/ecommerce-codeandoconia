import { useEffect } from 'react';
import { ToastContainer as ReactToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useUIStore } from '@/stores';

const toastEmitters = {
  success: toast.success,
  error: toast.error,
  info: toast.info,
  warning: toast.warn,
} as const;

export const ToastContainer = (): JSX.Element => {
  const toastState = useUIStore((state) => state.toast);
  const hideToast = useUIStore((state) => state.hideToast);

  useEffect(() => {
    if (toastState.open && toastState.message) {
      const emitter = toastEmitters[toastState.severity] ?? toast.info;
      emitter(toastState.message);
      hideToast();
    }
  }, [toastState, hideToast]);

  return <ReactToastContainer position="bottom-center" pauseOnHover theme="colored" closeOnClick />;
};
