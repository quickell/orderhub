import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import ClientsTable from '../ClientsTable';

const messages = {
  'clients.table.id': 'ID',
  'clients.table.name': 'Name',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('ClientsTable', () => {
  const mockItems = [
    { id: '1', name: 'Client 1' },
    { id: '2', name: 'Client 2' },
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
        <ClientsTable {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
  });

  it('should render client items', () => {
    render(
    <TestWrapper>
        <ClientsTable {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Client 1')).toBeInTheDocument();
    expect(screen.getByText('Client 2')).toBeInTheDocument();
  });

  it('should call onRowClick when row is clicked', () => {
    const onRowClick = jest.fn();
    render(
      <TestWrapper>
        <ClientsTable {...defaultProps} onRowClick={onRowClick} />
      </TestWrapper>
    );
    const rows = screen.getAllByRole('row');
    fireEvent.click(rows[1]);
    expect(onRowClick).toHaveBeenCalledWith('1');
  });

  it('should filter out items without id', () => {
    const itemsWithInvalid = [
      ...mockItems,
      { name: 'Client 3' },
    ];
    render(
      <TestWrapper>
        <ClientsTable {...defaultProps} items={itemsWithInvalid} />
      </TestWrapper>
    );
    const rows = screen.getAllByRole('row');
    expect(rows.length).toBeLessThanOrEqual(mockItems.length + 1);
  });
});

