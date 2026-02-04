
import React, { createContext, useContext } from 'react';
import { notification } from 'antd';

const AlertContext = createContext();

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) {
    throw new Error('useAlert must be used within AlertProvider');
  }
  return context;
};

export const AlertProvider = ({ children }) => {
  const [api, contextHolder] = notification.useNotification();

  const showAlert = (type, message, description = '', duration = 3) => {
    api[type]({
      message,
      description,
      duration,
      placement: 'topRight',
    });
  };

  const success = (message, description, duration) => 
    showAlert('success', message, description, duration);

  const error = (message, description, duration) => 
    showAlert('error', message, description, duration);

  const info = (message, description, duration) => 
    showAlert('info', message, description, duration);

  const warning = (message, description, duration) => 
    showAlert('warning', message, description, duration);

  const value = {
    success,
    error,
    info,
    warning,
    showAlert,
  };

  return (
    <AlertContext.Provider value={value}>
      {contextHolder}
      {children}
    </AlertContext.Provider>
  );
};