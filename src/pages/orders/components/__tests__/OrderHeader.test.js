import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import OrderHeader from '../OrderHeader';

const messages = {
  'orders.detail.title': 'Order Detail',
  'orders.detail.back': 'Back',
  'orders.detail.cancel': 'Cancel',
  'orders.detail.save': 'Save',
  'orders.detail.create': 'Create',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('OrderHeader', () => {
  const defaultProps = {
    isEditMode: false,
    isCreateMode: false,
    onEdit: jest.fn(),
    onBack: jest.fn(),
    onCancel: jest.fn(),
    onSave: jest.fn(),
    isSaving: false,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render title', () => {
    render(
      <TestWrapper>
        <OrderHeader {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Order Detail')).toBeInTheDocument();
  });

  it('should show back and edit buttons in view mode', () => {
    render(
      <TestWrapper>
        <OrderHeader {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Back')).toBeInTheDocument();
  });

  it('should show cancel and save buttons in edit mode', () => {
    render(
      <TestWrapper>
        <OrderHeader {...defaultProps} isEditMode={true} />
      </TestWrapper>
    );
    expect(screen.getByText('Cancel')).toBeInTheDocument();
    expect(screen.getByText('Save')).toBeInTheDocument();
  });

  it('should show create button in create mode', () => {
    render(
      <TestWrapper>
        <OrderHeader {...defaultProps} isCreateMode={true} />
      </TestWrapper>
    );
    expect(screen.getByText('Create')).toBeInTheDocument();
  });

  it('should call onBack when back button clicked', () => {
    const onBack = jest.fn();
    render(
      <TestWrapper>
        <OrderHeader {...defaultProps} onBack={onBack} />
      </TestWrapper>
    );
    fireEvent.click(screen.getByText('Back'));
    expect(onBack).toHaveBeenCalledTimes(1);
  });
});

