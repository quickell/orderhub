import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import { useOrdersList } from '../useOrdersList';

const mockStore = configureStore([thunk]);
const messages = {};

const wrapper = ({ children, store }) => (
  <Provider store={store}>
    <BrowserRouter>
      <IntlProvider locale="en" messages={messages}>
        {children}
      </IntlProvider>
    </BrowserRouter>
  </Provider>
);

describe('useOrdersList', () => {
  let store;

  beforeEach(() => {
    store = mockStore({
      orders: {
        items: [],
        pagination: { page: 1, size: 10, total: 0 },
        isFetchingOrders: false,
        isDeletingOrder: false,
        deleteErrors: [],
        errors: [],
      },
      user: {
        isAuthorized: true,
      },
    });
  });

  it('should return initial state', () => {
    const { result } = renderHook(() => useOrdersList(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.pagination).toBeDefined();
  });

  it('should handle filter changes', () => {
    const { result } = renderHook(() => useOrdersList(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    act(() => {
      result.current.handleFilterChange('status', 'PENDING');
    });

    expect(result.current.state.filters.status).toBe('PENDING');
  });

  it('should handle page changes', () => {
    const { result } = renderHook(() => useOrdersList(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    act(() => {
      result.current.handlePageChange(2);
    });

    expect(result.current.currentPage).toBeDefined();
  });
});

