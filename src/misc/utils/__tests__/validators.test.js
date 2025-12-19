import { validateOrder, validateClient } from '../validators';

describe('validators', () => {
  const formatMessage = ({ id }) => id;

  describe('validateOrder', () => {
    it('should validate required fields in create mode', () => {
      const errors = validateOrder({}, formatMessage, true);
      expect(errors.clientName).toBeDefined();
      expect(errors.orderDate).toBeDefined();
      expect(errors.status).toBeDefined();
      expect(errors.totalAmount).toBeDefined();
    });

    it('should not require clientName in update mode', () => {
      const errors = validateOrder({}, formatMessage, false);
      expect(errors.clientName).toBeUndefined();
    });

    it('should validate clientName length', () => {
      const longName = 'a'.repeat(256);
      const errors = validateOrder({ clientName: longName }, formatMessage, true);
      expect(errors.clientName).toBeDefined();
    });

    it('should validate status values', () => {
      const errors = validateOrder({ status: 'INVALID' }, formatMessage, false);
      expect(errors.status).toBeDefined();
    });

    it('should accept valid status values', () => {
      const errors1 = validateOrder({ status: 'PENDING' }, formatMessage, false);
      const errors2 = validateOrder({ status: 'COMPLETED' }, formatMessage, false);
      expect(errors1.status).toBeUndefined();
      expect(errors2.status).toBeUndefined();
    });

    it('should validate totalAmount is positive', () => {
      const errors1 = validateOrder({ totalAmount: '0' }, formatMessage, false);
      const errors2 = validateOrder({ totalAmount: '-1' }, formatMessage, false);
      expect(errors1.totalAmount).toBeDefined();
      expect(errors2.totalAmount).toBeDefined();
    });

    it('should validate totalAmount decimal places', () => {
      const errors = validateOrder({ totalAmount: '123.456' }, formatMessage, false);
      expect(errors.totalAmount).toBeDefined();
    });

    it('should accept valid totalAmount', () => {
      const errors1 = validateOrder({ totalAmount: '123.45' }, formatMessage, false);
      const errors2 = validateOrder({ totalAmount: '123' }, formatMessage, false);
      expect(errors1.totalAmount).toBeUndefined();
      expect(errors2.totalAmount).toBeUndefined();
    });
  });

  describe('validateClient', () => {
    it('should validate required name field', () => {
      const errors = validateClient({}, formatMessage);
      expect(errors.name).toBeDefined();
    });

    it('should validate name length', () => {
      const longName = 'a'.repeat(256);
      const errors = validateClient({ name: longName }, formatMessage);
      expect(errors.name).toBeDefined();
    });

    it('should accept valid name', () => {
      const errors = validateClient({ name: 'John Doe' }, formatMessage);
      expect(errors.name).toBeUndefined();
    });
  });
});

