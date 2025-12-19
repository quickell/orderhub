const requestTimestamps = new Map();
const MAX_REQUESTS = 10;
const WINDOW_MS = 60000;

export const checkRateLimit = (actionType) => {
  const now = Date.now();
  const key = actionType;
  
  if (!requestTimestamps.has(key)) {
    requestTimestamps.set(key, []);
  }
  
  const timestamps = requestTimestamps.get(key);
  const recentRequests = timestamps.filter(ts => now - ts < WINDOW_MS);
  
  if (recentRequests.length >= MAX_REQUESTS) {
    return false;
  }
  
  recentRequests.push(now);
  requestTimestamps.set(key, recentRequests);
  setTimeout(() => {
    const current = requestTimestamps.get(key);
    if (current) {
      const filtered = current.filter(ts => Date.now() - ts < WINDOW_MS);
      if (filtered.length === 0) {
        requestTimestamps.delete(key);
      } else {
        requestTimestamps.set(key, filtered);
      }
    }
  }, WINDOW_MS);
  
  return true;
};

