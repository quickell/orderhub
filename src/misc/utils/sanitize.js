export const sanitizeString = (value, maxLength = 1000) => {
  if (value == null) return '';
  const str = String(value);
  if (str.length > maxLength) {
    return str.substring(0, maxLength);
  }
  return str.trim();
};

export const sanitizeNumber = (value, min = -Infinity, max = Infinity, defaultValue = 0) => {
  if (value == null || value === '') return defaultValue;
  const num = typeof value === 'string' ? parseFloat(value.trim()) : Number(value);
  if (isNaN(num) || !isFinite(num)) return defaultValue;
  if (num < min) return min;
  if (num > max) return max;
  return num;
};

export const sanitizeInteger = (value, min = -Infinity, max = Infinity, defaultValue = 0) => {
  if (value == null || value === '') return defaultValue;
  const num = typeof value === 'string' ? parseInt(value.trim(), 10) : Math.floor(Number(value));
  if (isNaN(num) || !isFinite(num)) return defaultValue;
  if (num < min) return min;
  if (num > max) return max;
  return num;
};

export const sanitizeDate = (value) => {
  if (!value) return '';
  const date = new Date(value);
  if (isNaN(date.getTime())) return '';
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const sanitizeOrderPayload = (data) => {
  return {
    clientId: sanitizeString(data.clientId, 100),
    orderDate: sanitizeDate(data.orderDate),
    status: sanitizeString(data.status, 50),
    totalAmount: sanitizeNumber(data.totalAmount, 0, 999999999.99, 0),
    description: sanitizeString(data.description, 5000),
  };
};

export const sanitizeClientPayload = (data) => {
  return {
    name: sanitizeString(data.name, 255),
  };
}; 
export const isValidId = (id) => {
  if (id == null) return false;
  if (typeof id === 'string') {
    return id.trim() !== '';
  }
  if (typeof id === 'number') {
    return !isNaN(id) && isFinite(id) && id > 0;
  }
  return Boolean(id);
};

