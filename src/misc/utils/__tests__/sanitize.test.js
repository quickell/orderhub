import { sanitizeString, sanitizeNumber, sanitizeInteger, sanitizeDate, isValidId } from '../sanitize';

describe('sanitize', () => {
  describe('sanitizeString', () => {
    it('should return empty string for null or undefined', () => {
      expect(sanitizeString(null)).toBe('');
      expect(sanitizeString(undefined)).toBe('');
    });

    it('should trim and return string', () => {
      expect(sanitizeString('  hello  ')).toBe('hello');
      expect(sanitizeString('test')).toBe('test');
    });

    it('should truncate to maxLength', () => {
      expect(sanitizeString('1234567890', 5)).toBe('12345');
    });
  });

  describe('sanitizeNumber', () => {
    it('should return defaultValue for null or empty', () => {
      expect(sanitizeNumber(null)).toBe(0);
      expect(sanitizeNumber('')).toBe(0);
      expect(sanitizeNumber(null, -Infinity, Infinity, 10)).toBe(10);
    });

    it('should parse string numbers', () => {
      expect(sanitizeNumber('123')).toBe(123);
      expect(sanitizeNumber('123.45')).toBe(123.45);
    });

    it('should enforce min and max', () => {
      expect(sanitizeNumber(5, 10, 20)).toBe(10);
      expect(sanitizeNumber(25, 10, 20)).toBe(20);
      expect(sanitizeNumber(15, 10, 20)).toBe(15);
    });
  });

  describe('sanitizeInteger', () => {
    it('should return integer', () => {
      expect(sanitizeInteger(123.45)).toBe(123);
      expect(sanitizeInteger('123.45')).toBe(123);
    });

    it('should enforce min and max', () => {
      expect(sanitizeInteger(5, 10, 20)).toBe(10);
      expect(sanitizeInteger(25, 10, 20)).toBe(20);
    });
  });

  describe('sanitizeDate', () => {
    it('should return empty string for invalid date', () => {
      expect(sanitizeDate(null)).toBe('');
      expect(sanitizeDate('invalid')).toBe('');
    });

    it('should format valid date', () => {
      const date = new Date('2024-01-15');
      const result = sanitizeDate(date);
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe('isValidId', () => {
    it('should return false for null or undefined', () => {
      expect(isValidId(null)).toBe(false);
      expect(isValidId(undefined)).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(isValidId('')).toBe(false);
      expect(isValidId('   ')).toBe(false);
    });

    it('should return true for valid string ID', () => {
      expect(isValidId('123')).toBe(true);
      expect(isValidId('abc')).toBe(true);
    });

    it('should return true for valid number ID', () => {
      expect(isValidId(123)).toBe(true);
      expect(isValidId(1)).toBe(true);
    });

    it('should return false for invalid number', () => {
      expect(isValidId(0)).toBe(false);
      expect(isValidId(-1)).toBe(false);
      expect(isValidId(NaN)).toBe(false);
    });
  });
});

