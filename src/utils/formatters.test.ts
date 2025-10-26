import { formatCurrency, formatTravelerCount, capitalize } from './formatters';

describe('formatters', () => {
  test('formatCurrency formats USD correctly', () => {
    expect(formatCurrency(1000, 'USD')).toBe('$1,000');
    expect(formatCurrency(1234.56, 'USD')).toBe('$1,234.56');
  });

  test('formatTravelerCount formats correctly', () => {
    expect(formatTravelerCount(1)).toBe('1 traveler');
    expect(formatTravelerCount(2)).toBe('2 travelers');
    expect(formatTravelerCount(10)).toBe('10 travelers');
  });

  test('capitalize works correctly', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('WORLD')).toBe('WORLD');
    expect(capitalize('')).toBe('');
  });
});
