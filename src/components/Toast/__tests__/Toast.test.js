import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { ThemeProvider } from 'misc/providers/ThemeProvider';
import Toast from '../Toast';

const TestWrapper = ({ children }) => (
  <ThemeProvider>
    {children}
  </ThemeProvider>
);

describe('Toast', () => {
  const defaultProps = {
    message: 'Test message',
    type: 'success',
    open: true,
    onClose: jest.fn(),
    autoHideDuration: 3000,
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  it('should render message when open', () => {
    render(
      <TestWrapper>
        <Toast {...defaultProps} />
      </TestWrapper>
    );
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('should not render when message is empty', () => {
    render(
      <TestWrapper>
        <Toast {...defaultProps} message="" />
      </TestWrapper>
    );
    expect(screen.queryByText('Test message')).not.toBeInTheDocument();
  });

  it('should not render when message is null', () => {
    render(
      <TestWrapper>
        <Toast {...defaultProps} message={null} />
      </TestWrapper>
    );
    expect(screen.queryByText('Test message')).not.toBeInTheDocument();
  });

  it('should update when open prop changes', () => {
    const { rerender } = render(
      <TestWrapper>
        <Toast {...defaultProps} open={false} />
      </TestWrapper>
    );
    expect(screen.queryByText('Test message')).not.toBeInTheDocument();
    
    rerender(
      <TestWrapper>
        <Toast {...defaultProps} open={true} />
      </TestWrapper>
    );
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('should call onClose when close button clicked', () => {
    const onClose = jest.fn();
    render(
      <TestWrapper>
        <Toast {...defaultProps} onClose={onClose} />
      </TestWrapper>
    );
    const closeButton = screen.getByRole('button', { hidden: true });
    closeButton.click();
    expect(onClose).toHaveBeenCalled();
  });
});

