import { sanitizeNumber } from 'misc/utils/sanitize';

export const formatDate = (dateString) => {
  if (!dateString) return '';
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  } catch (e) {
    return dateString;
  }
};

export const formatAmount = (amount) => {
  if (amount == null || amount === '') return '';
  const num = sanitizeNumber(amount, 0, 999999999.99);
  if (num === 0 && amount !== 0) return '';
  return num.toFixed(2);
};

