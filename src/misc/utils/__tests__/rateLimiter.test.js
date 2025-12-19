import { checkRateLimit } from '../rateLimiter';

describe('rateLimiter', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
  });

  describe('checkRateLimit', () => {
    it('should allow requests within limit', () => {
      for (let i = 0; i < 10; i++) {
        expect(checkRateLimit('test_action')).toBe(true);
      }
    });

    it('should block requests exceeding limit', () => {
      for (let i = 0; i < 10; i++) {
        checkRateLimit('test_action');
      }
      expect(checkRateLimit('test_action')).toBe(false);
    });

    it('should reset after time window', () => {
      for (let i = 0; i < 10; i++) {
        checkRateLimit('test_action');
      }
      expect(checkRateLimit('test_action')).toBe(false);
      
      jest.advanceTimersByTime(61000);
      
      expect(checkRateLimit('test_action')).toBe(true);
    });

    it('should handle different action types separately', () => {
      for (let i = 0; i < 10; i++) {
        checkRateLimit('action1');
      }
      expect(checkRateLimit('action1')).toBe(false);
      expect(checkRateLimit('action2')).toBe(true);
    });

    it('should allow requests after some time passes', () => {
      for (let i = 0; i < 5; i++) {
        checkRateLimit('test_action');
      }
      expect(checkRateLimit('test_action')).toBe(true);
      
      jest.advanceTimersByTime(61000);
      
      for (let i = 0; i < 10; i++) {
        expect(checkRateLimit('test_action')).toBe(true);
      }
    });
  });
});

