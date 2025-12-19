import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { IntlProvider } from 'react-intl';
import configureStore from 'redux-mock-store';
import thunk from 'redux-thunk';
import useClientData from '../useClientData';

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

describe('useClientData', () => {
  let store;

  beforeEach(() => {
    store = mockStore({
      clients: {},
    });
  });

  it('should return initial state', () => {
    const { result } = renderHook(
      () => useClientData(null, true, null),
      { wrapper: ({ children }) => wrapper({ children, store }) }
    );

    expect(result.current.state.clientData).toBeDefined();
    expect(result.current.state.isEditMode).toBe(true);
  });

  it('should handle field changes', () => {
    const { result } = renderHook(
      () => useClientData(null, true, null),
      { wrapper: ({ children }) => wrapper({ children, store }) }
    );

    act(() => {
      result.current.handleFieldChange('name', 'New Client Name');
    });

    expect(result.current.state.clientData.name).toBe('New Client Name');
  });

  it('should switch to edit mode', () => {
    const { result } = renderHook(
      () => useClientData({ id: '1', name: 'Test' }, false, '1'),
      { wrapper: ({ children }) => wrapper({ children, store }) }
    );

    act(() => {
      result.current.handleEdit();
    });

    expect(result.current.state.isEditMode).toBe(true);
  });
});

