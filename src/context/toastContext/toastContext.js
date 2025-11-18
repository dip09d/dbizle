'use client';
import { createContext, useState, useContext, useEffect } from 'react';
import Toaster from '../../components/toaster/Toaster'

const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({
    show: false,
    type: false,
    message: '',
  });

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ ...toast, show: false });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message, type) => {
    setToast({ show: true, type, message });
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast.show && (
        <Toaster type={toast.type} message={toast.message} onClose={() => setToast(false)} />
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => useContext(ToastContext);