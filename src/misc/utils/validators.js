import { sanitizeNumber, sanitizeString, sanitizeDate } from './sanitize';

export const validateOrder = (orderData, formatMessage, isCreateMode = false) => {
  const errors = {};

  if (isCreateMode) {
    const clientName = sanitizeString(orderData.clientName);
    if (!clientName || clientName.length === 0) {
      errors.clientName = formatMessage({ id: 'validation.clientName.required' });
    } else if (clientName.length > 255) {
      errors.clientName = formatMessage({ id: 'validation.clientName.tooLong' });
    }
  }
  const orderDate = sanitizeDate(orderData.orderDate);
  if (!orderDate || orderDate === '') {
    errors.orderDate = formatMessage({ id: 'validation.orderDate.required' });
  }

  
  const status = sanitizeString(orderData.status, 50);
  if (!status || status.length === 0) {
    errors.status = formatMessage({ id: 'validation.status.required' });
  } else if (!['PENDING', 'COMPLETED'].includes(status)) {
    errors.status = formatMessage({ id: 'validation.status.invalid' });
  }

  const amount = sanitizeNumber(orderData.totalAmount, 0, 999999999.99);
  if (!orderData.totalAmount || orderData.totalAmount === '') {
    errors.totalAmount = formatMessage({ id: 'validation.totalAmount.required' });
  } else if (amount <= 0) {
    errors.totalAmount = formatMessage({ id: 'validation.totalAmount.positive' });
  } else {
    const amountStr = String(orderData.totalAmount);
    const decimals = (amountStr.split('.')[1] || '').length;
    if (decimals > 2) {
      errors.totalAmount = formatMessage({ id: 'validation.totalAmount.decimals' });
    }
  }

  const description = sanitizeString(orderData.description, 5000);
  if (description && description.length > 5000) {
    errors.description = formatMessage({ id: 'validation.description.tooLong' });
  }
  return errors;
};

export const validateClient = (clientData, formatMessage) => {
  const errors = {};

  const name = sanitizeString(clientData.name, 255);
  if (!name || name.length === 0) {
    errors.name = formatMessage({ id: 'validation.clientName.required' });
  } else if (name.length > 255) {
    errors.name = formatMessage({ id: 'validation.clientName.tooLong' });
  }
  return errors;
};

