/**
 * Common helper utilities
 */

/**
 * Truncate string với ellipsis
 */
export function truncate(str, maxLength = 100) {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}

/**
 * Sleep helper cho retry logic
 */
export function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Safe JSON parse với fallback
 */
export function safeJsonParse(str, fallback = null) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

/**
 * Format timestamp cho display
 */
export function formatTimestamp(isoString) {
  if (!isoString) return 'N/A';
  try {
    const date = new Date(isoString);
    return date.toLocaleString('vi-VN');
  } catch {
    return isoString;
  }
}

/**
 * Calculate time difference in seconds
 */
export function timeDiffSeconds(start, end) {
  const startTime = new Date(start).getTime();
  const endTime = new Date(end).getTime();
  return ((endTime - startTime) / 1000).toFixed(2);
}

/**
 * Sanitize string để tránh injection
 */
export function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[<>]/g, '');
}
