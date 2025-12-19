import { getErrorMessage } from '../errorHandler';

describe('errorHandler', () => {
  const formatMessage = ({ id }) => `translated:${id}`;

  describe('getErrorMessage', () => {
    it('should return default message for null or undefined', () => {
      expect(getErrorMessage(null, formatMessage)).toBe('translated:error.INTERNAL_SERVER_ERROR');
      expect(getErrorMessage(undefined, formatMessage)).toBe('translated:error.INTERNAL_SERVER_ERROR');
    });

    it('should return default message when formatMessage is not provided', () => {
      expect(getErrorMessage(null)).toBe('Internal server error');
    });

    it('should handle empty array', () => {
      expect(getErrorMessage([], formatMessage)).toBe('translated:error.INTERNAL_SERVER_ERROR');
    });

    it('should return description from error object', () => {
      const error = { code: 'TEST_ERROR', description: 'Test error message' };
      expect(getErrorMessage(error, formatMessage)).toBe('Test error message');
    });

    it('should return message from error object when description is missing', () => {
      const error = { code: 'TEST_ERROR', message: 'Test message' };
      expect(getErrorMessage(error, formatMessage)).toBe('Test message');
    });

    it('should return string error directly', () => {
      expect(getErrorMessage('String error', formatMessage)).toBe('String error');
    });

    it('should return code when only code is available', () => {
      const error = { code: 'TEST_ERROR' };
      expect(getErrorMessage(error, formatMessage)).toBe('TEST_ERROR');
    });

    it('should handle array of errors', () => {
      const errors = [
        { code: 'ERROR1', description: 'First error' },
        { code: 'ERROR2', description: 'Second error' }
      ];
      expect(getErrorMessage(errors, formatMessage)).toBe('First error');
    });

    it('should handle NETWORK_ERROR code', () => {
      const error = { code: 'NETWORK_ERROR' };
      expect(getErrorMessage(error, formatMessage)).toBe('translated:error.NETWORK_ERROR');
    });

    it('should handle error with response object', () => {
      const error = { response: { data: { message: 'Server error' } } };
      expect(getErrorMessage(error, formatMessage)).toBe('translated:error.INTERNAL_SERVER_ERROR');
    });
  });
});

