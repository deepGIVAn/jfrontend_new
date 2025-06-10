import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, createContext, useContext } from 'react';

const ToastContext = createContext(null);

const toastVariants = {
  initial: { opacity: 0, y: 50, scale: 0.3 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, scale: 0.5, transition: { duration: 0.9 } }
};

const ToastIcon = ({ type }) => {
  switch (type) {
    case 'success':
      return (
        <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
      );
    case 'error':
      return (
        <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v4a1 1 0 102 0V7zm-1 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
        </svg>
      );
    case 'info':
      return (
        <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
        </svg>
      );
    default:
      return null;
  }
};

const Toast = ({ message, type = 'info', onClose, duration = 5000 }) => {
  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const baseClasses = "fixed top-6 left-1/2 !-translate-x-1/2 flex items-center p-4 rounded-lg shadow-lg text-sm max-w-sm z-[9999] ";
  const typeClasses = {
    success: "bg-dark-100 text-green-400 border-2 border-green-600/30",
    error: "bg-dark-100 text-red-400 border-2 border-red-600/30",
    info: "bg-dark-100/90 backdrop- text-blue-400 border-2 border-blue-600/30"
  };

  return (
    <AnimatePresence mode="wait">
      {message && (
        <motion.div
          key="toast"
          className={`${baseClasses} ${typeClasses[type]}`}
          variants={toastVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <div className="flex items-center gap-3">
            <ToastIcon type={type} />
            <p className="text-white">{message}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = ({ message, type = 'info', duration = 5000 }) => {
    setToasts((prev) => [...prev, { id: Date.now(), message, type, duration }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed z-[9999] inset-0 pointer-events-none">
        <AnimatePresence mode="wait">
          {toasts.map((toast) => (
            <Toast
              key={toast.id}
              message={toast.message}
              type={toast.type}
              duration={toast.duration}
              onClose={() => removeToast(toast.id)}
            />
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
