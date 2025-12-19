import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import { useClientsList } from '../useClientsList';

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

describe('useClientsList', () => {
  let store;

  beforeEach(() => {
    store = mockStore({
      clients: {
        items: [],
        pagination: { page: 1, size: 10, total: 0 },
        isFetchingClients: false,
        isDeletingClient: false,
        errors: [],
        deleteErrors: [],
      },
    });
  });

  it('should return initial state', () => {
    const { result } = renderHook(() => useClientsList(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    expect(result.current.items).toEqual([]);
    expect(result.current.pagination).toBeDefined();
  });

  it('should handle filter changes', () => {
    const { result } = renderHook(() => useClientsList(), {
      wrapper: ({ children }) => wrapper({ children, store }),
    });

    act(() => {
      result.current.handleFilterChange('name', 'Test Client');
    });

    expect(result.current.state.filters.name).toBe('Test Client');
  });
});

