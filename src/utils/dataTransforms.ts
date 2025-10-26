/**
 * Data transformation utilities for converting between camelCase and snake_case,
 * and handling date formatting for API communication
 */

/**
 * Converts object keys from snake_case to camelCase recursively
 */
export const toCamel = (o: any): any => {
  if (Array.isArray(o)) {
    return o.map(toCamel);
  } else if (o !== null && o.constructor === Object) {
    return Object.keys(o).reduce((acc, key) => {
      const camelKey = key.replace(/_([a-z])/g, (_, g) => g.toUpperCase());
      acc[camelKey] = toCamel(o[key]);
      return acc;
    }, {} as any);
  }
  return o;
};

/**
 * Converts object keys from camelCase to snake_case recursively
 */
export const toSnake = (o: any): any => {
  if (Array.isArray(o)) {
    return o.map(toSnake);
  } else if (o !== null && o.constructor === Object) {
    return Object.keys(o).reduce((acc, key) => {
      // Convert camelCase to snake_case: e.g., 'firstName' -> 'first_name'
      const snakeKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
      acc[snakeKey] = toSnake(o[key]);
      return acc;
    }, {} as any);
  }
  return o;
};

/**
 * Ensures date-only strings (YYYY-MM-DD) have time component added
 */
export const ensureDateTime = (obj: any): any => {
  if (Array.isArray(obj)) {
    return obj.map(ensureDateTime);
  } else if (obj !== null && typeof obj === 'object') {
    return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, ensureDateTime(v)]));
  } else if (typeof obj === 'string' && isDateOnly(obj)) {
    return `${obj}T00:00:00`; // add time part
  }
  return obj;
};

/**
 * Checks if a string matches date-only format (YYYY-MM-DD)
 */
export const isDateOnly = (value: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(value);