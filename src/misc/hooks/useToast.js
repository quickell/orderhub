import { useState } from 'react';

const useToast = () => {
  const [toastMessage, setToastMessage] = useState(null);
  const [toastType, setToastType] = useState('success');

  const showToast = (message, type = 'success') => {
    setToastMessage(message);
    setToastType(type);
  };

  const hideToast = () => {
    setToastMessage(null);
    setToastType('success');
  };

  return {
    toastMessage,
    toastType,
    showToast,
    hideToast,
  };
};

export default useToast;

