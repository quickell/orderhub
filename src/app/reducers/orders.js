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

const initialState = {
  items: [],
  pagination: {
    page: 1,
    size: 10,
    total: 0,
  },
  currentOrder: null,
  isFetchingOrders: false,
  isFetchingOrder: false,
  isCreatingOrder: false,
  isUpdatingOrder: false,
  isDeletingOrder: false,
  errors: [],
  orderErrors: [],
  createErrors: [],
  updateErrors: [],
  deleteErrors: [],
};

const convertErrors = (errors) => {
  if (!errors) {
    return [];
  }
  if (Array.isArray(errors)) {
    return errors.map((error) => ({
      code: error.code || 'UNKNOWN_ERROR',
      description: error.description || error.message || 'Unknown error',
    }));
  }
  return [{
    code: 'UNKNOWN_ERROR',
    description: errors.message || 'Unknown error',
  }];
};

export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case REQUEST_ORDERS: {
      return {
        ...state,
        isFetchingOrders: true,
        errors: [],
      };
    }

    case RECEIVE_ORDERS: {
      return {
        ...state,
        isFetchingOrders: false,
        items: action.payload.items || [],
        pagination: action.payload.pagination || state.pagination,
        errors: [],
      };
    }

    case ERROR_ORDERS: {
      return {
        ...state,
        isFetchingOrders: false,
        errors: convertErrors(action.payload),
      };
    }

    case REQUEST_ORDER: {
      return {
        ...state,
        isFetchingOrder: true,
        orderErrors: [],
      };
    }

    case RECEIVE_ORDER: {
      return {
        ...state,
        isFetchingOrder: false,
        currentOrder: action.payload,
        orderErrors: [],
      };
    }

    case ERROR_ORDER: {
      return {
        ...state,
        isFetchingOrder: false,
        orderErrors: convertErrors(action.payload),
      };
    }

    case REQUEST_CREATE_ORDER: {
      return {
        ...state,
        isCreatingOrder: true,
        createErrors: [],
      };
    }

    case SUCCESS_CREATE_ORDER: {
      return {
        ...state,
        isCreatingOrder: false,
        currentOrder: action.payload,
        createErrors: [],
      };
    }

    case ERROR_CREATE_ORDER: {
      return {
        ...state,
        isCreatingOrder: false,
        createErrors: convertErrors(action.payload),
      };
    }

    case REQUEST_UPDATE_ORDER: {
      return {
        ...state,
        isUpdatingOrder: true,
        updateErrors: [],
      };
    }

    case SUCCESS_UPDATE_ORDER: {
      return {
        ...state,
        isUpdatingOrder: false,
        currentOrder: action.payload,
        updateErrors: [],
      };
    }

    case ERROR_UPDATE_ORDER: {
      return {
        ...state,
        isUpdatingOrder: false,
        updateErrors: convertErrors(action.payload),
      };
    }

    case REQUEST_DELETE_ORDER: {
      return {
        ...state,
        isDeletingOrder: true,
        deleteErrors: [],
      };
    }

    case SUCCESS_DELETE_ORDER: {
      const deletedId = action.payload;
      return {
        ...state,
        isDeletingOrder: false,
        items: state.items.filter((item) => {
          if (typeof item === 'object' && item !== null) {
            const itemId = item.id || item.clientId;
            return itemId !== deletedId && itemId?.toString() !== deletedId?.toString();
          }
          return true;
        }),
        deleteErrors: [],
      };
    }

    case ERROR_DELETE_ORDER: {
      return {
        ...state,
        isDeletingOrder: false,
        deleteErrors: convertErrors(action.payload),
      };
    }
  default: {
      return state;
    }
  }
}

