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

const initialState = {
  items: [],
  pagination: {
    page: 1,
    size: 10,
    total: 0,
  },
  currentClient: null,
  isFetchingClients: false,
  isFetchingClient: false,
  isCreatingClient: false,
  isUpdatingClient: false,
  isDeletingClient: false,
  errors: [],
  clientErrors: [],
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
// FIXED LINT
export default function Reducer(state = initialState, action) {
  switch (action.type) {
    case REQUEST_CLIENTS: {
      return {
        ...state,
        isFetchingClients: true,
        errors: [],
      };
    }

case RECEIVE_CLIENTS: {
  return {
        ...state,
        isFetchingClients: false,
        items: action.payload.items || [],
        pagination: action.payload.pagination || state.pagination,
        errors: [],
      };
    }

case ERROR_CLIENTS: {
  return {
        ...state,
        isFetchingClients: false,
        errors: convertErrors(action.payload),
      };
    }

case REQUEST_CLIENT: {
  return {
        ...state,
        isFetchingClient: true,
        clientErrors: [],
      };
    }

case RECEIVE_CLIENT: {
  return {
        ...state,
        isFetchingClient: false,
        currentClient: action.payload,
        clientErrors: [],
      };
    }

case ERROR_CLIENT: {
  return {
        ...state,
        isFetchingClient: false,
        clientErrors: convertErrors(action.payload),
      };
    }

case REQUEST_CREATE_CLIENT: {
  return {
        ...state,
        isCreatingClient: true,
        createErrors: [],
      };
    }
case SUCCESS_CREATE_CLIENT: {
  return {
        ...state,
        isCreatingClient: false,
        currentClient: action.payload,
        createErrors: [],
      };
    }

case ERROR_CREATE_CLIENT: {
  return {
        ...state,
        isCreatingClient: false,
        createErrors: convertErrors(action.payload),
      };
    }

case REQUEST_UPDATE_CLIENT: {
  return {
        ...state,
        isUpdatingClient: true,
        updateErrors: [],
      };
    }

case SUCCESS_UPDATE_CLIENT: {
  return {
        ...state,
        isUpdatingClient: false,
        currentClient: action.payload,
        updateErrors: [],
      };
    }

case ERROR_UPDATE_CLIENT: {
  return {
        ...state,
        isUpdatingClient: false,
        updateErrors: convertErrors(action.payload),
      };
    }

case REQUEST_DELETE_CLIENT: {
  return {
        ...state,
        isDeletingClient: true,
        deleteErrors: [],
      };
    }

    case SUCCESS_DELETE_CLIENT: {
      const deletedId = action.payload;
      return {
        ...state,
        isDeletingClient: false,
        items: state.items.filter((item) => {
          if (typeof item === 'object' && item !== null) {
            const itemId = item.id;
            return itemId !== deletedId && itemId?.toString() !== deletedId?.toString();
          }
          return true;
        }),
        deleteErrors: [],
      };
    }

    case ERROR_DELETE_CLIENT: {
      return {
        ...state,
        isDeletingClient: false,
        deleteErrors: convertErrors(action.payload),
      };
    }

    default: {
      return state;
    }
  }
}

