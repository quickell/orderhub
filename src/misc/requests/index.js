import axios from 'axios';
import storage, { keys } from '../storage';

axios.interceptors.request.use((params) => {
  const token = storage.getItem(keys.TOKEN);
  if (token) {
    params.headers.setAuthorization(`Bearer ${token}`);
  }
  return params;
});

const addAxiosInterceptors = ({
  onSignOut,
}) => {
  axios.interceptors.response.use(
    (response) => {
      if (response.status === 204 || response.status === 200) {
        return response.data !== undefined ? response.data : response;
      }
      return response.data;
    },
    (error) => {
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error') {
        const networkError = new Error('Network error');
        networkError.errors = [{ code: 'NETWORK_ERROR', description: 'Network error. Please check your connection and ensure the server is running.' }];
        throw networkError;
      }
      if (error.response) {
        if (error.response.status === 204) {
          return {};
        }
        if (error.response.data) {
          let errorData;
          if (typeof error.response.data === 'string') {
            errorData = [{ code: 'BACKEND_ERROR', description: error.response.data }];
          } else if (Array.isArray(error.response.data)) {
            errorData = error.response.data;
          } else if (error.response.data.message) {
            errorData = [{ code: 'BACKEND_ERROR', description: error.response.data.message }];
          } else if (error.response.data.error) {
            errorData = [{ code: 'BACKEND_ERROR', description: error.response.data.error }];
          } else {
            errorData = [error.response.data];
          }
          if (errorData.some(beError => beError?.code === 'INVALID_TOKEN')) {
            onSignOut();
          }
          const backendError = new Error('Backend error');
          backendError.errors = errorData;
          throw backendError;
        }
        if (error.response.status === 400) {
          const badRequestError = new Error('Bad request');
          badRequestError.errors = [{ code: 'BAD_REQUEST', description: error.response.statusText || 'Bad Request. Please check your input data.' }];
          throw badRequestError;
        }
      }
      const unknownError = new Error('Unknown error');
      unknownError.errors = [{ code: 'UNKNOWN_ERROR', description: error.message || 'Unknown error occurred' }];
      throw unknownError;
    }
  );
};

export {
  addAxiosInterceptors,
};

export default axios;
