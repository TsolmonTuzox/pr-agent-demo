import { addDays, formatDate } from '../utils/date';

describe('Date utilities', () => {
  describe('addDays', () => {
    it('should add days to a date correctly', () => {
      const startDate = new Date('2024-01-01');
      const result = addDays(startDate, 5);
      const expected = new Date('2024-01-06');
      
      expect(result.getTime()).toBe(expected.getTime());
    });

    it('should handle adding zero days', () => {
      const startDate = new Date('2024-01-15');
      const result = addDays(startDate, 0);
      
      expect(result.getTime()).toBe(startDate.getTime());
    });
  });

  describe('formatDate', () => {
    it('should check date formatting as YYYY-MM-DD', () => {
      const date = new Date('2024-01-05');
      const result = formatDate(date);
      
      expect(result).toBe('2024-01-05');
    });
  });
});
