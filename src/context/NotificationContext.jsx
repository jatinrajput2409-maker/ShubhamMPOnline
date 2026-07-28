import React, { createContext, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FaCircleCheck, FaCircleExclamation, FaCircleInfo, FaXmark } from 'react-icons/fa6';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 4000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);

    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <NotificationContext.Provider value={{ showToast: addToast }}>
      {children}
      <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 1090 }}>
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className={`toast show align-items-center border-0 shadow-lg mb-2 rounded-3 text-white ${
                toast.type === 'success' ? 'bg-success' :
                toast.type === 'error' ? 'bg-danger' :
                toast.type === 'warning' ? 'bg-warning text-dark' : 'bg-primary'
              }`}
            >
              <div className="d-flex p-3 align-items-center">
                <div className="me-2 fs-5">
                  {toast.type === 'success' && <FaCircleCheck />}
                  {toast.type === 'error' && <FaCircleExclamation />}
                  {toast.type === 'info' && <FaCircleInfo />}
                </div>
                <div className="toast-body fw-semibold p-0 flex-grow-1">
                  {toast.message}
                </div>
                <button
                  type="button"
                  className="btn-close btn-close-white ms-2"
                  onClick={() => removeToast(toast.id)}
                ></button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
