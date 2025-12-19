import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import ClientDetailHeader from '../ClientDetailHeader';

const messages = {
  'clients.detail.title': 'Client Detail',
  'clients.detail.back': 'Back',
  'clients.detail.cancel': 'Cancel',
  'clients.detail.save': 'Save',
  'clients.detail.create': 'Create',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('ClientDetailHeader', () => {
  const defaultProps = {
    isEditMode: false,
    isCreateMode: false,
    isCreatingClient: false,
    isUpdatingClient: false,
    onEdit: jest.fn(),
    onBack: jest.fn(),
    onCancel: jest.fn(),
    onSave: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render title', () => {
    render(
      <TestWrapper>
        <ClientDetailHeader {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Client Detail')).toBeInTheDocument();
  });

  it('should show back button in view mode', () => {
    render(
      <TestWrapper>
        <ClientDetailHeader {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Back')).toBeInTheDocument();
  });

  it('should show cancel and save buttons in edit mode', () => {
    render(
      <TestWrapper>
        <ClientDetailHeader {...defaultProps} isEditMode={true} />
      </TestWrapper>
    );
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Save')).toBeInTheDocument();
  });

  it('should disable save button when saving', () => {
    render(
      <TestWrapper>
        <ClientDetailHeader {...defaultProps} isEditMode={true} isUpdatingClient={true} />
      </TestWrapper>
    );
    const saveButton = screen.getByText('Save').closest('button');
    expect(saveButton).toBeDisabled();
  });
});

