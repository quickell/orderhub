import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { IntlProvider } from 'react-intl';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import useOrderData from '../useOrderData';

const mockStore = configureStore([thunk]);
const messages = {};

const wrapper = ({ children, store }) => (
  <Provider store={store}>
    <IntlProvider locale="en" messages={messages}>
      {children}
    </IntlProvider>
  </Provider>
);

describe('useOrderData', () => {
  let store;
  const showToast = jest.fn();
  const formatMessage = jest.fn(({ id }) => id);

  beforeEach(() => {
    store = mockStore({
      orders: {},
      clients: {},
    });
    jest.clearAllMocks();
  });

  it('should return initial state', () => {
    const { result } = renderHook(
      () => useOrderData(null, true, null, showToast, formatMessage),
      { wrapper: ({ children }) => wrapper({ children, store }) }
    );

    expect(result.current.orderData).toBeDefined();
    expect(result.current.isEditMode).toBe(true);
  });

  it('should handle field changes', () => {
    const { result } = renderHook(
      () => useOrderData(null, true, null, showToast, formatMessage),
      { wrapper: ({ children }) => wrapper({ children, store }) }
    );

    act(() => {
      result.current.handleFieldChange('clientName', 'New Client');
    });

    expect(result.current.orderData.clientName).toBe('New Client');
  });

  it('should switch to edit mode', () => {
    const { result } = renderHook(
      () => useOrderData(null, false, '1', showToast, formatMessage),
      { wrapper: ({ children }) => wrapper({ children, store }) }
    );

    act(() => {
      result.current.handleEdit();
    });

    expect(result.current.isEditMode).toBe(true);
  });
});

