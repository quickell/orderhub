import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import OrderForm from '../OrderForm';

const messages = {
  'orders.detail.clientId': 'Client ID',
  'orders.detail.clientName': 'Client Name',
  'orders.detail.orderDate': 'Order Date',
  'orders.detail.status': 'Status',
  'orders.detail.totalAmount': 'Total Amount',
  'orders.detail.description': 'Description',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('OrderForm', () => {
  const defaultOrderData = {
    clientId: '123',
    clientName: 'Test Client',
    orderDate: '2024-01-15',
    status: 'PENDING',
    totalAmount: '100.50',
    description: 'Test description',
  };

  const defaultProps = {
    orderData: defaultOrderData,
    isEditMode: false,
    isCreateMode: false,
    validationErrors: {},
    onFieldChange: jest.fn(),
  };

  it('should render form fields', () => {
    render(
      <TestWrapper>
        <OrderForm {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Client ID')).toBeInTheDocument();
  });

  it('should hide clientId field in create mode', () => {
    render(
      <TestWrapper>
        <OrderForm {...defaultProps} isCreateMode={true} />
      </TestWrapper>
    );
    expect(screen.queryByText('Client ID')).not.toBeInTheDocument();
  });

  it('should show clientName field in create mode', () => {
    render(
      <TestWrapper>
        <OrderForm {...defaultProps} isCreateMode={true} />
      </TestWrapper>
    );
    expect(screen.getByText('Client Name')).toBeInTheDocument();
  });

  it('should call onFieldChange when field value changes', () => {
    const onFieldChange = jest.fn();
    render(
      <TestWrapper>
        <OrderForm {...defaultProps} onFieldChange={onFieldChange} isEditMode={true} />
      </TestWrapper>
    );
    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBeGreaterThan(0);
    fireEvent.change(inputs[0], { target: { value: 'New Value' } });
    expect(onFieldChange).toHaveBeenCalled();
  });
});

