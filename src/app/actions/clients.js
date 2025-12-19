import axios from 'misc/requests';
import config from 'config';
import { parseClientsPaginationResponse } from 'misc/utils/paginationParser';
import {
  REQUEST_CLIENTS,
  RECEIVE_CLIENTS,
  ERROR_CLIENTS,
  REQUEST_CLIENT,
  RECEIVE_CLIENT,
  ERROR_CLIENT,
  REQUEST_CREATE_CLIENT,
  SUCCESS_CREATE_CLIENT,
  ERROR_CREATE_CLIENT,
  REQUEST_UPDATE_CLIENT,
  SUCCESS_UPDATE_CLIENT,
  ERROR_UPDATE_CLIENT,
  REQUEST_DELETE_CLIENT,
  SUCCESS_DELETE_CLIENT,
  ERROR_DELETE_CLIENT,
} from '../constants/actionTypes';

const requestClients = () => ({
  type: REQUEST_CLIENTS,
});

const receiveClients = (data) => ({
  type: RECEIVE_CLIENTS,
  payload: data,
});

const errorClients = (errors) => ({
  type: ERROR_CLIENTS,
  payload: errors,
});

const requestClient = () => ({
  type: REQUEST_CLIENT,
});

const receiveClient = (client) => ({
  type: RECEIVE_CLIENT,
  payload: client,
});

const errorClient = (errors) => ({
  type: ERROR_CLIENT,
  payload: errors,
});

const requestCreateClient = () => ({
  type: REQUEST_CREATE_CLIENT,
});

const successCreateClient = (client) => ({
  type: SUCCESS_CREATE_CLIENT,
  payload: client,
});

const errorCreateClient = (errors) => ({
  type: ERROR_CREATE_CLIENT,
  payload: errors,
});

const requestUpdateClient = () => ({
  type: REQUEST_UPDATE_CLIENT,
});

const successUpdateClient = (client) => ({
  type: SUCCESS_UPDATE_CLIENT,
  payload: client,
});

const errorUpdateClient = (errors) => ({
  type: ERROR_UPDATE_CLIENT,
  payload: errors,
});

const requestDeleteClient = () => ({
  type: REQUEST_DELETE_CLIENT,
});

const successDeleteClient = (id) => ({
  type: SUCCESS_DELETE_CLIENT,
  payload: id,
});

const errorDeleteClient = (errors) => ({
  type: ERROR_DELETE_CLIENT,
  payload: errors,
});

const getClients = (params = {}) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  return axios.get(`${ORDERS_SERVICE}/api/clients`, { params });
};
const getClient = (id) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  return axios.get(`${ORDERS_SERVICE}/api/clients/${id}`);
};


const createClient = (clientData) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  
  const payload = { name: clientData.name };
  return axios.post(`${ORDERS_SERVICE}/api/clients`, payload);
};

const updateClient = (id, clientData) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  return axios.put(`${ORDERS_SERVICE}/api/clients/${id}`, clientData);
};

const deleteClient = (id) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  return axios.delete(`${ORDERS_SERVICE}/api/clients/${id}`);
};

const fetchClients = (params = {}) => (dispatch) => {
  if (!params || typeof params !== 'object') {
    params = {};
  }
  
  dispatch(requestClients());
  return getClients(params)
    .then((response) => {
      if (!response) {
        dispatch(receiveClients({ items: [], pagination: { page: 1, size: 10, total: 0 } }));
        return;
      }
      const result = parseClientsPaginationResponse(response, params);
      dispatch(receiveClients(result));
    })
    .catch((errors) => {
      let errorArray = [];
      if (Array.isArray(errors)) {
        errorArray = errors;
      } else if (errors?.response?.data) {
        const errorData = errors.response.data;
        if (Array.isArray(errorData)) {
          errorArray = errorData;
        } else if (errorData.message) {
          errorArray = [{ code: 'BACKEND_ERROR', description: errorData.message }];
        } else {
          errorArray = [{ code: 'UNKNOWN_ERROR', description: errors.message || 'Failed to fetch clients' }];
        }
      } else {
        errorArray = [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to fetch clients' }];
      }
      dispatch(errorClients(errorArray));
    });
};

const fetchClient = (id) => (dispatch) => {
  if (!id || id === '' || (typeof id === 'string' && !id.trim())) {
    dispatch(errorClient([{ code: 'INVALID_ID', description: 'Client ID is required' }]));
    return Promise.reject([{ code: 'INVALID_ID', description: 'Client ID is required' }]);
  }

  dispatch(requestClient());
  return getClient(id)
    .then((response) => {
    const client = response?.data || response;
    if (!client) {
      dispatch(errorClient([{ code: 'NOT_FOUND', description: 'Client not found' }]));
      return;
      }
      dispatch(receiveClient(client));
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) 
        ? errors 
        : [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to fetch client' }];
      dispatch(errorClient(errorArray));
    });
};
const fetchCreateClient = (clientData) => (dispatch) => {
  dispatch(requestCreateClient());
  return createClient(clientData)
    .then((response) => {
      let client = response;
      if (client && client.id) {
        client = {
          ...client,
          id: String(client.id),
        };
      }
      dispatch(successCreateClient(client));
      return client;
    })
    .catch((error) => {
      let errors = error;
      if (!Array.isArray(errors)) {
        if (error?.response?.data) {
          const errorData = error.response.data;
          if (typeof errorData === 'string') {
            errors = [{ code: 'BACKEND_ERROR', description: errorData }];
          } else if (Array.isArray(errorData)) {
            errors = errorData;
          } else if (errorData.message) {
            errors = [{ code: 'BACKEND_ERROR', description: errorData.message }];
          } else if (errorData.error) {
            errors = [{ code: 'BACKEND_ERROR', description: errorData.error }];
          } else {
            errors = [{ code: 'BACKEND_ERROR', description: JSON.stringify(errorData) }];
          }
        } else {
          errors = [{ code: 'UNKNOWN_ERROR', description: error?.message || 'Failed to create client' }];
        }
      }
      
      dispatch(errorCreateClient(errors));
      throw errors;
    });
};

const fetchUpdateClient = (id, clientData) => (dispatch) => {
  if (!id || (typeof id === 'string' && id.trim() === '')) {
    const error = [{ code: 'INVALID_ID', description: 'Client ID is required' }];
    dispatch(errorUpdateClient(error));
    return Promise.reject(error);
  }

  if (!clientData || typeof clientData !== 'object') {
    const error = [{ code: 'INVALID_DATA', description: 'Client data is required' }];
    dispatch(errorUpdateClient(error));
    return Promise.reject(error);
  }

  dispatch(requestUpdateClient());
  return updateClient(id, clientData)
    .then((response) => {
      const client = response?.data || response;
      if (!client) {
        const error = [{ code: 'UPDATE_FAILED', description: 'Failed to update client' }];
        dispatch(errorUpdateClient(error));
        throw error;
      }
      dispatch(successUpdateClient(client));
      return client;
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) 
        ? errors 
        : [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to update client' }];
      dispatch(errorUpdateClient(errorArray));
      throw errorArray;
    });
};

const fetchDeleteClient = (id) => (dispatch) => {
  if (!id || (typeof id === 'string' && id.trim() === '')) {
    const error = [{ code: 'INVALID_ID', description: 'Client ID is required' }];
    dispatch(errorDeleteClient(error));
    return Promise.reject(error);
  }

  dispatch(requestDeleteClient());
  return deleteClient(id)
    .then(() => {
      dispatch(successDeleteClient(id));
      return id;
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) 
        ? errors 
        : [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to delete client' }];
      dispatch(errorDeleteClient(errorArray));
      throw errorArray;
    });
};
const actionsClients = {
  fetchClients,
  fetchClient,
  fetchCreateClient,
  fetchUpdateClient,
  fetchDeleteClient,
};
export default actionsClients;

