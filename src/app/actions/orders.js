import axios from 'misc/requests';
import config from 'config';
import { sanitizeNumber } from 'misc/utils/sanitize';
import { parsePaginationResponse } from 'misc/utils/paginationParser';
import {
  REQUEST_ORDERS,
  RECEIVE_ORDERS,
  ERROR_ORDERS,
  REQUEST_ORDER,
  RECEIVE_ORDER,
  ERROR_ORDER,
  REQUEST_CREATE_ORDER,
  SUCCESS_CREATE_ORDER,
  ERROR_CREATE_ORDER,
  REQUEST_UPDATE_ORDER,
  SUCCESS_UPDATE_ORDER,
  ERROR_UPDATE_ORDER,
  REQUEST_DELETE_ORDER,
  SUCCESS_DELETE_ORDER,
  ERROR_DELETE_ORDER,
} from '../constants/actionTypes';

const requestOrders = () => ({
  type: REQUEST_ORDERS,
});
const receiveOrders = (data) => ({
  type: RECEIVE_ORDERS,
  payload: data,
});
const errorOrders = (errors) => ({
  type: ERROR_ORDERS,
  payload: errors,
});
const requestOrder = () => ({
  type: REQUEST_ORDER,
});
const receiveOrder = (order) => ({
  type: RECEIVE_ORDER,
  payload: order,
});
const errorOrder = (errors) => ({
  type: ERROR_ORDER,
  payload: errors,
});
const requestCreateOrder = () => ({
  type: REQUEST_CREATE_ORDER,
});
const successCreateOrder = (order) => ({
  type: SUCCESS_CREATE_ORDER,
  payload: order,
});
const errorCreateOrder = (errors) => ({
  type: ERROR_CREATE_ORDER,
  payload: errors,
});
const requestUpdateOrder = () => ({
  type: REQUEST_UPDATE_ORDER,
});
const successUpdateOrder = (order) => ({
  type: SUCCESS_UPDATE_ORDER,
  payload: order,
});
const errorUpdateOrder = (errors) => ({
  type: ERROR_UPDATE_ORDER,
  payload: errors,
});
const requestDeleteOrder = () => ({
  type: REQUEST_DELETE_ORDER,
});
const successDeleteOrder = (orderId) => ({
  type: SUCCESS_DELETE_ORDER,
  payload: orderId,
});
const errorDeleteOrder = (errors) => ({
  type: ERROR_DELETE_ORDER,
  payload: errors,
});
const getOrders = (params = {}) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
const requestBody = {};
  if (params.page) {
    requestBody.page = params.page - 1;
  } else {
    requestBody.page = 0;
  }
  if (params.size) {
    requestBody.size = params.size;
  }
  if (params.status) {
    requestBody.status = params.status;
  }
  if (params.clientId) {
    requestBody.clientId = params.clientId;
  }
  if (params.orderDateFrom) {
    requestBody.orderDateFrom = params.orderDateFrom;
  }
  if (params.orderDateTo) {
    requestBody.orderDateTo = params.orderDateTo;
  }
  if (params.totalAmountFrom !== undefined && params.totalAmountFrom !== null && params.totalAmountFrom !== '') {
    const amountFrom = sanitizeNumber(params.totalAmountFrom, 0, 999999999.99);
    if (amountFrom > 0) {
      requestBody.totalAmountFrom = amountFrom;
    }
  }
  if (params.totalAmountTo !== undefined && params.totalAmountTo !== null && params.totalAmountTo !== '') {
    const amountTo = sanitizeNumber(params.totalAmountTo, 0, 999999999.99);
    if (amountTo > 0) {
      requestBody.totalAmountTo = amountTo;
    }
  }
return axios.post(`${ORDERS_SERVICE}/api/orders/_list`, requestBody);
};
const getOrder = (id) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  return axios.get(`${ORDERS_SERVICE}/api/orders/${id}`);
};
const createOrder = (orderData) => {
  const {
    Services: {
      ORDERS_SERVICE,
    },
  } = config;
  return axios.post(`${ORDERS_SERVICE}/api/orders`, orderData);
};
const updateOrder = (id, orderData) => {
  const {
    Services: {
    ORDERS_SERVICE,
    },
  } = config;
  return axios.put(`${ORDERS_SERVICE}/api/orders/${id}`, orderData);
};
const deleteOrder = (id) => {
  const {
    Services: {
    ORDERS_SERVICE,
    },
  } = config;
  const url = `${ORDERS_SERVICE}/api/orders/${id}`;
  return axios.delete(url);
};
const fetchOrders = (params = {}) => (dispatch) => {
  if (!params || typeof params !== 'object') {
    params = {};
  }
  
  dispatch(requestOrders());
  return getOrders(params)
    .then((response) => {
      if (!response) {
        dispatch(receiveOrders({ items: [], pagination: { page: 1, size: 10, total: 0 } }));
        return;
      }
      const result = parsePaginationResponse(response, params);
      dispatch(receiveOrders(result));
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
          errorArray = [{ code: 'UNKNOWN_ERROR', description: errors.message || 'Failed to fetch orders' }];
        }
      } else {
        errorArray = [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to fetch orders' }];
      }
      dispatch(errorOrders(errorArray));
    });
};

const fetchOrder = (id) => (dispatch) => {
  if (!id || id === '' || (typeof id === 'string' && !id.trim())) {
    dispatch(errorOrder([{ code: 'INVALID_ID', description: 'Order ID is required' }]));
    return Promise.reject([{ code: 'INVALID_ID', description: 'Order ID is required' }]);
  }

  dispatch(requestOrder());
  return getOrder(id)
    .then((response) => {
      const order = response?.data || response;
      if (!order) {
        dispatch(errorOrder([{ code: 'NOT_FOUND', description: 'Order not found' }]));
        return;
      }
      dispatch(receiveOrder(order));
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) 
        ? errors 
        : [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to fetch order' }];
      dispatch(errorOrder(errorArray));
    });
};

const fetchCreateOrder = (orderData) => (dispatch) => {
  dispatch(requestCreateOrder());
  return createOrder(orderData)
    .then((response) => {
      const order = response.data || response;
      dispatch(successCreateOrder(order));
      return order;
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) ? errors : [{ code: 'UNKNOWN_ERROR', description: 'Failed to create order' }];
      dispatch(errorCreateOrder(errorArray));
      throw errors;
    });
};

const fetchUpdateOrder = (id, orderData) => (dispatch) => {
  if (!id || (typeof id === 'string' && id.trim() === '')) {
    const error = [{ code: 'INVALID_ID', description: 'Order ID is required' }];
    dispatch(errorUpdateOrder(error));
    return Promise.reject(error);
  }

  if (!orderData || typeof orderData !== 'object') {
    const error = [{ code: 'INVALID_DATA', description: 'Order data is required' }];
    dispatch(errorUpdateOrder(error));
    return Promise.reject(error);
  }

  dispatch(requestUpdateOrder());
  return updateOrder(id, orderData)
    .then((response) => {
      const order = response?.data || response;
      if (!order) {
        const error = [{ code: 'UPDATE_FAILED', description: 'Failed to update order' }];
        dispatch(errorUpdateOrder(error));
        throw error;
      }
      dispatch(successUpdateOrder(order));
      return order;
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) 
        ? errors 
        : [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to update order' }];
      dispatch(errorUpdateOrder(errorArray));
      throw errorArray;
    });
};
const fetchDeleteOrder = (id) => (dispatch) => {
  if (!id || (typeof id === 'string' && id.trim() === '')) {
    const error = [{ code: 'INVALID_ID', description: 'Order ID is required' }];
    dispatch(errorDeleteOrder(error));
    return Promise.reject(error);
  }

  dispatch(requestDeleteOrder());
  return deleteOrder(id)
    .then(() => {
      dispatch(successDeleteOrder(id));
      return id;
    })
    .catch((errors) => {
      const errorArray = Array.isArray(errors) 
      ? errors 
      : [{ code: 'UNKNOWN_ERROR', description: errors?.message || 'Failed to delete order' }];
      dispatch(errorDeleteOrder(errorArray));
      throw errorArray;
    });
};
const exportFunctions = {
  fetchOrders,
  fetchOrder,
  fetchCreateOrder,
  fetchUpdateOrder,
  fetchDeleteOrder,
};
export default exportFunctions;

