import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { IntlProvider } from 'react-intl';
import DeleteDialog from '../DeleteDialog';
import { ThemeProvider } from 'misc/providers/ThemeProvider';

const messages = {
  'deleteDialog.title': 'Delete',
  'deleteDialog.message': 'Are you sure?',
  'btn.cancel': 'Cancel',
  'btn.confirm': 'Confirm',
};

const TestWrapper = ({ children }) => (
  <IntlProvider locale="en" messages={messages}>
    <ThemeProvider>
      {children}
    </ThemeProvider>
  </IntlProvider>
);

describe('DeleteDialog', () => {
  const defaultProps = {
    open: true,
    onClose: jest.fn(),
    onConfirm: jest.fn(),
    isLoading: false,
    errorMessage: null,
    entityName: 'order',
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render when open', () => {
    render(
      <TestWrapper>
        <DeleteDialog {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Delete')).toBeInTheDocument();
  });

  it('should not render when closed', () => {
    render(
      <TestWrapper>
        <DeleteDialog {...defaultProps} open={false} />
      </TestWrapper>
    );
    expect(screen.queryByText('Delete')).not.toBeInTheDocument();
  });

  it('should call onClose when cancel button clicked', () => {
    const onClose = jest.fn();
    render(
      <TestWrapper>
        <DeleteDialog {...defaultProps} onClose={onClose} />
      </TestWrapper>
    );
    fireEvent.click(screen.getByText('Cancel'));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('should call onConfirm when confirm button clicked', () => {
    const onConfirm = jest.fn();
    render(
      <TestWrapper>
        <DeleteDialog {...defaultProps} onConfirm={onConfirm} />
      </TestWrapper>
    );
    fireEvent.click(screen.getByText('Confirm'));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('should display error message when provided', () => {
    render(
      <TestWrapper>
        <DeleteDialog {...defaultProps} errorMessage="Error occurred" />
      </TestWrapper>
    );
    expect(screen.getByText('Error occurred')).toBeInTheDocument();
  });

  it('should disable buttons when loading', () => {
    render(
      <TestWrapper>
        <DeleteDialog {...defaultProps} isLoading={true} />
      </TestWrapper>
    );
    const buttons = screen.getAllByRole('button');
    buttons.forEach(button => {
      expect(button).toBeDisabled();
    });
  });
});

