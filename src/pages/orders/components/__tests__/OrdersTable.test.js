import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import OrdersTable from '../OrdersTable';

const messages = {
  'orders.table.orderDate': 'Date',
  'orders.table.status': 'Status',
  'orders.table.totalAmount': 'Amount',
  'orders.table.clientId': 'Client ID',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('OrdersTable', () => {
  const mockItems = [
    { id: '1', orderDate: '2024-01-15', status: 'PENDING', totalAmount: 100.50, clientId: '123' },
    { id: '2', orderDate: '2024-01-16', status: 'COMPLETED', totalAmount: 200.75, clientId: '456' },
  ];

  const defaultProps = {
    items: mockItems,
    onRowClick: jest.fn(),
    onDeleteClick: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render table headers', () => {
    render(
      <TestWrapper>
        <OrdersTable {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Date')).toBeInTheDocument();
    expect(screen.getByText('Status')).toBeInTheDocument();
    expect(screen.getByText('Amount')).toBeInTheDocument();
  });

  it('should render order items', () => {
    render(
      <TestWrapper>
        <OrdersTable {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('PENDING')).toBeInTheDocument();
    expect(screen.getByText('COMPLETED')).toBeInTheDocument();
  });

  it('should call onRowClick when row is clicked', () => {
    const onRowClick = jest.fn();
    render(
      <TestWrapper>
        <OrdersTable {...defaultProps} onRowClick={onRowClick} />
      </TestWrapper>
    );
    const rows = screen.getAllByRole('row');
    fireEvent.click(rows[1]);
    expect(onRowClick).toHaveBeenCalledWith('1');
  });

  it('should call onDeleteClick when delete button is clicked', () => {
    const onDeleteClick = jest.fn();
    render(
      <TestWrapper>
        <OrdersTable {...defaultProps} onDeleteClick={onDeleteClick} />
      </TestWrapper>
    );
    const deleteButtons = screen.getAllByRole('button', { hidden: true });
    if (deleteButtons.length > 0) {
      fireEvent.click(deleteButtons[0]);
      expect(onDeleteClick).toHaveBeenCalled();
    }
  });

  it('should filter out items without id', () => {
    const itemsWithInvalid = [
      ...mockItems,
      { orderDate: '2024-01-17', status: 'PENDING' },
    ];
    render(
      <TestWrapper>
        <OrdersTable {...defaultProps} items={itemsWithInvalid} />
      </TestWrapper>
    );
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBeLessThanOrEqual(mockItems.length + 1);
  });

  it('should handle empty items array', () => {
    render(
      <TestWrapper>
        <OrdersTable {...defaultProps} items={[]} />
      </TestWrapper>
    );
    expect(screen.getByText('Date')).toBeInTheDocument();
  });
});

