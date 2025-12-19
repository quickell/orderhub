export const getErrorMessage = (error, formatMessage) => {
  if (!error) {
    return formatMessage ? formatMessage({ id: 'error.INTERNAL_SERVER_ERROR' }) : 'Internal server error';
  }

  if (error?.response?.status === 0 || error?.code === 'ECONNABORTED' || error?.message?.includes('Network')) {
    return formatMessage ? formatMessage({ id: 'error.NETWORK_ERROR' }) : 'Network error. Please check your connection.';
  }

  if (error?.response?.status === 404) {
    return formatMessage ? formatMessage({ id: 'error.NOT_FOUND' }) : 'Resource not found';
  }

  if (error?.response?.status >= 500) {
    return formatMessage ? formatMessage({ id: 'error.SERVER_ERROR' }) : 'Server error. Please try again later.';
  }

  const errorArray = Array.isArray(error) ? error : [error];
  
  if (errorArray.length === 0) {
    return formatMessage ? formatMessage({ id: 'error.INTERNAL_SERVER_ERROR' }) : 'Internal server error';
  }

  const firstError = errorArray[0];
  if (firstError?.code === 'NETWORK_ERROR') {
    return formatMessage ? formatMessage({ id: 'error.NETWORK_ERROR' }) : 'Network error';
  }
  
  if (firstError?.description) {
    return firstError.description;
  }
  
  if (firstError?.message) {
    return firstError.message;
  }
  
  if (typeof firstError === 'string') {
    return firstError;
  }
  
  if (firstError?.code) {
    return firstError.code;
  }

  return formatMessage ? formatMessage({ id: 'error.INTERNAL_SERVER_ERROR' }) : 'Internal server error';
};

