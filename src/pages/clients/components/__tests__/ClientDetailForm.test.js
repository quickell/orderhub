import React from 'react';
import { render, screen } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import ClientDetailForm from '../ClientDetailForm';

const messages = {
  'clients.detail.id': 'ID',
  'clients.detail.name': 'Name',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('ClientDetailForm', () => {
  const defaultClientData = {
    id: '123',
    name: 'Test Client',
  };

  const defaultProps = {
    clientData: defaultClientData,
    isEditMode: false,
    validationErrors: {},
    onFieldChange: jest.fn(),
  };

  it('should render form fields', () => {
    render(
      <TestWrapper>
        <ClientDetailForm {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
  });

  it('should hide id field in edit mode', () => {
    render(
      <TestWrapper>
        <ClientDetailForm {...defaultProps} isEditMode={true} />
      </TestWrapper>
    );
    expect(screen.queryByText('ID')).not.toBeInTheDocument();
  });

  it('should display validation errors', () => {
    const validationErrors = { name: 'Name is required' };
    render(
      <TestWrapper>
        <ClientDetailForm {...defaultProps} validationErrors={validationErrors} isEditMode={true} />
      </TestWrapper>
    );
    expect(screen.getByText('Name is required')).toBeInTheDocument();
  });
});

