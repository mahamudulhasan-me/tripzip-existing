import { toCamel, toSnake, ensureDateTime, isDateOnly } from './dataTransforms';

describe('dataTransforms', () => {
  describe('toCamel', () => {
    it('converts snake_case keys to camelCase', () => {
      const input = {
        first_name: 'John',
        last_name: 'Doe',
        user_id: 123
      };
      const expected = {
        firstName: 'John',
        lastName: 'Doe',
        userId: 123
      };
      expect(toCamel(input)).toEqual(expected);
    });

    it('handles nested objects', () => {
      const input = {
        user_data: {
          first_name: 'John',
          contact_info: {
            email_address: 'john@example.com'
          }
        }
      };
      const expected = {
        userData: {
          firstName: 'John',
          contactInfo: {
            emailAddress: 'john@example.com'
          }
        }
      };
      expect(toCamel(input)).toEqual(expected);
    });

    it('handles arrays', () => {
      const input = [
        { first_name: 'John' },
        { last_name: 'Doe' }
      ];
      const expected = [
        { firstName: 'John' },
        { lastName: 'Doe' }
      ];
      expect(toCamel(input)).toEqual(expected);
    });
  });

  describe('toSnake', () => {
    it('converts camelCase keys to snake_case', () => {
      const input = {
        firstName: 'John',
        lastName: 'Doe',
        userId: 123
      };
      const expected = {
        first_name: 'John',
        last_name: 'Doe',
        user_id: 123
      };
      expect(toSnake(input)).toEqual(expected);
    });

    it('handles nested objects', () => {
      const input = {
        userData: {
          firstName: 'John',
          contactInfo: {
            emailAddress: 'john@example.com'
          }
        }
      };
      const expected = {
        user_data: {
          first_name: 'John',
          contact_info: {
            email_address: 'john@example.com'
          }
        }
      };
      expect(toSnake(input)).toEqual(expected);
    });
  });

  describe('isDateOnly', () => {
    it('returns true for date-only strings', () => {
      expect(isDateOnly('2023-12-25')).toBe(true);
      expect(isDateOnly('2023-01-01')).toBe(true);
    });

    it('returns false for non-date strings', () => {
      expect(isDateOnly('2023-12-25T10:30:00')).toBe(false);
      expect(isDateOnly('not-a-date')).toBe(false);
      expect(isDateOnly('2023/12/25')).toBe(false);
    });
  });

  describe('ensureDateTime', () => {
    it('adds time component to date-only strings', () => {
      const input = {
        startDate: '2023-12-25',
        endDate: '2023-12-30',
        timestamp: '2023-12-25T10:30:00'
      };
      const expected = {
        startDate: '2023-12-25T00:00:00',
        endDate: '2023-12-30T00:00:00',
        timestamp: '2023-12-25T10:30:00'
      };
      expect(ensureDateTime(input)).toEqual(expected);
    });

    it('handles nested objects and arrays', () => {
      const input = {
        dates: ['2023-12-25', '2023-12-26'],
        event: {
          date: '2023-12-25'
        }
      };
      const expected = {
        dates: ['2023-12-25T00:00:00', '2023-12-26T00:00:00'],
        event: {
          date: '2023-12-25T00:00:00'
        }
      };
      expect(ensureDateTime(input)).toEqual(expected);
    });
  });
});